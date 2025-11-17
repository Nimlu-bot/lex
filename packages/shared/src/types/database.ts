// Database types shared between mobile and backend
// These will be extracted from the mobile app's schema.ts

export type User = {
  id: string;
  email: string;
  name?: string;
  emailVerified: boolean;
  createdAt: number;
  updatedAt: number;
};
