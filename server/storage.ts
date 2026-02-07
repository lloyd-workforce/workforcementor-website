import { db } from "./db";
import {
  contactSubmissions,
  type InsertContactSubmission,
  type ContactSubmission,
  newsletterSubscriptions,
  type InsertNewsletterSubscription,
  type NewsletterSubscription,
} from "@shared/schema";

export interface IStorage {
  createContactSubmission(contact: InsertContactSubmission): Promise<ContactSubmission>;
  createNewsletterSubscription(sub: InsertNewsletterSubscription): Promise<NewsletterSubscription>;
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
}

export const storage = new DatabaseStorage();
