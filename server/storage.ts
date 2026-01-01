import { db } from "./db";
import {
  testData,
  type TestData,
  type InsertTestData
} from "@shared/schema";

export interface IStorage {
  getTestData(): Promise<TestData[]>;
  createTestData(data: InsertTestData): Promise<TestData>;
}

export class DatabaseStorage implements IStorage {
  async getTestData(): Promise<TestData[]> {
    return await db.select().from(testData);
  }

  async createTestData(data: InsertTestData): Promise<TestData> {
    const [newItem] = await db.insert(testData).values(data).returning();
    return newItem;
  }
}

export const storage = new DatabaseStorage();
