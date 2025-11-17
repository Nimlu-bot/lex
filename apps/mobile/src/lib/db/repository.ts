import type { Store } from 'tinybase';
import { createEmptyCard } from 'ts-fsrs';
import { getNextReview, isDue, type Rating } from './fsrs';
import { initializePersistence, stopPersistence } from './persister';
import type { Card, Deck, Habit, ReviewLog, StudySession } from './schema';
import { getStore } from './store';

/**
 * Database Repository - Facade for all database operations
 * Provides a clean API that can be swapped with external API calls in the future
 */
export class DatabaseRepository {
  private store = getStore();
  private persister: Awaited<ReturnType<typeof initializePersistence>> | null = null;
  private userId: string | null = null;

  /**
   * Initialize the database with user context
   */
  async initialize(userId: string): Promise<void> {
    this.userId = userId;
    this.persister = await initializePersistence(this.store as unknown as Store, userId);
  }

  /**
   * Cleanup and stop persistence
   */
  async cleanup(): Promise<void> {
    if (this.persister) {
      await stopPersistence(this.persister);
      this.persister = null;
    }
    this.userId = null;
  }

  /**
   * Ensure user is authenticated
   */
  private ensureAuth(): string {
    if (!this.userId) {
      throw new Error('Database not initialized. Call initialize() first.');
    }
    return this.userId;
  }

  /**
   * Generate a unique ID
   */
  private generateId(): string {
    return `${Date.now()}-${Math.random().toString(36).slice(2, 11)}`;
  }

  // ==================== DECKS ====================

  /**
   * Create a new deck
   */
  async createDeck(
    data: Omit<Deck, 'id' | 'userId' | 'createdAt' | 'updatedAt' | 'isActive'>
  ): Promise<Deck> {
    const userId = this.ensureAuth();
    const now = new Date().toISOString();
    const deck: Deck = {
      id: this.generateId(),
      userId,
      ...data,
      isActive: true,
      createdAt: now,
      updatedAt: now,
    };

    this.store.setRow('decks', deck.id, deck);
    return deck;
  }

  /**
   * Get all decks for current user
   */
  async getDecks(): Promise<Deck[]> {
    const userId = this.ensureAuth();
    const allDecks = this.store.getTable('decks');
    return (Object.values(allDecks) as Deck[]).filter(
      (deck) => deck.id && deck.userId === userId && deck.isActive
    );
  }

  /**
   * Get a single deck by ID
   */
  async getDeck(id: string): Promise<Deck | null> {
    const userId = this.ensureAuth();
    const deck = this.store.getRow('decks', id) as Deck | undefined;
    if (!deck || deck.userId !== userId) {
      return null;
    }
    return deck;
  }

  /**
   * Update a deck
   */
  async updateDeck(
    id: string,
    data: Partial<Omit<Deck, 'id' | 'userId' | 'createdAt'>>
  ): Promise<Deck | null> {
    this.ensureAuth();
    const existing = await this.getDeck(id);
    if (!existing) {
      return null;
    }

    const updated: Deck = {
      ...existing,
      ...data,
      updatedAt: new Date().toISOString(),
    };

    this.store.setRow('decks', id, updated);
    return updated;
  }

  /**
   * Delete a deck (soft delete)
   */
  async deleteDeck(id: string): Promise<boolean> {
    return !!(await this.updateDeck(id, { isActive: false }));
  }

  // ==================== CARDS ====================

