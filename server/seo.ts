const BASE = "https://www.workforcementor.com";

interface RouteMeta {
  title: string;
  description: string;
  canonical: string;
  ogTitle: string;
  ogDescription: string;
  ogUrl: string;
  jsonLd: Record<string, unknown>;
  staticContent: string;
  noindex?: boolean;
}

const routes: Record<string, RouteMeta> = {
  "/": {
    title: "Workforce Mentor | Agentic AI-Powered Platforms That Empower People",
    description:
      "Workforce Mentor builds intelligent platforms combining Agentic AI with human expertise — ProMentra for adaptive workforce training and VeriMentra for AI-assisted deal rooms.",
    canonical: `${BASE}/`,
    ogTitle: "Workforce Mentor | Agentic AI with Human Expertise",
    ogDescription:
      "Two intelligent platforms: ProMentra for AI-powered workforce training, and VeriMentra for AI-assisted deal rooms. Agentic AI that keeps humans in charge.",
    ogUrl: `${BASE}/`,
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: "Workforce Mentor",
      url: BASE,
      logo: `${BASE}/logo.png`,
      description:
        "Human-centered agentic AI platform combining autonomous planning with verified human expertise for enterprise workforce training.",
      email: "info@workforcementor.com",
      sameAs: ["https://linkedin.com/company/workforcementor"],
    },
    staticContent: `
      <main>
        <h1>Agentic AI-Powered Platforms That Empower People</h1>
        <p>We build intelligent platforms that combine Agentic AI with domain expertise — accelerating how people work, research, and learn.</p>
        <section>
          <h2>ProMentra — AI-Powered Workforce Training &amp; Mentoring</h2>
          <p>ProMentra (promentra.ai) combines agentic AI with human expert mentors to deliver contextual, adaptive, on-the-job training at scale. Real-time support for learners while working, with live mentor escalation when it matters.</p>
        </section>
        <section>
          <h2>VeriMentra — Secure AI-Assisted Deal Room</h2>
          <p>VeriMentra (verimentra.com) is a secure AI-assisted deal room for businesses, placement agents, and fund managers. Extract a three-statement financial model from any CIM in one click. Ask plain-English questions answered directly from your own documents.</p>
        </section>
      </main>`,
  },

  "/about": {
    title: "About Workforce Mentor | Building AI That Enables Our Workforce",
    description:
      "Learn about Workforce Mentor's mission to capture and transfer expert knowledge before it retires, and meet founder Lloyd Spencer — Software Steward.",
    canonical: `${BASE}/about`,
    ogTitle: "About Workforce Mentor | Our Mission and Founder",
    ogDescription:
      "Workforce Mentor exists to capture and transfer expert knowledge at scale, before it retires for good. Meet founder Lloyd Spencer and learn how ProMentra and VeriMentra serve that mission.",
    ogUrl: `${BASE}/about`,
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "AboutPage",
      name: "About Workforce Mentor",
      url: `${BASE}/about`,
      description:
        "Workforce Mentor builds intelligent platforms combining agentic AI with human expertise to capture and transfer expert knowledge at scale.",
      about: {
        "@type": "Organization",
        name: "Workforce Mentor",
        url: BASE,
      },
      author: {
        "@type": "Person",
        name: "Lloyd Spencer",
        jobTitle: "Founder and Software Steward",
        worksFor: { "@type": "Organization", name: "Workforce Mentor" },
      },
    },
    staticContent: `
      <main>
        <h1>Building AI That Enables Our Workforce</h1>
        <p>Workforce Mentor builds intelligent platforms that combine agentic AI with human expertise — delivering training, research, and professional development that actually works.</p>
        <section>
          <h2>The Problem: Decades of Expertise Walking Out the Door</h2>
          <p>Across construction, aerospace, manufacturing, and healthcare, experienced professionals are retiring at an accelerating pace — taking decades of undocumented, hard-won knowledge with them. Workforce Mentor exists to capture and transfer that expertise at scale, before it is gone for good.</p>
        </section>
        <section>
          <h2>Our Platforms</h2>
          <p>ProMentra (promentra.ai) combines agentic AI with human mentorship for adaptive, on-the-job training. VeriMentra (verimentra.com) is a secure AI-assisted deal room for financial document analysis and instant financial modelling from CIMs.</p>
        </section>
        <section>
          <h2>Founder: Lloyd Spencer</h2>
          <p>Lloyd Spencer is the founder and Software Steward of Workforce Mentor, with over 30 years of experience building software for enterprise clients across construction, aerospace, manufacturing, and financial services. He calls himself "Software Steward" rather than CEO — a deliberate choice reflecting the belief that a founder's job is to serve the technology and the people who depend on it.</p>
        </section>
      </main>`,
  },

  "/portfolio": {
    title: "Portfolio | Workforce Mentor",
    description:
      "Agentic AI platforms and client work, each built so people get up to speed faster and make better decisions. AI offers solutions; people choose the right ones.",
    canonical: `${BASE}/portfolio`,
    ogTitle: "Portfolio | Workforce Mentor",
    ogDescription:
      "Agentic AI platforms and client work, each built so people get up to speed faster and make better decisions. AI offers solutions; people choose the right ones.",
    ogUrl: `${BASE}/portfolio`,
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: "Portfolio | Workforce Mentor",
      url: `${BASE}/portfolio`,
      description:
        "Agentic AI platforms and client work, each built so people get up to speed faster and make better decisions.",
      about: { "@type": "Organization", name: "Workforce Mentor", url: BASE },
      mainEntity: {
        "@type": "ItemList",
        itemListElement: [
          { "@type": "SoftwareApplication", name: "Sage", url: "https://sinaasage.com" },
          { "@type": "SoftwareApplication", name: "VeriMentra", url: "https://verimentra.com" },
          { "@type": "SoftwareApplication", name: "GridSignal", url: "https://gridsgnl.com" },
          { "@type": "WebSite", name: "Bellevue Opera", url: "https://bellevueopera.com" },
        ],
      },
    },
    staticContent: `
      <main>
        <h1>Platforms and Projects</h1>
        <p>Agentic AI platforms and client work, each built so people get up to speed faster and make better decisions. AI offers solutions; people choose the right ones.</p>
        <article><h2>Sage</h2><p>An agentic RAG AI app that helps engineers get up to speed faster on equipment, process, and repair questions.</p></article>
        <article><h2>VeriMentra</h2><p>An AI-assisted deal room for placement agents, fund managers, independent sponsors, and M&amp;A teams.</p></article>
        <article><h2>GridSignal</h2><p>Workload-predictive microgrid control for AI data centers.</p></article>
        <article><h2>Bellevue Opera</h2><p>Website and interactive features for a regional opera company.</p></article>
      </main>`,
  },

  "/privacy": {
    title: "Privacy Policy | Workforce Mentor",
    description:
      "Read the Workforce Mentor privacy policy — how we collect, use, and protect your personal information on our website and platforms.",
    canonical: `${BASE}/privacy`,
    ogTitle: "Privacy Policy | Workforce Mentor",
    ogDescription:
      "Workforce Mentor privacy policy — our commitment to protecting your personal information.",
    ogUrl: `${BASE}/privacy`,
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: "Privacy Policy — Workforce Mentor",
      url: `${BASE}/privacy`,
      description:
        "Privacy policy for Workforce Mentor, explaining how we collect, use, and protect personal information.",
      about: {
        "@type": "Organization",
        name: "Workforce Mentor",
        url: BASE,
      },
    },
    staticContent: `
      <main>
        <h1>Privacy Policy</h1>
        <p>This privacy policy describes how Workforce Mentor Inc. collects, uses, and protects your personal information when you visit workforcementor.com.</p>
        <section>
          <h2>Information We Collect</h2>
          <p>We collect information you provide directly to us — such as your name and email address when you submit our contact form or join our waitlist.</p>
        </section>
        <section>
          <h2>How We Use Your Information</h2>
          <p>We use information collected to respond to your inquiries, send product updates you have requested, and improve our services. We do not sell your personal information to third parties.</p>
        </section>
      </main>`,
  },
};

