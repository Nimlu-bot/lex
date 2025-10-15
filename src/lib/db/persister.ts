import { Platform } from 'react-native';
import type { Store } from 'tinybase';

/**
 * Create a platform-specific persister for TinyBase
 * - Web: Uses IndexedDB
 * - Native (iOS/Android): Uses Expo SQLite
 */
export async function createPersister(store: Store, userId: string) {
  const databaseName = `lexoria_${userId}`;

  if (Platform.OS === 'web') {
    // Web: Use IndexedDB persister
    const { createIndexedDbPersister } = await import(
      'tinybase/persisters/persister-indexed-db'
    );
    return createIndexedDbPersister(store, databaseName);
  }

  // Native: Use Expo SQLite persister
  const { createExpoSqlitePersister } = await import(
    'tinybase/persisters/persister-expo-sqlite'
  );
  const { openDatabaseAsync } = await import('expo-sqlite');

  const db = await openDatabaseAsync(databaseName);
  return createExpoSqlitePersister(store, db, databaseName);
}

/**
 * Initialize and start auto-persistence
 */
export async function initializePersistence(store: Store, userId: string) {
  const persister = await createPersister(store, userId);

  // Load existing data
  await persister.load();

  // Start auto-save
  await persister.startAutoSave();

  return persister;
}

/**
 * Stop persistence and clean up
 */
export async function stopPersistence(persister: Awaited<ReturnType<typeof createPersister>>): Promise<void> {
  await persister.stopAutoSave();
  await persister.destroy();
}
