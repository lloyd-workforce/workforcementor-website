import { pgTable, text, serial, integer, timestamp, uuid, jsonb, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";
import { sql } from "drizzle-orm";

export const contactSubmissions = pgTable("contact_submissions", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  phone: text("phone"),
  company: text("company"),
  address: text("address"),
  interests: text("interests").array(),
  message: text("message").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertContactSchema = createInsertSchema(contactSubmissions).omit({
  id: true,
  createdAt: true,
});

export type ContactSubmission = typeof contactSubmissions.$inferSelect;
export type InsertContactSubmission = z.infer<typeof insertContactSchema>;

// Chat tables for AI integrations
export const conversations = pgTable("conversations", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  createdAt: timestamp("created_at").default(sql`CURRENT_TIMESTAMP`).notNull(),
});

export const messages = pgTable("messages", {
  id: serial("id").primaryKey(),
  conversationId: integer("conversation_id").notNull().references(() => conversations.id, { onDelete: "cascade" }),
  role: text("role").notNull(),
  content: text("content").notNull(),
  createdAt: timestamp("created_at").default(sql`CURRENT_TIMESTAMP`).notNull(),
});

export const insertConversationSchema = createInsertSchema(conversations).omit({
  id: true,
  createdAt: true,
});

export const insertMessageSchema = createInsertSchema(messages).omit({
  id: true,
  createdAt: true,
});

export type Conversation = typeof conversations.$inferSelect;
export type InsertConversation = z.infer<typeof insertConversationSchema>;
export type Message = typeof messages.$inferSelect;
export type InsertMessage = z.infer<typeof insertMessageSchema>;

export const newsletterSubscriptions = pgTable("newsletter_subscriptions", {
  id: serial("id").primaryKey(),
  email: text("email").notNull(),
  segments: text("segments").array().notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertNewsletterSchema = createInsertSchema(newsletterSubscriptions).omit({
  id: true,
  createdAt: true,
});

export type NewsletterSubscription = typeof newsletterSubscriptions.$inferSelect;
export type InsertNewsletterSubscription = z.infer<typeof insertNewsletterSchema>;

export type BlueprintMetadata = {
  one_sentence?: string;
  highlights?: Array<{ title: string; description: string }>;
  timeline?: string;
  cost_range?: string;
};

export const blueprints = pgTable("blueprints", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  organization: text("organization"),
  blueprintMarkdown: text("blueprint_markdown").notNull(),
  blueprintData: jsonb("blueprint_data").$type<BlueprintMetadata>().notNull().default(sql`'{}'::jsonb`),
  status: text("status").notNull().default("pending_review"),
  workflow: text("workflow").notNull().default(""),
  industry: text("industry").notNull().default(""),
  constraints: text("constraints").notNull().default(""),
  reviewerNotes: text("reviewer_notes"),
  approvedAt: timestamp("approved_at"),
  emailSentAt: timestamp("email_sent_at"),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const blueprintOtpCodes = pgTable("blueprint_otp_codes", {
  id: serial("id").primaryKey(),
  email: text("email").notNull(),
  codeHash: text("code_hash").notNull(),
  expiresAt: timestamp("expires_at").notNull(),
  attempts: integer("attempts").notNull().default(0),
  used: boolean("used").notNull().default(false),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const sampleBlueprintRequests = pgTable("sample_blueprint_requests", {
  id: uuid("id").defaultRandom().primaryKey(),
  email: text("email").notNull(),
  firstName: text("first_name"),
  consent: boolean("consent").notNull().default(false),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  source: text("source").notNull(),
  sendStatus: text("send_status").notNull().default("pending"),
  providerMessageId: text("provider_message_id"),
  unsubscribeTokenHash: text("unsubscribe_token_hash").notNull(),
});

export const sampleBlueprintIpRateLimits = pgTable("sample_blueprint_ip_rate_limits", {
  id: serial("id").primaryKey(),
  ipHash: text("ip_hash").notNull(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const insertSampleBlueprintRequestSchema = createInsertSchema(sampleBlueprintRequests).omit({
  id: true,
  createdAt: true,
});

export type SampleBlueprintRequest = typeof sampleBlueprintRequests.$inferSelect;
export type InsertSampleBlueprintRequest = z.infer<typeof insertSampleBlueprintRequestSchema>;

export const insertBlueprintSchema = createInsertSchema(blueprints).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export type Blueprint = typeof blueprints.$inferSelect;
export type InsertBlueprint = z.infer<typeof insertBlueprintSchema>;
