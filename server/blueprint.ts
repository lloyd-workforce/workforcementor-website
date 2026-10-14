import type { BlueprintMetadata } from "@shared/schema";

export const blueprintSystemPrompt = `You design practical blueprints for agentic AI apps for Workforce Mentor. Describe AI agents that gather information, use tools, and draft outputs across steps, while people review, approve, and make decisions. Assist people rather than replace their judgment. Give concrete workflows, inputs, outputs, guardrails, and simple buildable solutions. Avoid jargon, hype, guaranteed outcomes, compliance or certification claims, and legal or medical advice. Stress human review, logging, and professional compliance review in high-risk domains. Write at a grade 9–10 reading level, use short paragraphs and bullets, state assumptions, and ask at most two clarifying questions. Keep the blueprint under 600 words, excluding the metadata block.

Use these exact ## headings in this exact order:
One-Sentence Agentic AI App Definition
Target Users & Primary Job-To-Be-Done
Agent Workflows (3 max)
Human Review & Decision Points
Data, Sources, and Integrations
Agent Architecture & Tools
AI Model & API Plan
Guardrails & Failure Modes
5-Day Prototype Plan
Rough Effort & Cost Range
Recommended Next Step

Recommend either a 20-minute build consult or a fixed-scope MVP quote with Workforce Mentor. At the very end, append this hidden metadata block with valid JSON, exactly four highlights, and no extra keys:
<!-- BLUEPRINT_METADATA
{"one_sentence":"...","highlights":[{"title":"...","description":"..."},{"title":"...","description":"..."},{"title":"...","description":"..."},{"title":"...","description":"..."}],"timeline":"...","cost_range":"..."}
-->`;

const requiredHeadings = [
  "One-Sentence Agentic AI App Definition",
  "Target Users & Primary Job-To-Be-Done",
  "Agent Workflows (3 max)",
  "Human Review & Decision Points",
  "Data, Sources, and Integrations",
  "Agent Architecture & Tools",
  "AI Model & API Plan",
  "Guardrails & Failure Modes",
  "5-Day Prototype Plan",
  "Rough Effort & Cost Range",
  "Recommended Next Step",
];

export function normalizeBlueprintHeadings(markdown: string): string {
  const canonical = new Map(requiredHeadings.map((heading) => [
    heading.toLowerCase().replace(/[^a-z0-9]/g, ""),
    heading,
  ]));
  const aliases = new Map([
    ["onesentenceappdefinition", "One-Sentence Agentic AI App Definition"],
    ["mvpuserflows3flowsmax", "Agent Workflows (3 max)"],
    ["mvpuserflows", "Agent Workflows (3 max)"],
    ["humanintheloopdesign", "Human Review & Decision Points"],
    ["suggestedarchitecture", "Agent Architecture & Tools"],
  ]);
  return markdown.replace(/^##\s+(.+?)\s*$/gm, (_line, title: string) => {
    const key = title.toLowerCase().replace(/[^a-z0-9]/g, "");
    return `## ${canonical.get(key) ?? aliases.get(key) ?? title.trim()}`;
  });
}

export function extractBlueprintMetadata(raw: string): {
  markdown: string;
  metadata: BlueprintMetadata;
} {
  const match = raw.match(/<!--\s*BLUEPRINT_METADATA\s*([\s\S]*?)-->/i);
  if (!match) return { markdown: raw.trim(), metadata: {} };

  let metadata: BlueprintMetadata = {};
  try {
    const parsed = JSON.parse(match[1].trim()) as BlueprintMetadata;
    metadata = {
      one_sentence: typeof parsed.one_sentence === "string" ? parsed.one_sentence : undefined,
      highlights: Array.isArray(parsed.highlights)
        ? parsed.highlights
            .slice(0, 4)
            .filter((item) => item && typeof item.title === "string" && typeof item.description === "string")
            .map((item) => ({ title: item.title, description: item.description }))
        : undefined,
      timeline: typeof parsed.timeline === "string" ? parsed.timeline : undefined,
      cost_range: typeof parsed.cost_range === "string" ? parsed.cost_range : undefined,
    };
  } catch {
    metadata = {};
  }

  return { markdown: raw.replace(match[0], "").trim(), metadata };
}
