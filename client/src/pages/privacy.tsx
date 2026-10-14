import { Link } from "wouter";

export default function Privacy() {
  return (
    <div className="min-h-screen bg-slate-900 text-slate-400 font-sans antialiased">

      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white border-b border-slate-200">
        <div className="flex items-center justify-between px-[4vw] py-5">
          <Link href="/" className="font-extrabold text-xs sm:text-xl text-slate-900 no-underline" data-testid="link-privacy-nav-brand">
            Workforce Mentor
          </Link>
          <ul className="hidden md:flex items-center gap-8 list-none m-0 p-0">
            <li><a href="/#platforms" className="text-sm font-medium text-slate-900/70 hover:text-slate-900 no-underline transition-opacity">Our Platforms</a></li>
            <li><a href="/#how-it-works" className="text-sm font-medium text-slate-900/70 hover:text-slate-900 no-underline transition-opacity">Training</a></li>
            <li><a href="/#who" className="text-sm font-medium text-slate-900/70 hover:text-slate-900 no-underline transition-opacity">Research</a></li>
            <li><a href="/about" className="text-sm font-medium text-slate-900/70 hover:text-slate-900 no-underline transition-opacity">About</a></li>
            <li><a href="/blueprint" className="text-sm font-medium text-slate-900/70 hover:text-slate-900 no-underline transition-opacity">Agentic AI App Blueprint</a></li>
            <li>
              <a href="/#signup" className="text-sm font-semibold text-slate-900 border border-slate-900 rounded-md px-5 py-2 hover:bg-slate-900 hover:text-white transition-colors no-underline">
                Join Waitlist
              </a>
            </li>
          </ul>
          <div className="flex md:hidden gap-1 items-center">
            <a href="/about" className="text-[10px] font-medium text-slate-900/70 no-underline">About</a>
            <a href="/blueprint" className="whitespace-nowrap text-[9px] font-medium text-slate-900/70 no-underline">Design an Agentic AI App</a>
            <a href="/#signup" className="whitespace-nowrap text-[10px] font-semibold text-slate-900 border border-slate-900 rounded-md px-2 py-1.5 hover:bg-slate-900 hover:text-white transition-colors no-underline">
              Join Waitlist
            </a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="max-w-4xl mx-auto px-[4vw] pt-16 pb-10 text-center">
        <p className="text-xs font-bold tracking-widest uppercase text-blue-500 mb-5" data-testid="text-privacy-label">Legal</p>
        <h1 className="font-extrabold text-3xl md:text-4xl text-white leading-tight mb-4" data-testid="text-privacy-heading">
          Privacy Policy
        </h1>
        <p className="text-slate-400 text-sm">Effective Date: April 18, 2026 &nbsp;&middot;&nbsp; Last Updated: September 27, 2026</p>
      </section>

      {/* Content */}
      <div className="max-w-3xl mx-auto px-[4vw] pb-24" data-testid="section-privacy-content">

        {/* Privacy notice */}
        <div className="bg-blue-500/10 border border-blue-500/30 rounded-xl px-6 py-5 mb-10 text-sm text-slate-300 leading-relaxed">
          <strong className="text-white">Website privacy notice:</strong> When you visit this website, we use Google Tag Manager and Google Analytics to measure site usage. These tools may collect page views, interaction events, browser and device information, and online identifiers through cookies or similar technologies. If you submit a contact or early-access form, we collect the details you provide so we can respond. This notice also covers the Workforce Mentor mobile application; further details, choices, and contact information are below.
        </div>

        <Section number="1" title="Introduction">
          <p>This Privacy Policy describes how <strong className="text-white">Workforce Mentor Inc.</strong> ("we," "us," or "our") collects, uses, discloses, and protects information when you visit <a href="https://www.workforcementor.com" className="text-blue-400 hover:text-blue-300">workforcementor.com</a>, submit a form or subscribe to our newsletter, or use the Workforce Mentor mobile application (the "App") available on Google Play and the Apple App Store.</p>
          <p>Questions or privacy requests can be directed to <a href="mailto:info@workforcementor.com" className="text-blue-400 hover:text-blue-300">info@workforcementor.com</a>.</p>
        </Section>

        <Section number="2" title="Eligibility">
          <p>Workforce Mentor is intended for users who are 18 years of age or older. The App is not directed to children, and we do not knowingly collect personal information from anyone under 18. If we learn that we have collected personal information from a person under 18, we will delete it. If you believe a minor has provided us personal information, please contact us immediately.</p>
        </Section>

        <Section number="3" title="Information We Collect">
          <Subsection title="3.1 Information You Provide">
            <ul>
              <li><strong className="text-white">Website forms:</strong> when you contact us or request early access, we collect the information you submit, which may include your name, email address, phone number, company, address, areas of interest, and message.</li>
              <li><strong className="text-white">Newsletter subscriptions:</strong> your email address and the topics you select.</li>
              <li><strong className="text-white">Account information:</strong> email address and password (stored in hashed form) when you register, and any optional profile information you choose to add.</li>
              <li><strong className="text-white">Conversations and content:</strong> the messages, questions, goals, reflections, and any other content you submit to the App through mentorship conversations or related features.</li>
              <li><strong className="text-white">Communications with us:</strong> information you provide when contacting support, submitting feedback, or responding to surveys.</li>
            </ul>
          </Subsection>
          <Subsection title="3.2 Website Cookies and Analytics">
            <p>Our website loads Google Tag Manager to manage website tags and Google Analytics 4 to understand how visitors use the site. These services may use cookies or similar technologies and collect information such as pages viewed, interactions, browser and device details, approximate location inferred from your IP address, and online identifiers. Information collected by Google Analytics is handled under <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-blue-300">Google's Privacy Policy</a>.</p>
            <p>You can manage or delete cookies through your browser settings. Blocking cookies may affect some website functions. Google also provides a <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-blue-300">Google Analytics opt-out browser add-on</a>.</p>
          </Subsection>
          <Subsection title="3.3 Information Collected Automatically in the App">
            <ul>
              <li><strong className="text-white">Device and technical information:</strong> device model, operating system and version, device language, time zone, mobile network, and app version.</li>
              <li><strong className="text-white">Identifiers:</strong> app-instance identifiers and pseudonymous analytics identifiers. We do not use advertising identifiers.</li>
              <li><strong className="text-white">Usage data:</strong> screens viewed, features used, session duration, in-app events, and timestamps.</li>
              <li><strong className="text-white">Crash and diagnostic data:</strong> device state at the time of a crash, stack traces, and performance metrics.</li>
              <li><strong className="text-white">Approximate location:</strong> coarse location derived from IP address. We do not request access to precise (GPS) location.</li>
            </ul>
          </Subsection>
          <Subsection title="3.4 Information From Third Parties">
            <p>We may receive limited information from our service providers (for example, authentication providers confirming a successful login) but we do not purchase personal information from data brokers.</p>
          </Subsection>
        </Section>

        <Section number="4" title="How Mentorship Conversations Are Processed">
          <p>Mentorship conversations you submit are stored on our servers and associated with your account so you can review your history and continue previous threads. To generate mentorship responses, conversation content is also sent to our AI service providers, <strong className="text-white">Anthropic (Claude)</strong> and <strong className="text-white">Mistral AI</strong>. Under our agreements with these providers, your conversation content is processed solely to return a response to the App and is not used to train their models.</p>
          <p>Workforce Mentor does not contain advertising. We do not use the content of your mentorship conversations for advertising purposes, and we do not sell conversation content to any third party.</p>
        </Section>

        <Section number="5" title="How We Use Information">
          <p>We use the information described above to:</p>
          <ul>
            <li>Respond to website contact and early-access requests and manage newsletter subscriptions.</li>
            <li>Measure website traffic and understand how visitors use our site.</li>
            <li>Create and maintain your account and authenticate you.</li>
            <li>Provide, personalize, and improve the mentorship experience, including displaying your conversation history.</li>
            <li>Communicate with you about service updates, security notices, and support requests.</li>
            <li>Understand how users interact with the App and diagnose crashes, bugs, and performance issues.</li>
            <li>Detect, investigate, and prevent fraud, abuse, and violations of our Terms of Service.</li>
            <li>Comply with legal obligations and enforce our rights.</li>
          </ul>
        </Section>

        <Section number="6" title="Legal Bases for Processing (EEA, UK, and Switzerland)">
          <p>If you are located in the European Economic Area, the United Kingdom, or Switzerland, we rely on the following legal bases under the GDPR/UK GDPR:</p>
          <ul>
            <li><strong className="text-white">Contract</strong> — to create your account and provide the mentorship service you have requested.</li>
            <li><strong className="text-white">Legitimate interests</strong> — to operate, secure, and improve the App, subject to your rights and interests.</li>
            <li><strong className="text-white">Consent</strong> — where required, for example for certain optional analytics or marketing. You may withdraw consent at any time.</li>
            <li><strong className="text-white">Legal obligation</strong> — to comply with applicable laws.</li>
          </ul>
        </Section>

        <Section number="7" title="Third-Party Services">
          <p>Workforce Mentor integrates the following categories of third-party services. These providers act as processors or independent controllers and are bound by their own privacy policies:</p>
          <ul>
            <li><strong className="text-white">Authentication and backend</strong> — manages account login and server infrastructure.</li>
            <li><strong className="text-white">Website analytics and tag management</strong> — Google Tag Manager and Google Analytics 4 help manage tags and measure website usage.</li>
            <li><strong className="text-white">App analytics</strong> — collects usage and event data so we can understand engagement within the App.</li>
            <li><strong className="text-white">Crash reporting</strong> — collects crash logs and device diagnostics.</li>
            <li><strong className="text-white">AI / LLM providers: Anthropic and Mistral AI</strong> — process conversation content to generate mentorship responses. Under our agreements, conversation content is not used to train their models.</li>
          </ul>
          <p className="mt-4">Links to the privacy policies of our current providers:</p>
          <ul>
            <li><a href="https://www.anthropic.com/legal/privacy" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-blue-300">Anthropic Privacy Policy</a></li>
            <li><a href="https://legal.mistral.ai/terms/privacy-policy" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-blue-300">Mistral AI Privacy Policy</a></li>
            <li><a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-blue-300">Google Privacy Policy (Firebase, Analytics, Crashlytics)</a></li>
          </ul>
        </Section>

        <Section number="8" title="How We Share Information">
          <p>We do not sell personal information. We share information only in the following circumstances:</p>
          <ul>
            <li><strong className="text-white">Service providers:</strong> with the providers listed in Section 7, acting on our behalf under contractual data-protection obligations.</li>
            <li><strong className="text-white">Legal and safety:</strong> when required by law, subpoena, court order, or regulatory request, or to protect the rights, property, or safety of our users, the public, or us.</li>
            <li><strong className="text-white">Business transfers:</strong> in connection with a merger, acquisition, financing, or sale of assets, subject to this Privacy Policy.</li>
            <li><strong className="text-white">With your consent:</strong> for any other purpose disclosed to you at the time.</li>
          </ul>
        </Section>

        <Section number="9" title="Data Retention">
          <p>We retain information only as long as necessary for the purposes described in this Privacy Policy or as required by law:</p>
          <ul>
            <li><strong className="text-white">Website contact and newsletter submissions:</strong> retained as needed to respond to your request, provide subscriptions, and meet legal, operational, and recordkeeping needs. You may ask us to delete your information by contacting us.</li>
            <li><strong className="text-white">Account information:</strong> retained while your account is active and for a reasonable period afterward to comply with legal obligations and resolve disputes.</li>
            <li><strong className="text-white">Conversation history:</strong> retained while your account is active. You can delete individual conversations in the App at any time. Deleting your account removes your conversation history within 30 days, subject to backup rotation.</li>
            <li><strong className="text-white">Analytics and crash data:</strong> retained by our providers for a rolling period (for example, Firebase Analytics retains event data for up to 14 months by default).</li>
            <li><strong className="text-white">Backups and logs:</strong> may persist for a limited additional period in encrypted backups before being overwritten.</li>
          </ul>
        </Section>

        <Section number="10" title="Security">
          <p>We use reasonable administrative, technical, and physical safeguards designed to protect your information, including encryption in transit (HTTPS/TLS), encryption at rest for account credentials and conversation content, access controls, and monitoring. Passwords are stored using industry-standard one-way hashing. No method of transmission or storage is 100% secure, and we cannot guarantee absolute security.</p>
          <p>If we become aware of a security breach that compromises your personal information, we will notify you and the appropriate authorities as required by law. You can report a suspected security issue to <a href="mailto:info@workforcementor.com" className="text-blue-400 hover:text-blue-300">info@workforcementor.com</a>.</p>
        </Section>

        <Section number="11" title="International Data Transfers">
          <p>We and our service providers may process information in countries other than your own, including the United States. Where required by law, we rely on appropriate safeguards such as the European Commission's Standard Contractual Clauses (and the UK International Data Transfer Addendum) for transfers out of the EEA/UK. For a copy of the safeguards in place, contact us at <a href="mailto:info@workforcementor.com" className="text-blue-400 hover:text-blue-300">info@workforcementor.com</a>.</p>
        </Section>

        <Section number="12" title="Your Rights and Choices">
          <p>Depending on where you live, you may have the right to:</p>
          <ul>
            <li>Access the personal information we hold about you.</li>
            <li>Correct inaccurate or incomplete information.</li>
            <li>Delete your personal information (including your account and conversation history).</li>
            <li>Restrict or object to certain processing.</li>
            <li>Data portability — receive a copy of your information in a portable format.</li>
            <li>Withdraw consent where processing is based on consent.</li>
            <li>Lodge a complaint with your local data protection authority.</li>
          </ul>
          <p className="mt-4">California residents have additional rights under the California Consumer Privacy Act (CCPA/CPRA), including the rights to know, delete, correct, and opt out of the sale or sharing of personal information. We do not sell personal information as defined by the CCPA, and we do not share personal information for cross-context behavioral advertising.</p>
          <p>Residents of other U.S. states with comprehensive privacy laws (including Virginia, Colorado, Connecticut, Utah, Texas, and others as they take effect) have similar rights under their respective state laws.</p>
          <p>To exercise any of these rights, use the in-app account controls where available, or contact us at <a href="mailto:info@workforcementor.com" className="text-blue-400 hover:text-blue-300">info@workforcementor.com</a>. We will respond within the time period required by applicable law and may need to verify your identity before fulfilling certain requests.</p>
        </Section>

        <Section number="13" title="Account Deletion">
          <p>You can delete your account at any time from within the App under <strong className="text-white">Settings › Account › Delete Account</strong>, or by emailing <a href="mailto:info@workforcementor.com" className="text-blue-400 hover:text-blue-300">info@workforcementor.com</a>. Account deletion removes your profile and conversation history from our production systems within 30 days. Residual copies may remain in encrypted backups until those backups are rotated. We may retain a minimal record of the deletion request for legal compliance.</p>
        </Section>

        <Section number="14" title="Changes to This Privacy Policy">
          <p>We may update this Privacy Policy from time to time. If we make material changes, we will notify you through the App, by email, or by updating the "Last Updated" date above, and will obtain your consent where required by law. We encourage you to review this Privacy Policy periodically.</p>
        </Section>

        <Section number="15" title="Contact Us">
          <p>If you have questions, concerns, or requests regarding this Privacy Policy or our data practices, please contact us at:</p>
          <div className="mt-4 bg-slate-800 border border-blue-500/15 rounded-xl p-6 text-sm space-y-2">
            <p><span className="text-slate-500 w-32 inline-block">Company:</span> <span className="text-white">Workforce Mentor Inc.</span></p>
            <p><span className="text-slate-500 w-32 inline-block">Privacy contact:</span> <a href="mailto:info@workforcementor.com" className="text-blue-400 hover:text-blue-300">info@workforcementor.com</a></p>
            <p><span className="text-slate-500 w-32 inline-block">Website:</span> <a href="https://www.workforcementor.com" className="text-blue-400 hover:text-blue-300">www.workforcementor.com</a></p>
            <p><span className="text-slate-500 w-32 inline-block">Mailing address:</span> <span className="text-white">13110 NE 177th Pl UNIT B101 #145, Woodinville, WA 98072</span></p>
          </div>
        </Section>

        {/* Legal disclaimer */}
        <div className="mt-10 border-t border-blue-500/15 pt-8 text-xs text-slate-500 leading-relaxed">
          <strong className="text-slate-400">Legal Disclaimer:</strong> This policy does not constitute legal advice. Privacy laws vary by jurisdiction and change frequently. This document should be reviewed by qualified legal counsel familiar with mobile-app privacy, GDPR, CCPA/CPRA, and any sector-specific rules before publishing or submitting your app for review.
        </div>

      </div>

      {/* Footer */}
      <footer className="border-t border-blue-500/15 text-center py-6 text-xs text-slate-500">
        &copy; 2026 Workforce Mentor Inc. All rights reserved.&nbsp;&nbsp;&middot;&nbsp;&nbsp;
        <a href="/privacy" className="text-slate-400 hover:text-white transition-colors">Privacy Policy</a>
      </footer>

    </div>
  );
}

function Section({ number, title, children }: { number: string; title: string; children: React.ReactNode }) {
  return (
    <div className="py-10 border-b border-blue-500/15">
      <p className="text-xs font-bold tracking-widest uppercase text-blue-500 mb-2">Section {number}</p>
      <h2 className="font-bold text-xl text-white mb-5 leading-snug">{title}</h2>
      <div className="space-y-4 [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:space-y-2 [&_li]:leading-relaxed">
        {children}
      </div>
    </div>
  );
}

function Subsection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mb-5">
      <h3 className="text-sm font-semibold text-white mb-3">{title}</h3>
      <div className="space-y-3 [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:space-y-2 [&_li]:leading-relaxed">
        {children}
      </div>
    </div>
  );
}
