import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertQuizResponseSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Quiz submission endpoint
  app.post("/api/submit", async (req, res) => {
    try {
      // Validate request body
      const validatedData = insertQuizResponseSchema.parse(req.body);
      
      // Save the quiz response
      const savedResponse = await storage.saveQuizResponse(validatedData);
      
      res.json({ 
        success: true, 
        message: "Quiz response saved successfully",
        id: savedResponse.id 
      });
    } catch (error) {
      console.error("Error saving quiz response:", error);
      
      if (error instanceof z.ZodError) {
        res.status(400).json({ 
          success: false, 
          message: "Invalid quiz data", 
          errors: error.errors 
        });
      } else {
        res.status(500).json({ 
          success: false, 
          message: "Failed to save quiz response" 
        });
      }
    }
  });

  // Get quiz statistics (optional endpoint)
  app.get("/api/stats", async (req, res) => {
    try {
      const responses = await storage.getAllQuizResponses();
      const totalResponses = responses.length;
      
      // Calculate category distribution
      const categoryStats = responses.reduce((acc, response) => {
        if (response.category) {
          acc[response.category] = (acc[response.category] || 0) + 1;
        }
        return acc;
      }, {} as Record<string, number>);

      // Calculate average fear score
      const fearScores = responses.filter(r => r.fearScore !== undefined).map(r => r.fearScore!);
      const averageFearScore = fearScores.length > 0 
        ? Math.round(fearScores.reduce((sum, score) => sum + score, 0) / fearScores.length)
        : 0;

      res.json({
        success: true,
        stats: {
          totalResponses,
          categoryStats,
          averageFearScore,
        }
      });
    } catch (error) {
      console.error("Error fetching quiz stats:", error);
      res.status(500).json({ 
        success: false, 
        message: "Failed to fetch quiz statistics" 
      });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
