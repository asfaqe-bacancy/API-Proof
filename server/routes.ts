import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";
import cors from "cors";

async function seedData() {
  const existing = await storage.getTestData();
  if (existing.length === 0) {
    await storage.createTestData({ message: "Hello from Replit!" });
    await storage.createTestData({ message: "This is a test message." });
    console.log("Seeded test data");
  }
}

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Allow CORS from any origin for mobile app testing
  app.use(cors());

  // Seed data on startup
  seedData();

  app.get(api.test.health.path, (req, res) => {
    res.json({ status: "ok" });
  });

  app.get(api.test.list.path, async (req, res) => {
    const data = await storage.getTestData();
    res.json(data);
  });

  app.post(api.test.create.path, async (req, res) => {
    try {
      const input = api.test.create.input.parse(req.body);
      const data = await storage.createTestData(input);
      res.status(201).json(data);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  return httpServer;
}
