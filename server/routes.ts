import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";
import { sendContactNotification, sendConfirmationEmail, sendNewsletterNotification, sendNewsletterWelcomeEmail } from "./gmail";
import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.AI_INTEGRATIONS_OPENAI_API_KEY,
  baseURL: process.env.AI_INTEGRATIONS_OPENAI_BASE_URL,
});

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  app.get("/robots.txt", (_req, res) => {
    res.type("text/plain").send(
      `User-agent: *\nAllow: /\n\nSitemap: https://www.workforcementor.com/sitemap.xml\n`
    );
  });

  app.get("/sitemap.xml", (_req, res) => {
    res.type("application/xml").send(
      `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url>\n    <loc>https://www.workforcementor.com/</loc>\n    <lastmod>2026-03-14</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>1.0</priority>\n  </url>\n  <url>\n    <loc>https://www.workforcementor.com/about</loc>\n    <lastmod>2026-03-14</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.7</priority>\n  </url>\n  <url>\n    <loc>https://www.workforcementor.com/privacy</loc>\n    <lastmod>2026-03-14</lastmod>\n    <changefreq>yearly</changefreq>\n    <priority>0.4</priority>\n  </url>\n</urlset>\n`
    );
  });
  app.post(api.contact.create.path, async (req, res) => {
    try {
      const input = api.contact.create.input.parse(req.body);
      const submission = await storage.createContactSubmission(input);
      
      // Get client IP address
      const clientIp = (req.headers['x-forwarded-for'] as string)?.split(',')[0]?.trim() 
        || req.socket.remoteAddress 
        || 'Unknown';
      
      // Send email notification to lloyd@workforcementor.com
      try {
        await sendContactNotification(input, clientIp);
      } catch (emailErr) {
        console.error('Failed to send email notification:', emailErr);
        // Don't fail the request if email fails - submission is still saved
      }
      
      // Send confirmation email to the requestor
      try {
        await sendConfirmationEmail({ name: input.name, email: input.email });
      } catch (emailErr) {
        console.error('Failed to send confirmation email:', emailErr);
        // Don't fail the request if email fails - submission is still saved
      }
      
      res.status(201).json(submission);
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

  app.post("/api/newsletter", async (req, res) => {
    try {
      const { email, segments } = req.body;

      if (!email || typeof email !== "string") {
        return res.status(400).json({ message: "Email is required" });
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email.trim())) {
        return res.status(400).json({ message: "Please enter a valid email address" });
      }

      if (!Array.isArray(segments) || segments.length === 0) {
        return res.status(400).json({ message: "Please select at least one topic" });
      }

      const subscription = await storage.createNewsletterSubscription({
        email: email.trim(),
        segments,
      });

      const clientIp = (req.headers['x-forwarded-for'] as string)?.split(',')[0]?.trim() || req.socket.remoteAddress || 'Unknown';

      sendNewsletterNotification({ email: email.trim(), segments }, clientIp).catch((err) => {
        console.error("Failed to send newsletter notification email:", err);
      });

      sendNewsletterWelcomeEmail({ email: email.trim() }).catch((err) => {
        console.error("Failed to send newsletter welcome email:", err);
      });

      res.status(201).json(subscription);
    } catch (err) {
      console.error("Newsletter subscription error:", err);
      res.status(500).json({ message: "Failed to subscribe. Please try again." });
    }
  });

  // AI text improvement endpoint
  app.post("/api/improve-text", async (req, res) => {
    try {
      const { text } = req.body;
      if (!text || typeof text !== "string") {
        return res.status(400).json({ error: "Text is required" });
      }

      const response = await openai.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [
          {
            role: "system",
            content: "You are a helpful writing assistant. Improve the user's text to be more clear, professional, and well-structured. Keep the original meaning and intent. Return only the improved text without any explanations or quotes."
          },
          {
            role: "user",
            content: text
          }
        ],
        max_tokens: 1024,
      });

      const improvedText = response.choices[0]?.message?.content || text;
      res.json({ improvedText });
    } catch (error) {
      console.error("Error improving text:", error);
      res.status(500).json({ error: "Failed to improve text" });
    }
  });

  return httpServer;
}
