import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { z } from "zod";

const guessSchema = z.object({
  year: z.number().int().min(1900).max(2025),
  title: z.string().optional(),
  artist: z.string().optional(),
});

const submitGuessesSchema = z.object({
  songId: z.string(),
  correctAnswer: z.object({
    year: z.number(),
    title: z.string(),
    artist: z.string(),
  }),
  guesses: z.array(
    z.object({
      playerName: z.string(),
      year: z.number(),
      title: z.string().optional(),
      artist: z.string().optional(),
    })
  ),
});

export async function registerRoutes(app: Express): Promise<Server> {
  app.get("/api/songs/random", async (req, res) => {
    try {
      const count = parseInt(req.query.count as string) || 5;
      const songs = await storage.getRandomSongs(count);
      res.json(songs);
    } catch (error) {
      console.error("Error fetching random songs:", error);
      res.status(500).json({ error: "Failed to fetch songs" });
    }
  });

  app.get("/api/songs", async (req, res) => {
    try {
      const songs = await storage.getAllSongs();
      res.json(songs);
    } catch (error) {
      console.error("Error fetching songs:", error);
      res.status(500).json({ error: "Failed to fetch songs" });
    }
  });

  app.get("/api/songs/:id", async (req, res) => {
    try {
      const song = await storage.getSong(req.params.id);
      if (!song) {
        return res.status(404).json({ error: "Song not found" });
      }
      res.json(song);
    } catch (error) {
      console.error("Error fetching song:", error);
      res.status(500).json({ error: "Failed to fetch song" });
    }
  });

  app.post("/api/game/calculate-scores", async (req, res) => {
    try {
      const data = submitGuessesSchema.parse(req.body);
      const { correctAnswer, guesses } = data;

      const results = guesses.map((guess) => {
        const yearDifference = Math.abs(guess.year - correctAnswer.year);
        let pointsEarned = 0;

        const titleMatch = guess.title?.toLowerCase().trim() === correctAnswer.title.toLowerCase().trim();
        const artistMatch = guess.artist?.toLowerCase().trim() === correctAnswer.artist.toLowerCase().trim();
        const yearMatch = guess.year === correctAnswer.year;

        if (yearMatch && titleMatch && artistMatch) {
          pointsEarned = 3;
        }

        return {
          playerName: guess.playerName,
          year: guess.year,
          title: guess.title,
          artist: guess.artist,
          pointsEarned,
          yearDifference,
          titleMatch,
          artistMatch,
          yearMatch,
        };
      });

      const closestGuess = [...results].sort((a, b) => a.yearDifference - b.yearDifference)[0];
      
      const finalResults = results.map((result) => {
        if (result.pointsEarned === 0 && result === closestGuess) {
          return { ...result, pointsEarned: 1 };
        }
        return result;
      });

      res.json({ results: finalResults });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Invalid request data", details: error.errors });
      }
      console.error("Error calculating scores:", error);
      res.status(500).json({ error: "Failed to calculate scores" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
