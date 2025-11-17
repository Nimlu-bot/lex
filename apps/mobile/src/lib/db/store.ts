import { createStore as createTinyBaseStore } from 'tinybase/with-schemas';
import { TABLES_SCHEMA } from './schema';

/**
 * Create a new TinyBase store instance with our schema
 */
export function createStore() {
  return createTinyBaseStore().setTablesSchema(TABLES_SCHEMA);
}

/**
 * Global store instance (singleton)
 * This will be initialized when the app starts
 */
let globalStore: ReturnType<typeof createStore> | null = null;

/**
 * Get the global store instance
 * Creates it if it doesn't exist
 */
export function getStore() {
  if (!globalStore) {
    globalStore = createStore();
  }
  return globalStore;
}

/**
 * Reset the global store (useful for testing or logout)
 */
export function resetStore() {
  if (globalStore) {
    globalStore.delTables();
    globalStore.delValues();
  }
}
