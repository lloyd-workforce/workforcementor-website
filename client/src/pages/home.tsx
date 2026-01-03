import { motion } from "framer-motion";
import { Link } from "wouter";
import { 
  ArrowRight, 
  Download, 
  Brain, 
  Users, 
  TrendingUp, 
  ShieldCheck, 
  Cpu, 
  Globe2, 
  BookOpen,
  CheckCircle,
  Building2,
  Phone
} from "lucide-react";
import { Section, SectionHeader } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MarketChart } from "@/components/market-chart";
import { ContactForm } from "@/components/contact-form";
import { RoadmapTimeline } from "@/components/roadmap-timeline";

export default function Home() {
  const scrollToContact = () => {
    const el = document.getElementById("contact");
    el?.scrollIntoView({ behavior: "smooth" });
  };

  const downloadDeck = () => {
    // Mock download action
    alert("In a real application, this would download the PDF deck.");
  };

  return (
    <div className="min-h-screen font-sans">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center text-white font-bold text-xl">
              P
            </div>
            <span className="text-xl font-display font-bold text-foreground">ProMentra</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
            <a href="#problem" className="hover:text-primary transition-colors">The Challenge</a>
            <a href="#solution" className="hover:text-primary transition-colors">Solution</a>
            <a href="#market" className="hover:text-primary transition-colors">Market</a>
            <a href="#roadmap" className="hover:text-primary transition-colors">Roadmap</a>
          </div>
          <Button onClick={scrollToContact} size="sm" className="hidden md:flex">
            Invest Now
          </Button>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
        {/* Abstract Background */}
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/10 via-background to-background" />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_bottom,_transparent_50%,_var(--background))]" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-8">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              Introducing Workforce Mentor
            </div>
            
            <h1 className="text-5xl md:text-7xl font-display font-bold tracking-tight text-foreground mb-6">
              Employee Training <br className="hidden md:block" />
              <span className="text-gradient">Reimagined by AI</span>
            </h1>
            
            <p className="max-w-2xl mx-auto text-xl text-muted-foreground mb-10 leading-relaxed">
              Combining <strong>Agentic AI</strong> and <strong>Industry Professional Experts</strong> to deliver adaptive, personalized, and scalable workforce training for the modern enterprise.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button size="lg" onClick={scrollToContact} className="w-full sm:w-auto text-lg h-14 px-8 shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 transition-all">
                Request Investor Deck <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button size="lg" variant="outline" onClick={downloadDeck} className="w-full sm:w-auto text-lg h-14 px-8 border-2 hover:bg-muted/50">
                Download Overview <Download className="ml-2 w-5 h-5" />
              </Button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Stats/Logo strip */}
      <div className="border-y border-border/40 bg-muted/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { label: "Market Opportunity", value: "$389B+" },
              { label: "CAGR Growth", value: "8.2%" },
              { label: "AI Workforce Market", value: "22.3% Growth" },
              { label: "Target Accounts", value: "Fortune 500" },
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <div className="text-3xl font-bold text-foreground mb-1">{stat.value}</div>
                <div className="text-sm text-muted-foreground font-medium uppercase tracking-wide">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* The Challenge Section */}
      <Section id="problem" background="gray">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <SectionHeader 
              title="The Challenge" 
              subtitle="The global training market is vast, yet inefficient." 
              centered={false} 
            />
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-xl bg-red-100 flex items-center justify-center shrink-0">
                  <TrendingUp className="w-6 h-6 text-red-600" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">Scalability Issues</h3>
                  <p className="text-muted-foreground">Companies struggle to find solutions that scale effectively across distributed workforces while maintaining quality.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-xl bg-orange-100 flex items-center justify-center shrink-0">
                  <BookOpen className="w-6 h-6 text-orange-600" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">The Efficiency Gap</h3>
                  <p className="text-muted-foreground">While striving for "organizational efficiency," companies often neglect meaningful on-the-job training and mentorship.</p>
                </div>
              </div>
            </div>
          </div>
          <div className="relative">
            {/* Visual representation of the gap */}
            <div className="absolute -inset-4 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-3xl blur-2xl opacity-50" />
            <div className="relative bg-card rounded-2xl p-8 border border-border shadow-xl">
              <div className="space-y-4">
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <div className="h-full w-3/4 bg-primary" />
                </div>
                <div className="flex justify-between text-sm">
                  <span className="font-medium">Training Demand</span>
                  <span className="text-primary font-bold">High</span>
                </div>
                <div className="h-16" />
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <div className="h-full w-1/4 bg-red-500" />
                </div>
                <div className="flex justify-between text-sm">
                  <span className="font-medium">Effective Delivery</span>
                  <span className="text-red-500 font-bold">Low</span>
                </div>
              </div>
              <div className="mt-8 pt-8 border-t border-border">
                <p className="text-center font-medium text-lg">
                  "Companies recognize training as mission-critical, <br/> not discretionary spending."
                </p>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* The Solution Section */}
      <Section id="solution">
        <SectionHeader 
          title="The Solution: ProMentra" 
          subtitle="A Level-4 agentic AI platform that autonomously plans, adapts workforce training and preserves human authority."
        />
        
        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              icon: Brain,
              title: "Contextual Understanding",
              desc: "AI that understands the nuance of your specific industry and company culture."
            },
            {
              icon: Users,
              title: "Expert Matching",
              desc: "Seamlessly connects employees with human Subject Matter Experts when complex issues arise."
            },
            {
              icon: Cpu,
              title: "Agentic AI Core",
              desc: "Autonomous planning and adaptation of training pathways based on real-time performance."
            }
          ].map((feature, i) => (
            <Card key={i} className="border-border/50 hover:border-primary/50 transition-colors shadow-lg hover:shadow-xl">
              <CardHeader>
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-4 text-primary">
                  <feature.icon className="w-7 h-7" />
                </div>
                <CardTitle className="text-xl">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.desc}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Benefits Grid */}
        <div className="mt-20 grid md:grid-cols-3 gap-8">
          <div className="bg-blue-50 dark:bg-blue-900/10 p-8 rounded-2xl border border-blue-100 dark:border-blue-800">
            <Building2 className="w-10 h-10 text-blue-600 mb-4" />
            <h3 className="text-lg font-bold mb-2">Enterprise</h3>
            <p className="text-sm text-muted-foreground">Reduces onboarding time and accelerates productivity through AI-driven paths.</p>
          </div>
          <div className="bg-teal-50 dark:bg-teal-900/10 p-8 rounded-2xl border border-teal-100 dark:border-teal-800">
            <Globe2 className="w-10 h-10 text-teal-600 mb-4" />
            <h3 className="text-lg font-bold mb-2">Training Partners</h3>
            <p className="text-sm text-muted-foreground">Expands reach and impact without proportional staff increases using our platform.</p>
          </div>
          <div className="bg-purple-50 dark:bg-purple-900/10 p-8 rounded-2xl border border-purple-100 dark:border-purple-800">
            <ShieldCheck className="w-10 h-10 text-purple-600 mb-4" />
            <h3 className="text-lg font-bold mb-2">Government</h3>
            <p className="text-sm text-muted-foreground">Deliver standardized, compliant training playbooks with measurable outcomes.</p>
          </div>
        </div>
      </Section>

      {/* Market Opportunity */}
      <Section id="market" background="gray">
        <div className="grid lg:grid-cols-2 gap-16">
          <div>
            <SectionHeader 
              title="Market Opportunity" 
              subtitle="Ideally positioned at the intersection of massive corporate training demand and the AI revolution."
              centered={false}
            />
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="text-4xl font-bold text-primary">8.2%</div>
                <div>
                  <div className="font-bold text-lg">CAGR Corporate Training</div>
                  <p className="text-muted-foreground text-sm">Growing from $389.6B to $791.9B by 2032</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="text-4xl font-bold text-secondary">22.3%</div>
                <div>
                  <div className="font-bold text-lg">CAGR AI Workforce</div>
                  <p className="text-muted-foreground text-sm">Exploding from $1.9B to $14.2B by 2032</p>
                </div>
              </div>
              
              <div className="pt-8 border-t border-border">
                <h4 className="font-bold mb-4">Business Model</h4>
                <div className="space-y-3">
                  <div className="flex justify-between items-center p-3 bg-background rounded-lg border border-border">
                    <span className="font-medium">Essential Plan</span>
                    <span className="font-bold text-primary">$30 <span className="text-muted-foreground text-xs font-normal">/user/mo</span></span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-background rounded-lg border border-border">
                    <span className="font-medium">Professional Plan</span>
                    <span className="font-bold text-primary">$100 <span className="text-muted-foreground text-xs font-normal">/user/mo</span></span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-primary text-primary-foreground rounded-lg shadow-md">
                    <span className="font-medium">Enterprise Premium</span>
                    <span className="font-bold text-white">$200 <span className="text-white/80 text-xs font-normal">/user/mo</span></span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div>
            <MarketChart />
            <p className="text-center text-sm text-muted-foreground mt-4 italic">
              Sources: Association for Talent Development (2025), market.us
            </p>
          </div>
        </div>
      </Section>

      {/* Roadmap */}
      <Section id="roadmap">
        <SectionHeader 
          title="Growth Roadmap" 
          subtitle="A clear path from pilot programs to international expansion."
        />
        <RoadmapTimeline />
      </Section>

      {/* Team */}
      <Section id="team" background="gray">
        <SectionHeader title="Leadership" centered />
        <div className="max-w-4xl mx-auto bg-card rounded-2xl overflow-hidden shadow-xl border border-border/50">
          <div className="md:flex">
            <div className="md:w-1/3 bg-primary/5 flex flex-col items-center justify-center p-8 text-center border-r border-border/50">
              <div className="w-32 h-32 rounded-full bg-primary/20 mb-4 flex items-center justify-center overflow-hidden">
                {/* Placeholder avatar since no image provided */}
                <Users className="w-12 h-12 text-primary" />
              </div>
              <h3 className="text-xl font-bold">Lloyd Spencer</h3>
              <p className="text-primary font-medium mb-4">Founder & CEO</p>
              <div className="flex gap-2 justify-center">
                <a href="mailto:lloyd@workforcementor.com" className="p-2 hover:bg-primary/10 rounded-full transition-colors">
                  <div className="w-5 h-5 bg-primary/20 rounded-full" />
                </a>
              </div>
            </div>
            <div className="md:w-2/3 p-8 md:p-12">
              <h4 className="text-2xl font-bold mb-4">Visionary Leadership</h4>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                "My vision is to create a scalable, intelligent mentoring ecosystem that empowers both employees and organizations to continuously learn, adapt, and thrive in the age of AI."
              </p>
              
              <div className="space-y-2">
                <p className="font-bold text-sm uppercase tracking-wide text-muted-foreground">Advisors</p>
                <div className="flex flex-wrap gap-3">
                  {["Farina Ahsan", "Marilee Fitch", "Ahsan Iqbal"].map((advisor) => (
                    <span key={advisor} className="px-3 py-1 bg-secondary/10 text-secondary-foreground rounded-full text-sm font-medium">
                      {advisor}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Contact Section */}
      <Section id="contact" className="bg-gradient-to-b from-background to-primary/5">
        <div className="grid lg:grid-cols-2 gap-16">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Partner with a <br/> Category-Defining Company</h2>
            <p className="text-xl text-muted-foreground mb-8">
              This is not just a financial opportunity—it's a chance to revolutionize how organizations develop, empower, and retain their most valuable asset: their people.
            </p>
            
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-bold">Phone</div>
                  <div className="text-muted-foreground">+1 (425) 270-8160</div>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                  <Globe2 className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-bold">Website</div>
                  <div className="text-muted-foreground">www.promentra.ai</div>
                </div>
              </div>
            </div>

            <div className="mt-12 p-6 bg-yellow-50 dark:bg-yellow-900/10 border border-yellow-200 dark:border-yellow-800 rounded-xl">
              <h4 className="font-bold text-yellow-800 dark:text-yellow-500 mb-2">Alpha Customer Invitation</h4>
              <p className="text-sm text-yellow-800/80 dark:text-yellow-500/80">
                Join Workforce Mentor as an alpha customer. Gain early access, influence roadmap, and secure preferential terms.
              </p>
            </div>
          </div>
          
          <div>
            <ContactForm />
          </div>
        </div>
      </Section>

      {/* Footer */}
      <footer className="bg-card border-t border-border py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-muted-foreground text-sm">
            © {new Date().getFullYear()} Workforce Mentor Inc. All rights reserved.
          </div>
          <div className="flex gap-8 text-sm font-medium">
            <a href="#" className="text-muted-foreground hover:text-foreground">Privacy Policy</a>
            <a href="#" className="text-muted-foreground hover:text-foreground">Terms of Service</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
