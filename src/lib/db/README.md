# Lexoria Database Layer

A complete local-first database implementation using TinyBase, FSRS spaced repetition, and platform-specific persistence.

## Architecture

### Core Components

1. **Store** (`store.ts`) - TinyBase store singleton
2. **Persister** (`persister.ts`) - Platform-specific persistence (IndexedDB for web, SQLite for native)
3. **FSRS Integration** (`fsrs.ts`) - Spaced repetition scheduling using ts-fsrs
4. **Repository** (`repository.ts`) - Facade pattern for all database operations
5. **Provider** (`DatabaseProvider.tsx`) - React context for Clerk integration

### Schema

Defined in `schema.ts` with TypeScript types and TinyBase schema:

- **decks** - Card collections
- **cards** - Flashcards with FSRS scheduling data
- **reviewLogs** - Review history
- **studySessions** - Study tracking
- **habits** - Learning habits (future use)

## Usage

### 1. Wrap your app with DatabaseProvider

```tsx
// In your app/_layout.tsx or similar
import { DatabaseProvider } from '@/lib/db/DatabaseProvider';

export default function RootLayout() {
  return (
    <ClerkProvider>
      <DatabaseProvider>
        {/* Your app content */}
      </DatabaseProvider>
    </ClerkProvider>
  );
}
```

### 2. Use the repository in your components

```tsx
import { useRepository } from '@/lib/db/DatabaseProvider';
import { Rating } from '@/lib/db';

function MyComponent() {
  const repo = useRepository();

  // Create a deck
  const deck = await repo.createDeck({
    name: 'Japanese Vocabulary',
    description: 'JLPT N5 words',
    color: '#FF5733',
  });

  // Create a card
  const card = await repo.createCard({
    deckIds: [deck.id],
    front: 'こんにちは',
    back: 'Hello',
    context: 'Greeting',
    pronunciation: 'konnichiwa',
    partOfSpeech: 'phrase',
  });

  // Review a card
  const updatedCard = await repo.reviewCard(card.id, Rating.Good);

  // Get due cards
  const dueCards = await repo.getDueCards(deck.id);
}
```

## API Reference

### DatabaseRepository

#### Decks

- `createDeck(data)` - Create a new deck
- `getDecks()` - Get all active decks for current user
- `getDeck(id)` - Get a single deck
- `updateDeck(id, data)` - Update deck properties
- `deleteDeck(id)` - Soft delete a deck

#### Cards

- `createCard(data)` - Create a new card (automatically initialized with FSRS)
- `getCards(deckId?)` - Get all cards, optionally filtered by deck
- `getDueCards(deckId?)` - Get cards due for review
- `getCard(id)` - Get a single card
- `reviewCard(cardId, rating)` - Review a card and update FSRS scheduling
- `updateCard(id, data)` - Update card properties
- `deleteCard(id)` - Soft delete a card

#### Study Sessions

- `startStudySession(deckId?)` - Start a new study session
- `updateStudySession(id, data)` - Update session stats
- `endStudySession(id)` - End a session

#### Review Logs

- `getCardReviewLogs(cardId)` - Get review history for a card

#### Habits

- `createHabit(data)` - Create a learning habit
- `getHabits()` - Get all active habits
- `updateHabit(id, data)` - Update habit
- `archiveHabit(id)` - Archive a habit

## FSRS Integration

The system uses the Free Spaced Repetition Scheduler (FSRS) algorithm:

### Ratings

```tsx
import { Rating } from '@/lib/db';

Rating.Again  // Forgot the card
Rating.Hard   // Remembered with difficulty
Rating.Good   // Remembered easily
Rating.Easy   // Too easy
```

### Card Lifecycle

1. **Creation** - New cards are initialized with FSRS defaults
2. **Review** - When `reviewCard()` is called, FSRS calculates next review date
3. **Scheduling** - Cards are automatically scheduled based on performance
4. **Tracking** - All reviews are logged in `reviewLogs`

## Platform Detection

The system automatically selects the appropriate persister:

- **Web** → IndexedDB (`tinybase/persisters/persister-indexed-db`)
- **iOS/Android** → SQLite via Expo (`tinybase/persisters/persister-expo-sqlite`)

No configuration needed - it just works! ✨

## Future: External API Integration

The repository pattern allows easy swap to external API:

```tsx
class RemoteDatabaseRepository extends DatabaseRepository {
  async createDeck(data) {
    // Call your API instead
    const response = await fetch('/api/decks', {
      method: 'POST',
      body: JSON.stringify(data),
    });
    return response.json();
  }
}
```

## Data Persistence

- **Auto-save**: Changes are automatically persisted
- **User-scoped**: Database is isolated per Clerk user ID
- **Offline-first**: All operations work offline
- **Type-safe**: Full TypeScript support

## Development

### Adding New Tables

1. Update `TABLES_SCHEMA` in `schema.ts`
2. Add TypeScript type
3. Add repository methods
4. Update biome exclusions if needed

### Testing

```tsx
import { resetRepository } from '@/lib/db';

// In tests or logout
await resetRepository(); // Cleans up everything
```

## Best Practices

1. **Always use hooks** - `useRepository()` ensures user context
2. **Handle errors** - Repository throws on auth issues
3. **Soft delete** - Use `isActive` flags instead of hard deletes
4. **Multi-deck cards** - Cards can belong to multiple decks via `deckIds` array
5. **Review timing** - Let FSRS handle scheduling, don't manually set `due` dates

## Dependencies

- `tinybase` - Reactive data store
- `ts-fsrs` - FSRS algorithm implementation
- `expo-sqlite` - SQLite for React Native
- `@clerk/clerk-expo` - Authentication

## License

Part of the Lexoria project.
