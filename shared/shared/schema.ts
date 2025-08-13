import { z } from "zod";

// Quiz response schema
export const insertQuizResponseSchema = z.object({
  answers: z.array(z.string()).min(5).max(7),
  fearScore: z.number().min(0).max(100).optional(),
  category: z.string().optional(),
  name: z.string().min(1, "Name is required"),
});

export type InsertQuizResponse = z.infer<typeof insertQuizResponseSchema>;

export interface QuizResponse {
  id: string;
  answers: string[];
  fearScore?: number;
  category?: string;
  name: string;
  timestamp: string;
}

// Keep existing user schema for compatibility
export const insertUserSchema = z.object({
  username: z.string(),
  password: z.string(),
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export interface User {
  id: string;
  username: string;
  password: string;
}
