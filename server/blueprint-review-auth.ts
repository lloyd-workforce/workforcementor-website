import { createHmac, randomInt, timingSafeEqual } from "node:crypto";
import type { NextFunction, Request, Response } from "express";
import { storage } from "./storage";
import { sendBlueprintOtpEmail } from "./gmail";
import { BLUEPRINT_REVIEWER_EMAIL } from "./config";

export { BLUEPRINT_REVIEWER_EMAIL } from "./config";
const COOKIE = "wm_blueprint_review";
const SESSION_SECONDS = 12 * 60 * 60;

function secret() {
  return process.env.SESSION_SECRET || "";
}

function digest(value: string) {
  return createHmac("sha256", secret()).update(value).digest("hex");
}

function secureEqual(a: string, b: string) {
  const left = Buffer.from(a);
  const right = Buffer.from(b);
  return left.length === right.length && timingSafeEqual(left, right);
}

function getCookie(req: Request, name: string) {
  const part = (req.headers.cookie || "").split(";").map(x => x.trim()).find(x => x.startsWith(`${name}=`));
  return part?.slice(name.length + 1);
}

export function setReviewerCookie(res: Response) {
  const payload = Buffer.from(`${BLUEPRINT_REVIEWER_EMAIL}|${Date.now() + SESSION_SECONDS * 1000}`).toString("base64url");
  const value = `${payload}.${digest(payload)}`;
  res.cookie(COOKIE, value, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    maxAge: SESSION_SECONDS * 1000,
  });
}

export function clearReviewerCookie(res: Response) {
  res.clearCookie(COOKIE, { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "strict", path: "/" });
}

export function reviewerSession(req: Request) {
  if (!secret()) return false;
  const value = getCookie(req, COOKIE);
  if (!value) return false;
  const [payload, signature] = value.split(".");
  if (!payload || !signature || !secureEqual(digest(payload), signature)) return false;
  try {
    const [email, exp] = Buffer.from(payload, "base64url").toString().split("|");
    return email === BLUEPRINT_REVIEWER_EMAIL && Number(exp) > Date.now();
  } catch {
    return false;
  }
}

export function requireReviewer(req: Request, res: Response, next: NextFunction) {
  if (!reviewerSession(req)) return res.status(401).json({ error: "Authentication required." });
  next();
}

export async function requestReviewerOtp(email: string) {
  const normalized = email.trim().toLowerCase();
  if (normalized !== BLUEPRINT_REVIEWER_EMAIL || !secret()) return;
  const now = new Date();
  if (await storage.countRecentOtps(normalized, new Date(now.getTime() - 15 * 60 * 1000)) >= 3) return;
  const code = String(randomInt(0, 1_000_000)).padStart(6, "0");
  await storage.createOtp(normalized, digest(`${normalized}:${code}`), new Date(now.getTime() + 10 * 60 * 1000));
  await sendBlueprintOtpEmail(normalized, code);
}

export async function verifyReviewerOtp(email: string, code: string) {
  const normalized = email.trim().toLowerCase();
  if (normalized !== BLUEPRINT_REVIEWER_EMAIL || !/^\d{6}$/.test(code) || !secret()) return false;
  const row = await storage.latestOtp(normalized, new Date());
  if (!row) return false;
  if (secureEqual(row.codeHash, digest(`${normalized}:${code}`))) {
    await storage.updateOtp(row.id, { used: true });
    return true;
  }
  const attempts = row.attempts + 1;
  await storage.updateOtp(row.id, { attempts, used: attempts >= 5 });
  return false;
}
