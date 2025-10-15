import type { TablesSchema } from "tinybase";

export const TABLES_SCHEMA = {
  users: {
    id: { type: "string" },
    email: { type: "string" },
    username: { type: "string" },
    passwordHash: { type: "string" },
    firstName: { type: "string", default: "" },
    lastName: { type: "string", default: "" },
    avatar: { type: "string", default: "" },
    isActive: { type: "boolean", default: true },
    createdAt: { type: "string" },
    updatedAt: { type: "string" },
  },
  decks: {
    id: { type: "string" },
    userId: { type: "string" },
    name: { type: "string" },
    description: { type: "string", default: "" },
    color: { type: "string", default: "#3B82F6" },
    isActive: { type: "boolean", default: true },
    createdAt: { type: "string" },
    updatedAt: { type: "string" },
  },
  cards: {
    id: { type: "string" },
    deckIds: { type: "string", default: "[]" },
    userId: { type: "string" },
    front: { type: "string" },
    back: { type: "string" },
    context: { type: "string", default: "" },
    pronunciation: { type: "string", default: "" },
    partOfSpeech: { type: "string", default: "" },
    difficulty: { type: "number", default: 0 },
    tags: { type: "string", default: "" },
    // FSRS fields
    due: { type: "string" },
    stability: { type: "number", default: 0 },
    difficulty_fsrs: { type: "number", default: 0 },
    elapsed_days: { type: "number", default: 0 },
    scheduled_days: { type: "number", default: 0 },
    reps: { type: "number", default: 0 },
    lapses: { type: "number", default: 0 },
    state: { type: "number", default: 0 },
    last_review: { type: "string", default: "" },
    isActive: { type: "boolean", default: true },
    createdAt: { type: "string" },
    updatedAt: { type: "string" },
  },
  reviewLogs: {
    id: { type: "string" },
    cardId: { type: "string" },
    userId: { type: "string" },
    rating: { type: "number" },
    state: { type: "number" },
    due: { type: "string" },
    stability: { type: "number" },
    difficulty_fsrs: { type: "number" },
    elapsed_days: { type: "number" },
    last_elapsed_days: { type: "number" },
    scheduled_days: { type: "number" },
    review_time: { type: "number" },
    reviewedAt: { type: "string" },
  },
  studySessions: {
    id: { type: "string" },
    userId: { type: "string" },
    deckId: { type: "string", default: "" },
    cardsReviewed: { type: "number", default: 0 },
    correctAnswers: { type: "number", default: 0 },
    totalTime: { type: "number", default: 0 },
    startedAt: { type: "string" },
    endedAt: { type: "string", default: "" },
  },
  habits: {
    id: { type: "string" },
    userId: { type: "string" },
    name: { type: "string" },
    description: { type: "string" },
    category: { type: "string" },
    duration: { type: "number" },
    archived: { type: "boolean", default: false },
    enableNotifications: { type: "boolean", default: false },
    createdAt: { type: "string" },
  },
  //   gameProgress: {
  //     id: { type: "string" },
  //     userId: { type: "string" },
  //     level: { type: "number", default: 1 },
  //     totalExperience: { type: "number", default: 0 },
  //     dailyExperience: { type: "number", default: 0 },
  //     dailyGoalMet: { type: "boolean", default: false },
  //     streakDays: { type: "number", default: 0 },
  //     lastPlayedDate: { type: "string", default: "" },
  //     createdAt: { type: "string" },
  //     updatedAt: { type: "string" },
  //   },
  //   combatLogs: {
  //     id: { type: "string" },
  //     userId: { type: "string" },
  //     sessionId: { type: "string" },
  //     monsterId: { type: "string" },
  //     monsterType: { type: "string" },
  //     miniGameType: { type: "string" },
  //     cardsUsed: { type: "string", default: "[]" },
  //     success: { type: "boolean" },
  //     experienceEarned: { type: "number" },
  //     timeSpent: { type: "number" },
  //     performanceScore: { type: "number" },
  //     completedAt: { type: "string" },
  //   },
  //   performanceAnalytics: {
  //     id: { type: "string" },
  //     userId: { type: "string" },
  //     category: { type: "string" },
  //     date: { type: "string" },
  //     attempts: { type: "number", default: 0 },
  //     successes: { type: "number", default: 0 },
  //     totalTime: { type: "number", default: 0 },
  //     averageScore: { type: "number", default: 0 },
  //     createdAt: { type: "string" },
  //   },
} as const satisfies TablesSchema;

export type User = {
  id: string;
  email: string;
  username: string;
  passwordHash: string;
  firstName?: string;
  lastName?: string;
  avatar?: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
};

export type Deck = {
  id: string;
  userId: string;
  name: string;
  description?: string;
  color: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
};

export type Card = {
  id: string;
  deckIds: string[]; // Array of deck IDs
  userId: string;
  front: string;
  back: string;
  context?: string;
  pronunciation?: string;
  partOfSpeech?: string;
  difficulty: number;
  tags?: string;
  due: string;
  stability: number;
  difficulty_fsrs: number;
  elapsed_days: number;
  scheduled_days: number;
  reps: number;
  lapses: number;
  state: number;
  last_review?: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
};

export type ReviewLog = {
  id: string;
  cardId: string;
  userId: string;
  rating: number;
  state: number;
  due: string;
  stability: number;
  difficulty_fsrs: number;
  elapsed_days: number;
  last_elapsed_days: number;
  scheduled_days: number;
  review_time?: number;
  reviewedAt: string;
};

export type StudySession = {
  id: string;
  userId: string;
  deckId?: string;
  cardsReviewed: number;
  correctAnswers: number;
  totalTime: number;
  startedAt: string;
  endedAt?: string;
};

export type Habit = {
  id: string;
  userId: string;
  name: string;
  description: string;
  category: string;
  duration: number;
  archived: boolean;
  enableNotifications: boolean;
  createdAt: string;
};

// export type GameProgress = {
//   id: string;
//   userId: string;
//   level: number;
//   totalExperience: number;
//   dailyExperience: number;
//   dailyGoalMet: boolean;
//   streakDays: number;
//   lastPlayedDate: string;
//   createdAt: string;
//   updatedAt: string;
// };

// export type CombatLog = {
//   id: string;
//   userId: string;
//   sessionId: string;
//   monsterId: string;
//   monsterType: string;
//   miniGameType: string;
//   cardsUsed: string[]; // Array of card IDs
//   success: boolean;
//   experienceEarned: number;
//   timeSpent: number;
//   performanceScore: number;
//   completedAt: string;
// };

// export type PerformanceAnalytics = {
//   id: string;
//   userId: string;
//   category: string;
//   date: string;
//   attempts: number;
//   successes: number;
//   totalTime: number;
//   averageScore: number;
//   createdAt: string;
// };

export type PublicUser = Omit<User, "passwordHash">;
