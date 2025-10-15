import { useAuth } from '@clerk/clerk-expo';
import { createContext, useContext, useEffect, useState } from 'react';
import { type DatabaseRepository, getRepository, resetRepository } from '@/lib/db';

interface DatabaseContextType {
  repository: DatabaseRepository | null;
  isInitialized: boolean;
  error: Error | null;
}

const DatabaseContext = createContext<DatabaseContextType>({
  repository: null,
  isInitialized: false,
  error: null,
});

/**
 * Database Provider Component
 * Initializes the database with the current user's context from Clerk
 */
export function DatabaseProvider({ children }: { children: React.ReactNode }) {
  const { userId, isLoaded } = useAuth();
  const [repository, setRepository] = useState<DatabaseRepository | null>(null);
  const [isInitialized, setIsInitialized] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    let mounted = true;

    const initializeDatabase = async () => {
      if (!isLoaded) return;

      if (!userId) {
        // User is not signed in, clean up
        resetRepository();
        setRepository(null);
        setIsInitialized(false);
        setError(null);
        return;
      }

      try {
        const repo = getRepository();
        await repo.initialize(userId);

        if (mounted) {
          setRepository(repo);
          setIsInitialized(true);
          setError(null);
        }
      } catch (err) {
        console.error('Failed to initialize database:', err);
        if (mounted) {
          setError(err as Error);
          setIsInitialized(false);
        }
      }
    };

    initializeDatabase();

    return () => {
      mounted = false; // Prevent state updates after unmount
      // Cleanup will happen when userId changes or component unmounts
    };
  }, [userId, isLoaded]);

  return (
    <DatabaseContext.Provider value={{ repository, isInitialized, error }}>
      {children}
    </DatabaseContext.Provider>
  );
}

/**
 * Hook to access the database repository
 * Must be used within a DatabaseProvider
 * Throws if not initialized or if there's an error
 */
export function useRepository(): DatabaseRepository {
  const context = useContext(DatabaseContext);

  if (context === undefined) {
    throw new Error('useRepository must be used within a DatabaseProvider');
  }

  const { repository, isInitialized, error } = context;

  if (error) {
    throw error;
  }

  if (!isInitialized || !repository) {
    throw new Error('Database not initialized yet');
  }

  return repository;
}
