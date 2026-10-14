import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";
import { sendContactNotification, sendConfirmationEmail, sendNewsletterNotification, sendNewsletterWelcomeEmail, sendBlueprintVisitorEmail, sendBlueprintReviewNoticeEmail } from "./gmail";
import { Mistral } from "@mistralai/mistralai";
import { blueprintSystemPrompt, extractBlueprintMetadata, normalizeBlueprintHeadings } from "./blueprint";
import { clearReviewerCookie, requireReviewer, requestReviewerOtp, setReviewerCookie, verifyReviewerOtp } from "./blueprint-review-auth";

function appOrigin(req: any) {
  return process.env.NODE_ENV === "production"
    ? "https://workforcementor.com"
    : process.env.REPLIT_DEV_DOMAIN
      ? `https://${process.env.REPLIT_DEV_DOMAIN}`
      : `${req.protocol}://${req.get("host")}`;
}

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

      if (!process.env.MISTRAL_API_KEY) {
        return res.status(500).json({ error: "AI service not configured" });
      }
      const mistral = new Mistral({ apiKey: process.env.MISTRAL_API_KEY });
      const response = await mistral.chat.complete({
        model: "mistral-small-latest",
        temperature: 0.5,
        maxTokens: 1024,
        messages: [
          {
            role: "system",
            content: "You are a helpful writing assistant. Improve the user's text to be more clear, professional, and well-structured. Keep the original meaning and intent. Return only the improved text without any explanations or quotes."
          },
          {
            role: "user",
            content: text,
          }
        ],
      });

      const content = response.choices?.[0]?.message?.content;
      const improvedText = typeof content === "string"
        ? content
        : Array.isArray(content)
          ? content.map((part) => ("text" in part ? part.text : "")).join("")
          : "";
      if (!improvedText.trim()) {
        return res.status(502).json({ error: "The AI service returned an empty response" });
      }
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
        status: "pending_review",
        workflow: input.workflow,
        industry: input.industry,
        constraints: input.constraints,
      });

      const origin = appOrigin(req);
      void sendBlueprintReviewNoticeEmail({
          name: input.name,
          organization: input.organization,
          email: input.email,
          industry: input.industry,
          constraints: input.constraints,
          workflow: input.workflow,
          markdown,
          reviewUrl: `${origin}/blueprint-review/${saved.id}`,
        }).catch(error => console.error("Blueprint review notification failed:", error));

      return res.status(201).json({
        success: true,
        confirmation: { name: input.name.trim().split(/\s+/)[0], email: input.email },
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
    if (!blueprint || blueprint.status !== "approved") return res.status(404).json({ error: "Blueprint not found" });
    return res.json({
      id: blueprint.id,
      name: blueprint.name,
      markdown: blueprint.blueprintMarkdown,
      metadata: blueprint.blueprintData,
      createdAt: blueprint.createdAt,
    });
  });

  app.post("/api/blueprint-review/request-code", async (req, res) => {
    const parsed = z.object({ email: z.string().trim().email() }).safeParse(req.body);
    if (parsed.success) {
      try { await requestReviewerOtp(parsed.data.email); }
      catch (error) { console.error("Reviewer OTP delivery failed:", error); }
    }
    return res.status(202).json({ message: "If this address is authorized, a code has been sent." });
  });

  app.post("/api/blueprint-review/verify-code", async (req, res) => {
    const parsed = z.object({ email: z.string().trim().email(), code: z.string() }).safeParse(req.body);
    if (!parsed.success || !(await verifyReviewerOtp(parsed.data.email, parsed.data.code))) {
      return res.status(401).json({ error: "Invalid or expired code." });
    }
    setReviewerCookie(res);
    return res.json({ success: true });
  });

  app.post("/api/blueprint-review/logout", requireReviewer, (_req, res) => {
    clearReviewerCookie(res);
    return res.json({ success: true });
  });

  app.get("/api/blueprint-review/session", requireReviewer, (_req, res) => res.json({ authenticated: true }));

  app.get("/api/blueprint-review", requireReviewer, async (req, res) => {
    const status = typeof req.query.status === "string" ? req.query.status : "all";
    const rows = await storage.listBlueprints();
    const result = status === "all" ? rows : rows.filter(row => row.status === status);
    return res.json(result.map(row => ({
      id: row.id, name: row.name, organization: row.organization, email: row.email,
      createdAt: row.createdAt, status: row.status,
    })));
  });

  app.get("/api/blueprint-review/:id", requireReviewer, async (req, res) => {
    const id = z.string().uuid().safeParse(req.params.id);
    if (!id.success) return res.status(404).json({ error: "Blueprint not found." });
    const row = await storage.getBlueprint(id.data);
    if (!row) return res.status(404).json({ error: "Blueprint not found." });
    return res.json(row);
  });

  const reviewPatchSchema = z.object({
    blueprintMarkdown: z.string().min(1),
    blueprintData: z.object({
      one_sentence: z.string().optional(),
      highlights: z.array(z.object({ title: z.string(), description: z.string() })).max(4).optional(),
      timeline: z.string().optional(),
      cost_range: z.string().optional(),
    }),
    reviewerNotes: z.string().optional(),
  });

  app.put("/api/blueprint-review/:id", requireReviewer, async (req, res) => {
    const parsedId = z.string().uuid().safeParse(req.params.id);
    const parsed = reviewPatchSchema.safeParse(req.body);
    if (!parsedId.success || !parsed.success) return res.status(400).json({ error: "Invalid draft." });
    const row = await storage.updateBlueprint(parsedId.data, {
      blueprintMarkdown: normalizeBlueprintHeadings(parsed.data.blueprintMarkdown),
      blueprintData: parsed.data.blueprintData,
      reviewerNotes: parsed.data.reviewerNotes || null,
      status: "pending_review",
      approvedAt: null,
      emailSentAt: null,
    });
    return row ? res.json({ success: true }) : res.status(404).json({ error: "Blueprint not found." });
  });

  app.post("/api/blueprint-review/:id/regenerate", requireReviewer, async (req, res) => {
    const parsedId = z.string().uuid().safeParse(req.params.id);
    if (!parsedId.success) return res.status(404).json({ error: "Blueprint not found." });
    const row = await storage.getBlueprint(parsedId.data);
    if (!row) return res.status(404).json({ error: "Blueprint not found." });
    if (!process.env.MISTRAL_API_KEY) return res.status(500).json({ error: "AI service not configured." });
    try {
      const mistral = new Mistral({ apiKey: process.env.MISTRAL_API_KEY });
      const response = await mistral.chat.complete({
        model: "mistral-large-latest", temperature: 0.7, maxTokens: 3000,
        messages: [
          { role: "system", content: blueprintSystemPrompt },
          { role: "user", content: `Workflow: ${row.workflow}\nIndustry: ${row.industry || "Not specified"}\nConstraints: ${row.constraints || "Not specified"}` },
        ],
      });
      const raw = response.choices?.[0]?.message?.content;
      const generated = Array.isArray(raw) ? raw.map(part => ("text" in part ? part.text : "")).join("") : raw;
      if (typeof generated !== "string" || !generated.trim()) return res.status(502).json({ error: "The AI service returned an empty blueprint." });
      const result = extractBlueprintMetadata(generated);
      const saved = await storage.updateBlueprint(row.id, {
        blueprintMarkdown: normalizeBlueprintHeadings(result.markdown),
        blueprintData: result.metadata,
        status: "pending_review",
        approvedAt: null,
        emailSentAt: null,
      });
      return res.json({ blueprintMarkdown: saved?.blueprintMarkdown, blueprintData: saved?.blueprintData });
    } catch (error) {
      console.error("Blueprint regeneration failed:", error);
      return res.status(500).json({ error: "Unable to regenerate this blueprint." });
    }
  });

  async function deliverApprovedBlueprint(id: string, req: any, res: any) {
    const row = await storage.getBlueprint(id);
    if (!row || row.status !== "approved") return res.status(404).json({ error: "Approved blueprint not found." });
    const origin = appOrigin(req);
    try {
      await sendBlueprintVisitorEmail({
        name: row.name, email: row.email, metadata: row.blueprintData,
        hostedUrl: `${origin}/blueprints/${row.id}`, signupUrl: `${origin}/#signup`,
      });
      await storage.updateBlueprint(row.id, { emailSentAt: new Date() });
      return res.json({ success: true, emailSent: true });
    } catch (error) {
      console.error("Approved blueprint email failed:", error);
      return res.status(502).json({ success: false, emailSent: false, error: "Blueprint approved, but the visitor email could not be sent. Resend it when ready." });
    }
  }

  app.post("/api/blueprint-review/:id/approve", requireReviewer, async (req, res) => {
    const id = z.string().uuid().safeParse(req.params.id);
    const parsed = reviewPatchSchema.safeParse(req.body);
    if (!id.success || !parsed.success) return res.status(400).json({ error: "Invalid approval data." });
    const approved = await storage.updateBlueprint(id.data, {
      blueprintMarkdown: normalizeBlueprintHeadings(parsed.data.blueprintMarkdown),
      blueprintData: parsed.data.blueprintData,
      reviewerNotes: parsed.data.reviewerNotes || null,
      status: "approved",
      approvedAt: new Date(),
    });
    if (!approved) return res.status(404).json({ error: "Blueprint not found." });
    return deliverApprovedBlueprint(approved.id, req, res);
  });

  app.post("/api/blueprint-review/:id/resend", requireReviewer, async (req, res) => {
    const id = z.string().uuid().safeParse(req.params.id);
    if (!id.success) return res.status(404).json({ error: "Blueprint not found." });
    return deliverApprovedBlueprint(id.data, req, res);
  });

  app.post("/api/blueprint-review/:id/reject", requireReviewer, async (req, res) => {
    const id = z.string().uuid().safeParse(req.params.id);
    const parsed = z.object({ reviewerNotes: z.string().optional() }).safeParse(req.body);
    if (!id.success || !parsed.success) return res.status(400).json({ error: "Invalid rejection." });
    const row = await storage.updateBlueprint(id.data, { status: "rejected", reviewerNotes: parsed.data.reviewerNotes || null, approvedAt: null });
    return row ? res.json({ success: true }) : res.status(404).json({ error: "Blueprint not found." });
  });

  return httpServer;
}
