import { Link } from "wouter";
import { ArrowRight, Brain, Network, TrendingUp, Users } from "lucide-react";
import businessCard from "@assets/Workforce_Mentor_Business_Card_-_Lloyd_Spencer_1775407808236.webp";

export default function About() {
  return (
    <div className="min-h-screen bg-slate-900 text-slate-400 font-sans antialiased">

      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white border-b border-slate-200">
        <div className="flex items-center justify-between px-[4vw] py-5">
          <Link href="/" className="font-extrabold text-xl text-slate-900 no-underline" data-testid="link-about-nav-brand">
            Workforce Mentor
          </Link>
          <ul className="hidden md:flex items-center gap-8 list-none m-0 p-0">
            <li><a href="/#platforms" className="text-sm font-medium text-slate-900/70 hover:text-slate-900 no-underline transition-opacity" data-testid="link-about-platforms">Agentic AI Powered Platforms</a></li>
            <li><a href="/#smb-integration" className="text-sm font-medium text-slate-900/70 hover:text-slate-900 no-underline transition-opacity" data-testid="link-about-integration">AI Integration Services</a></li>
            <li><a href="/about" className="text-sm font-medium text-slate-900 no-underline" data-testid="link-about-active">About</a></li>
            <li>
              <a href="/#signup" className="text-sm font-semibold text-slate-900 border border-slate-900 rounded-md px-5 py-2 hover:bg-slate-900 hover:text-white transition-colors no-underline" data-testid="link-about-cta">
                Join Waitlist
              </a>
            </li>
          </ul>
          {/* Mobile nav */}
          <div className="flex md:hidden">
            <a href="/#signup" className="text-sm font-semibold text-slate-900 border border-slate-900 rounded-md px-4 py-2 hover:bg-slate-900 hover:text-white transition-colors no-underline" data-testid="link-about-cta-mobile">
              Join Waitlist
            </a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="max-w-4xl mx-auto px-[4vw] pt-20 pb-16 text-center">
        <p className="text-xs font-bold tracking-widest uppercase text-blue-500 mb-5" data-testid="text-about-label">About</p>
        <h1 className="font-extrabold text-3xl md:text-5xl text-white leading-tight mb-6" data-testid="text-about-hero-heading">
          Building AI Solutions That Enable <span className="text-blue-500">Our Workforce</span>
        </h1>
        <p className="text-lg text-slate-400 max-w-2xl mx-auto" data-testid="text-about-hero-sub">
          Workforce Mentor builds intelligent platforms that combine agentic AI with human expertise — delivering training, research, and professional development that actually works.
        </p>
      </section>

      {/* Content */}
      <div className="max-w-3xl mx-auto px-[4vw] pb-20">

        {/* The Problem */}
        <div className="py-12 border-b border-blue-500/15" data-testid="section-about-problem">
          <p className="text-xs font-bold tracking-widest uppercase text-blue-500 mb-4">The Problem</p>
          <h2 className="font-bold text-2xl text-white mb-5 leading-snug">Decades of Expertise, Walking Out the Door</h2>
          <p className="mb-4">
            Across construction, aerospace, manufacturing, and healthcare, Baby Boomers are retiring at an accelerating pace. They're taking with them decades of undocumented, hard-won knowledge — the kind that doesn't live in manuals or training videos. It lives in judgment, pattern recognition, and experience that only comes from years on the job.
          </p>
          <p>
            Workforce Mentor exists to capture and transfer that expertise at scale, before it's gone for good — for the enterprises that can afford a platform built for it, and for the smaller businesses that need the same capability delivered a different way.
          </p>
        </div>

        {/* The Platforms */}
        <div className="py-12 border-b border-blue-500/15" data-testid="section-about-platforms">
          <p className="text-xs font-bold tracking-widest uppercase text-blue-500 mb-4">What We Build</p>
          <h2 className="font-bold text-2xl text-white mb-5 leading-snug">Two Platforms, One Integration Practice, One Conviction</h2>
          <p className="mb-4">
            <a href="https://promentra.ai" target="_blank" rel="noopener noreferrer" className="font-semibold text-white hover:text-blue-400 transition-colors">ProMentra.ai</a> combines agentic AI with human mentorship to deliver training that adapts in real time — escalating to a live mentor when confidence drops, not just when a quiz score falls short. It pairs retired industry professionals, real subject matter experts, with patent-pending hybrid AI to deliver adaptive, on-the-job mentorship at scale.
          </p>
          <p className="mb-4">
            <a href="https://verimentra.com" target="_blank" rel="noopener noreferrer" className="font-semibold text-white hover:text-indigo-400 transition-colors">VeriMentra.com</a> is a secure AI-assisted deal room for businesses, placement agents, and fund managers. It eliminates the busywork of re-keying documents and rebuilding financial models by hand — extracting a clean three-statement P&L from any CIM in one click, and letting investors ask plain-English questions answered directly from your documents.
          </p>
          <p className="mb-4">
            For businesses that need this capability now, not once a platform ships, our <a href="/#smb-integration" className="font-semibold text-white hover:text-blue-400 transition-colors">AI Integration Services</a> bring the same amplify, don't replace approach directly into your existing systems — assessed, integrated, and running in weeks, without a data team or an enterprise budget.
          </p>
          <blockquote className="bg-slate-800 border-l-[3px] border-blue-500 rounded-r-lg px-8 py-6 text-slate-300 text-base leading-relaxed" data-testid="text-about-conviction">
            Together, these reflect a single conviction: AI should make people more capable and more accountable. ProMentra keeps human mentors in the loop. VeriMentra keeps every deal figure traceable to its source. Our integration work keeps your data under your control from day one. All three keep humans in charge of the judgment that matters.
          </blockquote>
        </div>

        {/* Founder */}
        <div className="py-12 border-b border-blue-500/15" data-testid="section-about-founder">
          <p className="text-xs font-bold tracking-widest uppercase text-blue-500 mb-4">Founder &amp; Software Steward</p>
          <h2 className="font-bold text-2xl text-white mb-5 leading-snug">Lloyd Spencer</h2>
          <p className="mb-4">
            Lloyd has been shipping software for over 40 years — starting with OS and kernel work at HP, then building networking protocols at Touch Communications, leading product management at Sun Microsystems and Newbridge Networks, and delivering billing and provisioning systems at Microsoft. Along the way, he founded CoroWare to deliver affordable mobile robotics for university projects, served on the boards of major public companies, and picked up the kind of M&amp;A and growth strategy experience that usually only comes from decades of hard lessons.
          </p>
          <p className="mb-8">
            He calls himself "Software Steward" rather than CEO. It's a deliberate choice — Lloyd believes a founder's job is to serve the technology and the people who depend on it, not the other way around.
          </p>
          <img
            src={businessCard}
            alt="Lloyd Spencer — Founder and Software Steward, Workforce Mentor business card"
            className="w-full max-w-lg rounded-xl shadow-lg"
            loading="lazy"
            decoding="async"
            data-testid="img-founder-business-card"
          />
        </div>

        {/* Expertise Grid */}
        <div className="py-12" data-testid="section-about-expertise">
          <p className="text-xs font-bold tracking-widest uppercase text-blue-500 mb-6">Expertise Areas</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="bg-slate-800 border border-blue-500/15 rounded-xl p-6" data-testid="card-expertise-enterprise-ai">
              <div className="flex items-center gap-3 mb-2">
                <Brain className="w-5 h-5 text-blue-500 shrink-0" />
                <h3 className="text-sm font-semibold text-white">Enterprise AI</h3>
              </div>
              <p className="text-sm text-slate-400 leading-relaxed">AI that enables people, not replaces them</p>
            </div>
            <div className="bg-slate-800 border border-blue-500/15 rounded-xl p-6" data-testid="card-expertise-agentic">
              <div className="flex items-center gap-3 mb-2">
                <Network className="w-5 h-5 text-blue-500 shrink-0" />
                <h3 className="text-sm font-semibold text-white">Agentic Architecture</h3>
              </div>
              <p className="text-sm text-slate-400 leading-relaxed">Human-in-the-loop design and agentic RAG systems</p>
            </div>
            <div className="bg-slate-800 border border-blue-500/15 rounded-xl p-6" data-testid="card-expertise-growth">
              <div className="flex items-center gap-3 mb-2">
                <TrendingUp className="w-5 h-5 text-blue-500 shrink-0" />
                <h3 className="text-sm font-semibold text-white">Growth Strategy</h3>
              </div>
              <p className="text-sm text-slate-400 leading-relaxed">Technology entrepreneurship, M&amp;A, and scaling ventures</p>
            </div>
            <div className="bg-slate-800 border border-blue-500/15 rounded-xl p-6" data-testid="card-expertise-workforce">
              <div className="flex items-center gap-3 mb-2">
                <Users className="w-5 h-5 text-blue-500 shrink-0" />
                <h3 className="text-sm font-semibold text-white">Workforce Development</h3>
              </div>
              <p className="text-sm text-slate-400 leading-relaxed">AI and mentorship at the intersection of training and retention</p>
            </div>
          </div>
        </div>

      </div>

      {/* Vision CTA */}
      <section className="text-center bg-slate-800 border-t border-blue-500/15 px-[4vw] py-16" data-testid="section-about-cta">
        <h2 className="font-bold text-2xl text-white max-w-2xl mx-auto mb-4 leading-snug">
          The vision is bigger than any single product.
        </h2>
        <p className="text-slate-400 max-w-xl mx-auto mb-8">
          Workforce Mentor is building the infrastructure to acquire and develop complementary technologies and services — each guided by one test: does it make the human in the loop more skilled, more informed, or more effective?
        </p>
        <a
          href="/#signup"
          className="inline-flex items-center gap-2 bg-blue-500 hover:bg-blue-600 text-white font-semibold text-base px-7 py-3 rounded-lg transition-colors no-underline"
          data-testid="button-about-early-access"
        >
          Get Started
          <ArrowRight className="w-4 h-4" />
        </a>
      </section>

      {/* Footer */}
      <footer className="border-t border-blue-500/15 text-center py-6 text-xs text-slate-500">
        &copy; 2026 Workforce Mentor Inc. All rights reserved.&nbsp;&nbsp;&middot;&nbsp;&nbsp;
        <a href="/privacy" className="text-slate-400 hover:text-white transition-colors">Privacy Policy</a>
      </footer>

    </div>
  );
}
