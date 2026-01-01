import { pgTable, text, serial } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const testData = pgTable("test_data", {
  id: serial("id").primaryKey(),
  message: text("message").notNull(),
});

export const insertTestDataSchema = createInsertSchema(testData).omit({ id: true });

export type TestData = typeof testData.$inferSelect;
export type InsertTestData = z.infer<typeof insertTestDataSchema>;
