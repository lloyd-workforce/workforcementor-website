import { Link } from "wouter";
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
            <li><a href="/blueprint" className="text-sm font-medium text-slate-900/70 no-underline">AI Blueprint</a></li>
            <li>
              <a href="/#signup" className="rounded-md border border-slate-900 px-5 py-2 text-sm font-semibold text-slate-900 no-underline transition-colors hover:bg-slate-900 hover:text-white">
                Join Waitlist
              </a>
            </li>
          </ul>
          <div className="flex items-center gap-2 md:hidden">
            <a href="/about" className="text-xs font-medium text-slate-900/70 no-underline">About</a>
            <a href="/portfolio" aria-current="page" className="text-xs font-medium text-slate-900 no-underline">Portfolio</a>
            <a href="/blueprint" className="text-[10px] font-medium text-slate-900/70 no-underline">AI Blueprint</a>
            <a href="/#signup" className="rounded-md border border-slate-900 px-2.5 py-1.5 text-xs font-semibold text-slate-900 no-underline">
              Join Waitlist
            </a>
          </div>
        </div>
      </nav>

      <main>
        <header className="mx-auto max-w-4xl px-4 pb-12 pt-16 text-center sm:px-6 sm:pt-20">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-[#4C7FF0]">Portfolio</p>
          <h1 className="mb-5 text-3xl font-extrabold leading-tight text-white sm:text-5xl" data-testid="text-portfolio-title">
            Platforms and Projects
          </h1>
          <p className="mx-auto max-w-3xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Agentic AI platforms and client work, each built so people get up to speed faster and make better decisions. AI offers solutions; people choose the right ones.
          </p>
        </header>

        <section aria-label="Portfolio projects" className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {projects.map((project) => (
              <Card
                key={project.name}
                className="flex h-full flex-col overflow-hidden border-slate-200 bg-white text-slate-900 shadow-sm transition-shadow hover:shadow-lg"
                data-testid={`card-project-${project.visual}`}
              >
                <ProjectVisual visual={project.visual} name={project.name} />
                <CardHeader className="space-y-3 pb-3">
                  <span className="w-fit rounded-full bg-[#4C7FF0]/10 px-3 py-1 text-xs font-semibold text-[#315FC0]">
                    {project.tag}
                  </span>
                  <CardTitle className="text-2xl font-bold text-[#0B1120]">{project.name}</CardTitle>
                  <CardDescription className="text-sm leading-relaxed text-slate-600">
                    {project.summary}
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex flex-1 flex-col pt-0">
                  <ul className="mb-6 space-y-3 pl-5 text-sm leading-relaxed text-slate-700 marker:text-[#4C7FF0]">
                    {project.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
                  </ul>
                  <div className="mt-auto flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-4">
                    <p className="text-sm text-slate-600">
                      <span className="font-semibold text-[#0B1120]">Status:</span> {project.status}
                    </p>
                    <Button asChild className="bg-[#4C7FF0] text-white hover:bg-[#3e6edb]">
                      <a href={project.url} target="_blank" rel="noopener noreferrer">
                        Visit site <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                      </a>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section className="border-t border-white/10 bg-slate-900/80 px-4 py-14 sm:px-6" data-testid="section-portfolio-cta">
          <div className="mx-auto grid max-w-7xl grid-cols-1 items-stretch gap-6 md:grid-cols-3">
            <article className="flex h-full flex-col rounded-3xl bg-[#162238] p-7 shadow-xl shadow-black/20 sm:p-8">
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#C9A86A]">
                1 · Identify
              </p>
              <h2 className="mb-4 text-2xl font-bold leading-tight text-white">
                Identify business problems that cross boundaries
              </h2>
              <p className="text-sm leading-relaxed text-[#C4CDDC]">
                Look for complex problems where the information is scattered across multiple teams, groups or organizations. That&apos;s especially where AI helps businesses.
              </p>
            </article>

            <article className="flex h-full flex-col rounded-3xl bg-[#162238] p-7 shadow-xl shadow-black/20 sm:p-8">
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#C9A86A]">
                2 · Prototype
              </p>
              <h2 className="mb-4 text-2xl font-bold leading-tight text-white">
                Prototype before you invest
              </h2>
              <p className="text-sm leading-relaxed text-[#C4CDDC]">
                Use prototype AI applications and simulations to augment proposals and specifications. Assess how AI can improve workflow processes and draft a credible plan before you commit resources.
              </p>
            </article>

            <article className="flex h-full flex-col rounded-3xl bg-[#162238] p-7 shadow-xl shadow-black/20 sm:p-8">
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#C9A86A]">
                3 · Get Guidance
              </p>
              <h2 className="mb-4 text-2xl font-bold leading-tight text-white">Give me a call</h2>
              <p className="mb-6 text-sm leading-relaxed text-[#C4CDDC]">
                I can help guide the process, develop a prototype with your team(s), select the right AI tools, and assess how AI could help your business grow.
              </p>
              <Button asChild className="mt-auto w-fit bg-[#F0B93C] text-[#0B1120] hover:bg-[#e2aa2e]">
                <a href="/#signup">
                  Get in touch <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                </a>
              </Button>
            </article>
          </div>
        </section>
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