  /**
   * Create a new card
   */
  async createCard(
    data: Omit<
      Card,
      | 'id'
      | 'userId'
      | 'createdAt'
      | 'updatedAt'
      | 'isActive'
      | 'due'
      | 'stability'
      | 'difficulty_fsrs'
      | 'elapsed_days'
      | 'scheduled_days'
      | 'reps'
      | 'lapses'
      | 'state'
      | 'last_review'
    > & {
      deckIds?: string[];
      difficulty?: number;
      tags?: string;
      context?: string;
      pronunciation?: string;
      partOfSpeech?: string;
    }
  ): Promise<Card> {
    const userId = this.ensureAuth();
    const now = new Date().toISOString();

    // Initialize with FSRS defaults
    const emptyFSRSCard = createEmptyCard();

    const card: Card = {
      id: this.generateId(),
      userId,
      ...data,
      deckIds: data.deckIds || [],
      difficulty: data.difficulty || 0,
      tags: data.tags || '',
      // FSRS initialization
      due: emptyFSRSCard.due.toISOString(),
      stability: emptyFSRSCard.stability,
      difficulty_fsrs: emptyFSRSCard.difficulty,
      elapsed_days: emptyFSRSCard.elapsed_days,
      scheduled_days: emptyFSRSCard.scheduled_days,
      reps: emptyFSRSCard.reps,
      lapses: emptyFSRSCard.lapses,
      state: emptyFSRSCard.state,
      last_review: '',
      isActive: true,
      createdAt: now,
      updatedAt: now,
    };

    this.store.setRow('cards', card.id, {
      ...card,
      deckIds: JSON.stringify(card.deckIds),
    });
    return card;
  }

  /**
   * Get all cards for current user
   */
  async getCards(deckId?: string): Promise<Card[]> {
    const userId = this.ensureAuth();
    const allCards = this.store.getTable('cards');

    return Object.values(allCards)
      .filter((card) => {
        if (card.userId !== userId || !card.isActive) return false;
        if (deckId) {
          const deckIds = JSON.parse(card.deckIds as string) as string[];
          return deckIds.includes(deckId);
        }
        return true;
      })
      .map(
        (card) =>
          ({
            ...card,
            deckIds: JSON.parse(card.deckIds as string),
          }) as Card
      );
  }

  /**
   * Get cards due for review
   */
  async getDueCards(deckId?: string): Promise<Card[]> {
    const cards = await this.getCards(deckId);
    const now = new Date();
    return cards.filter((card) => isDue(card, now));
  }

  /**
   * Get a single card by ID
   */
  async getCard(id: string): Promise<Card | null> {
    const userId = this.ensureAuth();
    const card = this.store.getRow('cards', id);
    if (!card || card.userId !== userId) {
      return null;
    }
    return {
      ...card,
      deckIds: JSON.parse(card.deckIds as string),
    } as Card;
  }

  /**
   * Review a card and update its scheduling
   */
  async reviewCard(cardId: string, rating: Rating): Promise<Card> {
    this.ensureAuth();
    const card = await this.getCard(cardId);
    if (!card) {
      throw new Error('Card not found');
    }

    const now = new Date();
    const { card: updatedFSRS, log } = getNextReview(card, rating, now);

    const updatedCard: Card = {
      ...card,
      ...updatedFSRS,
      updatedAt: now.toISOString(),
    };

    // Save the updated card
    this.store.setRow('cards', cardId, {
      ...updatedCard,
      deckIds: JSON.stringify(updatedCard.deckIds),
    });

    // Log the review
    await this.createReviewLog({
      cardId,
      rating: log.rating,
      state: log.state,
      due: log.due,
      stability: log.stability,
      difficulty_fsrs: log.difficulty,
      elapsed_days: log.elapsed_days,
      last_elapsed_days: log.last_elapsed_days,
      scheduled_days: log.scheduled_days,
      review_time: 0, // Can be updated with actual review time
      reviewedAt: log.review,
    });

    return updatedCard;
  }

  /**
   * Update a card
   */
  async updateCard(
    id: string,
    data: Partial<Omit<Card, 'id' | 'userId' | 'createdAt'>>
  ): Promise<Card | null> {
    const existing = await this.getCard(id);
    if (!existing) {
      return null;
    }

    const updated: Card = {
      ...existing,
      ...data,
      updatedAt: new Date().toISOString(),
    };

    this.store.setRow('cards', id, {
      ...updated,
      deckIds: JSON.stringify(updated.deckIds),
    });
    return updated;
  }

  /**
   * Delete a card (soft delete)
   */
  async deleteCard(id: string): Promise<boolean> {
    return !!(await this.updateCard(id, { isActive: false }));
  }

  // ==================== REVIEW LOGS ====================

