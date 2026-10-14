import { Link } from "wouter";
import { PortfolioPositioning, PortfolioProjects } from "@/components/portfolio-sections";
import { ArrowRight, Music } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import verimentraScreenshot from "@assets/image_1783386615754.webp";
import sageAskScreenshot from "@assets/image_1791923709724.png";
import gridSignalScreenshot from "@assets/GridSignal_screenshot_1791929065085.webp";
import bellevueOperaScreenshot from "@assets/Bellevue_Opera_Website_2026-05-03_1791929588637.webp";

const projects = [
  {
    name: "Sage",
    tag: "Agentic RAG AI · Engineering",
    summary:
      "An agentic RAG AI app that helps engineers get up to speed faster on equipment, process, and repair questions.",
    highlights: [
      "Searches relevant technical sources and returns answers with cited evidence",
      "Says plainly when the available evidence isn't enough to establish an answer",
      "Picture Search offers advisory visual analysis of equipment photos",
    ],
    status: "Live",
    url: "https://sinaasage.com",
    visual: "sage",
  },
  {
    name: "VeriMentra",
    tag: "AI-Assisted Deal Room · Private Capital",
    summary:
      "An AI-assisted deal room for placement agents, fund managers, independent sponsors, and M&A teams.",
    highlights: [
      "Builds a clean financial model from a CIM or workbook",
      "Every figure is sourced from your documents and human-confirmed, never AI-generated",
      "Investors get plain-English answers drawn straight from deal documents",
    ],
    status: "Alpha — early access open",
    url: "https://verimentra.com",
    visual: "verimentra",
  },
  {
    name: "GridSignal",
    tag: "Energy · AI Data Centers",
    summary: "Workload-predictive microgrid control for AI data centers.",
    highlights: [
      "Reads AI job-scheduler queue events (Slurm, Kubernetes, Ray)",
      "Predicts megawatt step-loads 30–60 seconds ahead",
      "Pre-stages microgrid generation before the load arrives",
    ],
    status: "In development",
    url: "https://gridsgnl.com",
    visual: "gridsignal",
  },
  {
    name: "Bellevue Opera",
    tag: "Client Work · Nonprofit Arts",
    summary: "Website and interactive features for a regional opera company.",
    highlights: [
      "Full website with performance, event, and donor-tier pages",
      "\"Giacomo,\" an interactive Puccini avatar with voice and video",
      "Ongoing web, marketing, and event support",
    ],
    status: "Live",
    url: "https://bellevueopera.com",
    visual: "bellevue",
  },
] as const;

function ProjectVisual({ visual, name }: { visual: (typeof projects)[number]["visual"]; name: string }) {
  if (visual === "sage" || visual === "verimentra" || visual === "bellevue") {
    const image =
      visual === "sage"
        ? sageAskScreenshot
        : visual === "verimentra"
          ? verimentraScreenshot
          : bellevueOperaScreenshot;
    const alt =
      visual === "sage"
        ? "Ask Sage answering an equipment question with linked citations"
        : visual === "verimentra"
          ? "VeriMentra AI-assisted deal room product screenshot"
          : "Bellevue Opera website home page";

    return (
      <div className="flex aspect-[4/3] items-center justify-center overflow-hidden bg-[#fbfaf4]">
        <img src={image} alt={alt} className="h-full w-full object-contain" loading="lazy" />
      </div>
    );
  }

  if (visual === "gridsignal") {
    return (
      <div className="flex aspect-[4/3] items-center justify-center overflow-hidden bg-[#0B1120]">
        <img
          src={gridSignalScreenshot}
          alt="GridSignal live microgrid control dashboard"
          className="h-full w-full object-contain"
          loading="lazy"
        />
      </div>
    );
  }

  return (
    <div className="flex aspect-[4/3] flex-col items-center justify-center gap-4 bg-[#FBF3E7] text-[#7A2036]">
      <div className="flex h-20 w-20 items-center justify-center rounded-full border border-[#7A2036]/20 bg-white/70">
        <Music className="h-10 w-10" aria-hidden="true" />
      </div>
      <span className="text-2xl font-bold tracking-tight">{name}</span>
    </div>
  );
}

export default function Portfolio() {
  return (
    <div className="min-h-screen bg-[#0B1120] font-sans text-slate-300 antialiased">
      <nav className="sticky top-0 z-50 border-b border-slate-200 bg-white">
        <div className="flex items-center justify-between gap-3 px-[4vw] py-4">
          <Link
            href="/"
            className="shrink-0 text-base font-extrabold text-slate-900 no-underline sm:text-xl"
            data-testid="link-portfolio-nav-brand"
          >
            Workforce Mentor
          </Link>
          <ul className="hidden list-none items-center gap-8 m-0 p-0 md:flex">
            <li>
              <a href="/#smb-integration" className="text-sm font-medium text-slate-900/70 no-underline transition-colors hover:text-slate-900">
                AI Integration Services
              </a>
            </li>
            <li>
              <a href="/about" className="text-sm font-medium text-slate-900/70 no-underline transition-colors hover:text-slate-900">
                About
              </a>
            </li>
            <li>
              <a href="/portfolio" aria-current="page" className="text-sm font-medium text-slate-900 no-underline">
                Portfolio
              </a>
            </li>
            <li><a href="/blueprint" className="text-sm font-medium text-slate-900/70 no-underline">Agentic AI App Blueprint</a></li>
            <li>
              <a href="/#signup" className="rounded-md border border-slate-900 px-5 py-2 text-sm font-semibold text-slate-900 no-underline transition-colors hover:bg-slate-900 hover:text-white">
                Join Waitlist
              </a>
            </li>
          </ul>
          <div className="flex items-center gap-1 md:hidden">
            <a href="/about" className="text-[10px] font-medium text-slate-900/70 no-underline">About</a>
            <a href="/portfolio" aria-current="page" className="text-[10px] font-medium text-slate-900 no-underline">Portfolio</a>
            <a href="/blueprint" className="whitespace-nowrap text-[9px] font-medium text-slate-900/70 no-underline">Design an Agentic AI App</a>
            <a href="/#signup" className="whitespace-nowrap rounded-md border border-slate-900 px-2 py-1.5 text-[10px] font-semibold text-slate-900 no-underline">
              Join Waitlist
            </a>
          </div>
        </div>
      </nav>

      <main>
        <PortfolioProjects />
        <PortfolioPositioning />
      </main>

      <footer className="border-t border-white/10 py-6 text-center text-xs text-slate-500">
        <div className="flex flex-wrap justify-center gap-x-5 gap-y-2 px-4">
          <a href="/" className="text-slate-400 transition-colors hover:text-white">Home</a>
          <a href="/about" className="text-slate-400 transition-colors hover:text-white">About</a>
          <a href="/portfolio" className="text-white transition-colors hover:text-white">Portfolio</a>
          <a href="/privacy" className="text-slate-400 transition-colors hover:text-white">Privacy Policy</a>
        </div>
        <p className="mt-4">&copy; 2026 Workforce Mentor Inc. All rights reserved.</p>
      </footer>
    </div>
  );
}
