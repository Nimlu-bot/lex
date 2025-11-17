import { createAuthClient } from "better-auth/react";

const BACKEND_URL = process.env.EXPO_PUBLIC_BACKEND_URL || "http://localhost:4000";

export const authClient = createAuthClient({
  baseURL: BACKEND_URL,
});

export const {
  useSession,
  signIn,
  signUp,
  signOut,
} = authClient;
