import { type User, type InsertUser, type QuizResponse, type InsertQuizResponse } from "@shared/schema";
import { randomUUID } from "crypto";
import fs from "fs/promises";
import path from "path";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Quiz response methods
  saveQuizResponse(response: InsertQuizResponse): Promise<QuizResponse>;
  getAllQuizResponses(): Promise<QuizResponse[]>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private quizResponses: Map<string, QuizResponse>;
  private responsesFilePath: string;

  constructor() {
    this.users = new Map();
    this.quizResponses = new Map();
    this.responsesFilePath = path.join(process.cwd(), 'responses.txt');
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async saveQuizResponse(insertResponse: InsertQuizResponse): Promise<QuizResponse> {
    const id = randomUUID();
    const timestamp = new Date().toISOString();
    
    const response: QuizResponse = {
      id,
      ...insertResponse,
      timestamp,
    };

    // Store in memory
    this.quizResponses.set(id, response);

    // Append to responses.txt file
    try {
      const answersString = insertResponse.answers.join(', ');
      const formattedTimestamp = new Date().toLocaleString('en-GB', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
      }).replace(',', '');
      
      const logLine = `${formattedTimestamp} | ${insertResponse.name || 'Anonymous'} | ${answersString} | Fear Score: ${insertResponse.fearScore || 'N/A'} | Category: ${insertResponse.category || 'N/A'}\n`;
      
      await fs.appendFile(this.responsesFilePath, logLine, 'utf8');
    } catch (error) {
      console.error('Failed to write to responses.txt:', error);
      // Don't throw error, just log it - the response is still saved in memory
    }

    return response;
  }

  async getAllQuizResponses(): Promise<QuizResponse[]> {
    return Array.from(this.quizResponses.values());
  }
}

export const storage = new MemStorage();
