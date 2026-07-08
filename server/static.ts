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

  app.use(express.static(distPath));

  // fall through to index.html if the file doesn't exist, injecting route-specific metadata
  app.use("*", (req, res) => {
    const indexPath = path.resolve(distPath, "index.html");
    const template = fs.readFileSync(indexPath, "utf-8");
    const page = injectRouteMeta(template, req.originalUrl);
    res.status(200).set({ "Content-Type": "text/html" }).end(page);
  });
}
