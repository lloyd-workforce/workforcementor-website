import express, { type Express } from "express";
import fs from "fs";
import path from "path";
import { injectRouteMeta } from "./seo";

export function serveStatic(app: Express) {
  const distPath = path.resolve(__dirname, "public");
  if (!fs.existsSync(distPath)) {
    throw new Error(
      `Could not find the build directory: ${distPath}, make sure to build the client first`,
    );
  }

  // Let the fallback handle / so its route-specific metadata is injected.
  app.use(express.static(distPath, { index: false }));

  const spaRoutes = new Set(["/", "/about", "/privacy", "/portfolio", "/blueprint", "/blueprint-review", "/sample-blueprint"]);

  // Inject metadata only for known SPA routes; unknown URLs must return 404.
  app.use("*", (req, res) => {
    if (!spaRoutes.has(req.path) && !/^\/blueprints\/[^/]+$/.test(req.path) && !/^\/blueprint-review\/[^/]+$/.test(req.path)) {
      return res.status(404).send("Not Found");
    }
    const indexPath = path.resolve(distPath, "index.html");
    const template = fs.readFileSync(indexPath, "utf-8");
    const page = injectRouteMeta(template, req.originalUrl);
    res.status(200).set({ "Content-Type": "text/html" }).end(page);
  });
}
