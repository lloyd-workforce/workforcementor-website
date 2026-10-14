import { db } from "./db";
import {
  contactSubmissions,
  type InsertContactSubmission,
  type ContactSubmission,
  newsletterSubscriptions,
  type InsertNewsletterSubscription,
  type NewsletterSubscription,
  blueprints,
  type Blueprint,
  type InsertBlueprint,
} from "@shared/schema";
import { eq } from "drizzle-orm";

export interface IStorage {
  createContactSubmission(contact: InsertContactSubmission): Promise<ContactSubmission>;
  createNewsletterSubscription(sub: InsertNewsletterSubscription): Promise<NewsletterSubscription>;
  createBlueprint(blueprint: InsertBlueprint): Promise<Blueprint>;
  getBlueprint(id: string): Promise<Blueprint | undefined>;
}

export class DatabaseStorage implements IStorage {
  async createContactSubmission(contact: InsertContactSubmission): Promise<ContactSubmission> {
    const [submission] = await db
      .insert(contactSubmissions)
      .values(contact)
      .returning();
    return submission;
  }

  async createNewsletterSubscription(sub: InsertNewsletterSubscription): Promise<NewsletterSubscription> {
    const [subscription] = await db
      .insert(newsletterSubscriptions)
      .values(sub)
      .returning();
    return subscription;
  }

  async createBlueprint(blueprint: InsertBlueprint): Promise<Blueprint> {
    const [saved] = await db.insert(blueprints).values(blueprint).returning();
    return saved;
  }

  async getBlueprint(id: string): Promise<Blueprint | undefined> {
    const [saved] = await db.select().from(blueprints).where(eq(blueprints.id, id)).limit(1);
    return saved;
  }
}

export const storage = new DatabaseStorage();