  /**
   * Create a review log
   */
  private async createReviewLog(data: Omit<ReviewLog, 'id' | 'userId'>): Promise<ReviewLog> {
    const userId = this.ensureAuth();
    const log: ReviewLog = {
      id: this.generateId(),
      userId,
      ...data,
    };

    this.store.setRow('reviewLogs', log.id, log);
    return log;
  }

  /**
   * Get review logs for a card
   */
  async getCardReviewLogs(cardId: string): Promise<ReviewLog[]> {
    const userId = this.ensureAuth();
    const allLogs = this.store.getTable('reviewLogs');
    return Object.values(allLogs)
      .filter((log) => log.userId === userId && log.cardId === cardId)
      .map((log) => log as ReviewLog)
      .sort((a, b) => new Date(b.reviewedAt).getTime() - new Date(a.reviewedAt).getTime());
  }

  // ==================== STUDY SESSIONS ====================

  /**
   * Start a new study session
   */
  async startStudySession(deckId?: string): Promise<StudySession> {
    const userId = this.ensureAuth();
    const session: StudySession = {
      id: this.generateId(),
      userId,
      deckId,
      cardsReviewed: 0,
      correctAnswers: 0,
      totalTime: 0,
      startedAt: new Date().toISOString(),
    };

    this.store.setRow('studySessions', session.id, session);
    return session;
  }

  /**
   * Update a study session
   */
  async updateStudySession(
    id: string,
    data: Partial<Omit<StudySession, 'id' | 'userId' | 'startedAt'>>
  ): Promise<StudySession | null> {
    const userId = this.ensureAuth();
    const existing = this.store.getRow('studySessions', id) as StudySession | undefined;
    if (!existing || existing.userId !== userId) {
      return null;
    }

    const updated: StudySession = {
      ...existing,
      ...data,
    };

    this.store.setRow('studySessions', id, updated);
    return updated;
  }

  /**
   * End a study session
   */
  async endStudySession(id: string): Promise<StudySession | null> {
    return this.updateStudySession(id, {
      endedAt: new Date().toISOString(),
    });
  }

  // ==================== HABITS ====================

  /**
   * Create a new habit
   */
  async createHabit(data: Omit<Habit, 'id' | 'userId' | 'createdAt' | 'archived'>): Promise<Habit> {
    const userId = this.ensureAuth();
    const habit: Habit = {
      id: this.generateId(),
      userId,
      ...data,
      archived: false,
      createdAt: new Date().toISOString(),
    };

    this.store.setRow('habits', habit.id, habit);
    return habit;
  }

  /**
   * Get all habits for current user
   */
  async getHabits(): Promise<Habit[]> {
    const userId = this.ensureAuth();
    const allHabits = this.store.getTable('habits');
    return Object.values(allHabits)
      .filter((habit) => habit.userId === userId && !habit.archived)
      .map((habit) => habit as Habit);
  }

  /**
   * Update a habit
   */
  async updateHabit(
    id: string,
    data: Partial<Omit<Habit, 'id' | 'userId' | 'createdAt'>>
  ): Promise<Habit | null> {
    const userId = this.ensureAuth();
    const existing = this.store.getRow('habits', id) as Habit | undefined;
    if (!existing || existing.userId !== userId) {
      return null;
    }

    const updated: Habit = {
      ...existing,
      ...data,
    };

    this.store.setRow('habits', id, updated);
    return updated;
  }

  /**
   * Archive a habit
   */
  async archiveHabit(id: string): Promise<boolean> {
    return !!(await this.updateHabit(id, { archived: true }));
  }
}

/**
 * Global repository instance
 */
let repositoryInstance: DatabaseRepository | null = null;

/**
 * Get the global repository instance
 */
export function getRepository(): DatabaseRepository {
  if (!repositoryInstance) {
    repositoryInstance = new DatabaseRepository();
  }
  return repositoryInstance;
}

/**
 * Reset the repository (useful for logout or testing)
 */
export function resetRepository(): void {
  if (repositoryInstance) {
    repositoryInstance.cleanup();
    repositoryInstance = null;
  }
}
