import {
  createEmptyCard,
  FSRS,
  type Card as FSRSCard,
  Rating,
  type RecordLog,
} from "ts-fsrs";
import type { Card } from "./schema";

/**
 * Initialize FSRS scheduler with default parameters
 */
export function createFSRS() {
  return new FSRS({});
}

/**
 * Convert TinyBase Card to FSRS Card format
 */
export function toFSRSCard(card: Card): FSRSCard {
  const emptyCard = createEmptyCard();
  return {
    ...emptyCard,
    due: new Date(card.due),
    stability: card.stability,
    difficulty: card.difficulty_fsrs,
    elapsed_days: card.elapsed_days,
    scheduled_days: card.scheduled_days,
    reps: card.reps,
    lapses: card.lapses,
    state: card.state,
    last_review: card.last_review ? new Date(card.last_review) : undefined,
  };
}

/**
 * Convert FSRS Card back to TinyBase Card format (partial update)
 */
export function fromFSRSCard(fsrsCard: FSRSCard): Partial<Card> {
  return {
    due: fsrsCard.due.toISOString(),
    stability: fsrsCard.stability,
    difficulty_fsrs: fsrsCard.difficulty,
    elapsed_days: fsrsCard.elapsed_days,
    scheduled_days: fsrsCard.scheduled_days,
    reps: fsrsCard.reps,
    lapses: fsrsCard.lapses,
    state: fsrsCard.state,
    last_review: fsrsCard.last_review?.toISOString() || "",
  };
}

/**
 * Schedule a card review
 * Returns scheduling options for all ratings (Again, Hard, Good, Easy)
 */
export function scheduleCard(card: Card, now: Date = new Date()): RecordLog {
  const fsrs = createFSRS();
  const fsrsCard = toFSRSCard(card);
  return fsrs.repeat(fsrsCard, now);
}

/**
 * Get the next review date for a card with a specific rating
 */
export function getNextReview(
  card: Card,
  rating: Rating,
  now: Date = new Date()
): {
  card: Partial<Card>;
  log: {
    rating: number;
    state: number;
    due: string;
    stability: number;
    difficulty: number;
    elapsed_days: number;
    last_elapsed_days: number;
    scheduled_days: number;
    review: string;
  };
} {
  const scheduling = scheduleCard(card, now);
  const recordLogItem = scheduling[rating as keyof RecordLog];

  if (!recordLogItem) {
    throw new Error(`Invalid rating: ${rating}`);
  }

  return {
    card: fromFSRSCard(recordLogItem.card),
    log: {
      rating: recordLogItem.log.rating,
      state: recordLogItem.log.state,
      due: recordLogItem.log.due.toISOString(),
      stability: recordLogItem.log.stability,
      difficulty: recordLogItem.log.difficulty,
      elapsed_days: recordLogItem.log.elapsed_days,
      last_elapsed_days: recordLogItem.log.last_elapsed_days,
      scheduled_days: recordLogItem.log.scheduled_days,
      review: recordLogItem.log.review.toISOString(),
    },
  };
}

/**
 * Get cards due for review
 */
export function isDue(card: Card, now: Date = new Date()): boolean {
  const dueDate = new Date(card.due);
  return dueDate <= now;
}

/**
 * Export Rating enum for convenience
 */
export { Rating };
