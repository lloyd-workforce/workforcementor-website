import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";
import { sendContactNotification, sendConfirmationEmail, sendNewsletterNotification, sendNewsletterWelcomeEmail, sendBlueprintVisitorEmail, sendBlueprintNotificationEmail } from "./gmail";
import OpenAI from "openai";
import { Mistral } from "@mistralai/mistralai";
import { blueprintSystemPrompt, extractBlueprintMetadata, normalizeBlueprintHeadings } from "./blueprint";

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
      `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url>\n    <loc>https://www.workforcementor.com/</loc>\n    <lastmod>2026-03-14</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>1.0</priority>\n  </url>\n  <url>\n    <loc>https://www.workforcementor.com/about</loc>\n    <lastmod>2026-03-14</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.7</priority>\n  </url>\n  <url>\n    <loc>https://www.workforcementor.com/portfolio</loc>\n    <changefreq>monthly</changefreq>\n    <priority>0.7</priority>\n  </url>\n  <url>\n    <loc>https://www.workforcementor.com/blueprint</loc>\n    <changefreq>monthly</changefreq>\n    <priority>0.8</priority>\n  </url>\n  <url>\n    <loc>https://www.workforcementor.com/privacy</loc>\n    <lastmod>2026-03-14</lastmod>\n    <changefreq>yearly</changefreq>\n    <priority>0.4</priority>\n  </url>\n</urlset>\n`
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

  const blueprintInputSchema = z.object({
    name: z.string().trim().min(1, "Name is required"),
    organization: z.string().trim().optional().default(""),
    email: z.string().trim().email("Enter a valid email address"),
    workflow: z.string().trim().min(10, "Describe your business and task in at least 10 characters"),
    industry: z.string().trim().optional().default(""),
    constraints: z.string().trim().optional().default(""),
  });

  app.post("/api/blueprint", async (req, res) => {
    const parsed = blueprintInputSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({
        error: parsed.error.issues[0]?.message ?? "Please check the form fields",
        field: String(parsed.error.issues[0]?.path[0] ?? ""),
      });
    }
    if (!process.env.MISTRAL_API_KEY) {
      return res.status(500).json({ error: "AI service not configured" });
    }

    const input = parsed.data;
    try {
      const mistral = new Mistral({ apiKey: process.env.MISTRAL_API_KEY });
      const response = await mistral.chat.complete({
        model: "mistral-large-latest",
        temperature: 0.7,
        maxTokens: 3000,
        messages: [
          { role: "system", content: blueprintSystemPrompt },
          {
            role: "user",
            content: `Workflow: ${input.workflow}\nIndustry: ${input.industry || "Not specified"}\nConstraints: ${input.constraints || "Not specified"}`,
          },
        ],
      });
      const raw = response.choices?.[0]?.message?.content;
      const generated = Array.isArray(raw)
        ? raw.map((part) => ("text" in part ? part.text : "")).join("")
        : raw;
      if (typeof generated !== "string" || !generated.trim()) {
        return res.status(502).json({ error: "The AI service returned an empty blueprint. Please try again." });
      }

      const { markdown: extractedMarkdown, metadata } = extractBlueprintMetadata(generated);
      const markdown = normalizeBlueprintHeadings(extractedMarkdown);
      const saved = await storage.createBlueprint({
        name: input.name,
        email: input.email,
        organization: input.organization || null,
        blueprintMarkdown: markdown,
        blueprintData: metadata,
      });

      const origin = process.env.NODE_ENV === "production"
        ? "https://workforcementor.com"
        : process.env.REPLIT_DEV_DOMAIN
          ? `https://${process.env.REPLIT_DEV_DOMAIN}`
          : `${req.protocol}://${req.get("host")}`;
      const hostedUrl = `${origin}/blueprints/${saved.id}`;
      void Promise.allSettled([
        sendBlueprintVisitorEmail({
          name: input.name,
          email: input.email,
          metadata,
          hostedUrl,
          signupUrl: `${origin}/#signup`,
        }),
        sendBlueprintNotificationEmail({
          name: input.name,
          organization: input.organization,
          email: input.email,
          markdown,
        }),
      ]).then((results) => {
        results.forEach((result, index) => {
          if (result.status === "rejected") {
            console.error(index === 0 ? "Blueprint visitor email failed:" : "Blueprint notification email failed:", result.reason);
          } else {
            console.info(index === 0 ? "Blueprint visitor email sent successfully." : "Blueprint notification email sent successfully.");
          }
        });
      });

      return res.status(201).json({
        success: true,
        blueprint: markdown,
        blueprintId: saved.id,
      });
    } catch (error) {
      console.error("Blueprint generation failed:", error);
      return res.status(500).json({ error: "Unable to generate the blueprint right now. Please try again." });
    }
  });

  app.post("/api/blueprint/improve", async (req, res) => {
    const parsed = z.object({ description: z.string().trim().min(5, "Enter at least 5 characters") }).safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ error: parsed.error.issues[0]?.message ?? "Enter more detail" });
    if (!process.env.MISTRAL_API_KEY) return res.status(500).json({ error: "AI service not configured" });

    try {
      const mistral = new Mistral({ apiKey: process.env.MISTRAL_API_KEY });
      const response = await mistral.chat.complete({
        model: "mistral-large-latest",
        temperature: 0.5,
        maxTokens: 300,
        messages: [
          {
            role: "system",
            content: "Rewrite the user's description as a clear first-person agentic AI app idea in 2–4 sentences. Describe what the agents could gather, which tools or steps they could use, and where people review, approve, or decide when relevant. Preserve the user's intent and important details. Do not invent facts, add headings, or explain your changes. Return only the rewritten text.",
          },
          { role: "user", content: parsed.data.description },
        ],
      });
      const content = response.choices?.[0]?.message?.content;
      const improvedText = typeof content === "string" ? content.trim() : "";
      if (!improvedText) return res.status(502).json({ error: "The AI service returned no improved text." });
      return res.json({ improvedText });
    } catch (error) {
      console.error("Blueprint description improvement failed:", error);
      return res.status(500).json({ error: "Unable to improve the description right now. Please try again." });
    }
  });

  app.get("/api/blueprints/:id", async (req, res) => {
    const id = z.string().uuid().safeParse(req.params.id);
    if (!id.success) return res.status(404).json({ error: "Blueprint not found" });
    const blueprint = await storage.getBlueprint(id.data);
    if (!blueprint) return res.status(404).json({ error: "Blueprint not found" });
    return res.json({
      id: blueprint.id,
      name: blueprint.name,
      markdown: blueprint.blueprintMarkdown,
      metadata: blueprint.blueprintData,
      createdAt: blueprint.createdAt,
    });
  });

  return httpServer;
}
