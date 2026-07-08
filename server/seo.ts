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
  return routes[clean] ?? routes["/"];
}

export function injectRouteMeta(html: string, reqPath: string): string {
  const meta = getRouteMeta(reqPath);
  let out = html;

  out = out.replace(/<title>[^<]*<\/title>/, `<title>${meta.title}</title>`);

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