export function getRouteMeta(reqPath: string): RouteMeta {
  const clean = (reqPath.split("?")[0] || "/").replace(/(?!^)\/$/, "");
  if (clean === "/blueprint") {
    const title = "Design Your Agentic AI App - Free Blueprint | Workforce Mentor";
    const description = "Design an agentic AI app for a real workflow, with clear human review and decision points, practical guardrails, and a five-day prototype plan.";
    return { ...routes["/"], title, description, canonical: `${BASE}/blueprint`, ogTitle: title, ogDescription: description, ogUrl: `${BASE}/blueprint` };
  }
  if (clean === "/sample-blueprint") {
    const title = "Free AI Tutoring Planner Sample Blueprint | Workforce Mentor";
    const description = "See a 13-page sample agentic AI app blueprint for an AI tutoring planner, with three agents, human approvals, student privacy safeguards, a staged build plan, and acceptance tests.";
    return { ...routes["/"], title, description, canonical: `${BASE}/sample-blueprint`, ogTitle: title, ogDescription: description, ogUrl: `${BASE}/sample-blueprint` };
  }
  if (/^\/blueprints\/[^/]+$/.test(clean)) {
    const title = "Agentic AI App Blueprint | Workforce Mentor";
    return { ...routes["/"], title, description: "A saved Workforce Mentor agentic AI app blueprint.", canonical: `${BASE}${clean}`, ogTitle: title, ogDescription: "A saved Workforce Mentor agentic AI app blueprint.", ogUrl: `${BASE}${clean}`, noindex: true };
  }
  if (clean === "/blueprint-review" || /^\/blueprint-review\/[^/]+$/.test(clean)) {
    return { ...routes["/"], title: "Blueprint Review | Workforce Mentor", description: "Private blueprint review.", canonical: `${BASE}${clean}`, ogTitle: "Blueprint Review | Workforce Mentor", ogDescription: "Private blueprint review.", ogUrl: `${BASE}${clean}`, noindex: true };
  }
  return routes[clean] ?? routes["/"];
}

