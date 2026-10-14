import { db } from "./db";
import {
  contactSubmissions,
  type InsertContactSubmission,
  type ContactSubmission,
  newsletterSubscriptions,
  type InsertNewsletterSubscription,
  type NewsletterSubscription,
  blueprints,
  blueprintOtpCodes,
  sampleBlueprintRequests,
  sampleBlueprintIpRateLimits,
  type Blueprint,
  type InsertBlueprint,
  type InsertSampleBlueprintRequest,
} from "@shared/schema";
import { and, desc, eq, gt, inArray, lt, sql } from "drizzle-orm";

export interface IStorage {
  createContactSubmission(contact: InsertContactSubmission): Promise<ContactSubmission>;
  createNewsletterSubscription(sub: InsertNewsletterSubscription): Promise<NewsletterSubscription>;
  createBlueprint(blueprint: InsertBlueprint): Promise<Blueprint>;
  getBlueprint(id: string): Promise<Blueprint | undefined>;
  listBlueprints(): Promise<Blueprint[]>;
  updateBlueprint(id: string, patch: Partial<Pick<Blueprint, "blueprintMarkdown" | "blueprintData" | "reviewerNotes" | "status" | "approvedAt" | "emailSentAt" | "updatedAt">>): Promise<Blueprint | undefined>;
  createOtp(email: string, codeHash: string, expiresAt: Date): Promise<void>;
  countRecentOtps(email: string, since: Date): Promise<number>;
  latestOtp(email: string, now: Date): Promise<typeof blueprintOtpCodes.$inferSelect | undefined>;
  updateOtp(id: number, patch: Partial<Pick<typeof blueprintOtpCodes.$inferSelect, "attempts" | "used">>): Promise<void>;
  registerSampleRequestIp(ipHash: string, since: Date, maxRequests: number): Promise<boolean>;
  beginSampleBlueprintRequest(request: InsertSampleBlueprintRequest, since: Date): Promise<{ id: string; duplicate: boolean }>;
  finishSampleBlueprintRequest(id: string, status: string, messageId?: string | null): Promise<void>;
  getSampleRequestEmailByUnsubscribeHash(tokenHash: string): Promise<string | undefined>;
  unsubscribeSampleEmail(email: string): Promise<void>;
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

  async listBlueprints(): Promise<Blueprint[]> {
    return db.select().from(blueprints).orderBy(desc(blueprints.createdAt));
  }

  async updateBlueprint(id: string, patch: Partial<Pick<Blueprint, "blueprintMarkdown" | "blueprintData" | "reviewerNotes" | "status" | "approvedAt" | "emailSentAt" | "updatedAt">>): Promise<Blueprint | undefined> {
    const [saved] = await db.update(blueprints).set({ ...patch, updatedAt: new Date() }).where(eq(blueprints.id, id)).returning();
    return saved;
  }

  async createOtp(email: string, codeHash: string, expiresAt: Date): Promise<void> {
    await db.insert(blueprintOtpCodes).values({ email, codeHash, expiresAt });
  }

  async countRecentOtps(email: string, since: Date): Promise<number> {
    const [row] = await db.select({ count: sql<number>`count(*)` }).from(blueprintOtpCodes)
      .where(and(eq(blueprintOtpCodes.email, email), gt(blueprintOtpCodes.createdAt, since)));
    return Number(row?.count ?? 0);
  }

  async latestOtp(email: string, now: Date) {
    const [row] = await db.select().from(blueprintOtpCodes)
      .where(and(eq(blueprintOtpCodes.email, email), eq(blueprintOtpCodes.used, false), gt(blueprintOtpCodes.expiresAt, now)))
      .orderBy(desc(blueprintOtpCodes.createdAt)).limit(1);
    return row;
  }

  async updateOtp(id: number, patch: Partial<Pick<typeof blueprintOtpCodes.$inferSelect, "attempts" | "used">>): Promise<void> {
    await db.update(blueprintOtpCodes).set(patch).where(eq(blueprintOtpCodes.id, id));
  }

  async registerSampleRequestIp(ipHash: string, since: Date, maxRequests: number): Promise<boolean> {
    return db.transaction(async (tx) => {
      await tx.execute(sql`select pg_advisory_xact_lock(hashtext(${ipHash}))`);
      await tx.delete(sampleBlueprintIpRateLimits).where(lt(sampleBlueprintIpRateLimits.createdAt, since));
      const [row] = await tx.select({ count: sql<number>`count(*)` }).from(sampleBlueprintIpRateLimits)
        .where(and(eq(sampleBlueprintIpRateLimits.ipHash, ipHash), gt(sampleBlueprintIpRateLimits.createdAt, since)));
      if (Number(row?.count ?? 0) >= maxRequests) return false;
      await tx.insert(sampleBlueprintIpRateLimits).values({ ipHash });
      return true;
    });
  }

  async beginSampleBlueprintRequest(request: InsertSampleBlueprintRequest, since: Date) {
    return db.transaction(async (tx) => {
      await tx.execute(sql`select pg_advisory_xact_lock(hashtext(${request.email}))`);
      const [recent] = await tx.select({ id: sampleBlueprintRequests.id }).from(sampleBlueprintRequests)
        .where(and(
          eq(sampleBlueprintRequests.email, request.email),
          inArray(sampleBlueprintRequests.sendStatus, ["pending", "sent"]),
          gt(sampleBlueprintRequests.createdAt, since),
        )).limit(1);
      const duplicate = Boolean(recent);
      const [saved] = await tx.insert(sampleBlueprintRequests)
        .values({ ...request, sendStatus: duplicate ? "duplicate" : "pending" })
        .returning({ id: sampleBlueprintRequests.id });
      return { id: saved.id, duplicate };
    });
  }

  async finishSampleBlueprintRequest(id: string, status: string, messageId?: string | null): Promise<void> {
    await db.update(sampleBlueprintRequests)
      .set({ sendStatus: status, providerMessageId: messageId ?? null })
      .where(eq(sampleBlueprintRequests.id, id));
  }

  async getSampleRequestEmailByUnsubscribeHash(tokenHash: string): Promise<string | undefined> {
    const [row] = await db.select({ email: sampleBlueprintRequests.email }).from(sampleBlueprintRequests)
      .where(eq(sampleBlueprintRequests.unsubscribeTokenHash, tokenHash)).limit(1);
    return row?.email;
  }

  async unsubscribeSampleEmail(email: string): Promise<void> {
    await db.update(sampleBlueprintRequests).set({ consent: false })
      .where(eq(sampleBlueprintRequests.email, email));
  }
}

export const storage = new DatabaseStorage();