export function injectRouteMeta(html: string, reqPath: string): string {
  const meta = getRouteMeta(reqPath);
  let out = html;

  out = out.replace(/<title>[^<]*<\/title>/, `<title>${meta.title}</title>`);
  if (meta.noindex) {
    const robots = '<meta name="robots" content="noindex, nofollow" />';
    out = /<meta name="robots"[^>]*>/i.test(out)
      ? out.replace(/<meta name="robots"[^>]*>/i, robots)
      : out.replace("</head>", `  ${robots}\n</head>`);
  }

  out = out.replace(
    /<meta name="description"[^>]*>/,
    `<meta name="description" content="${meta.description}" />`,
  );

  out = out.replace(
    /<link rel="canonical"[^>]*>/,
    `<link rel="canonical" href="${meta.canonical}" />`,
  );

  out = out.replace(
    /<meta property="og:url"[^>]*>/,
    `<meta property="og:url" content="${meta.ogUrl}" />`,
  );
  out = out.replace(
    /<meta property="og:title"[^>]*>/,
    `<meta property="og:title" content="${meta.ogTitle}" />`,
  );
  out = out.replace(
    /<meta property="og:description"[^>]*>/,
    `<meta property="og:description" content="${meta.ogDescription}" />`,
  );

  out = out.replace(
    /<meta name="twitter:title"[^>]*>/,
    `<meta name="twitter:title" content="${meta.ogTitle}" />`,
  );
  out = out.replace(
    /<meta name="twitter:description"[^>]*>/,
    `<meta name="twitter:description" content="${meta.ogDescription}" />`,
  );

  out = out.replace(
    /<script type="application\/ld\+json">[\s\S]*?<\/script>/,
    `<script type="application/ld+json">\n    ${JSON.stringify(meta.jsonLd, null, 2)}\n    </script>`,
  );

  out = out.replace(
    '<div id="root"></div>',
    `<div id="root">${meta.staticContent}</div>`,
  );

  return out;
}
