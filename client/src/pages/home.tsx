import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertContactSchema, type InsertContactSubmission } from "@shared/schema";
import { api } from "@shared/routes";
import { useToast } from "@/hooks/use-toast";
import { useMutation } from "@tanstack/react-query";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { 
  ArrowRight, 
  BarChart, 
  Brain, 
  Users, 
  TrendingUp, 
  ShieldCheck, 
  Globe, 
  CheckCircle,
  Download
} from "lucide-react";

export default function Home() {
  const { toast } = useToast();
  
  const form = useForm<InsertContactSubmission>({
    resolver: zodResolver(insertContactSchema),
    defaultValues: {
      name: "",
      email: "",
      company: "",
      message: ""
    }
  });

  const mutation = useMutation({
    mutationFn: async (data: InsertContactSubmission) => {
      await apiRequest("POST", api.contact.create.path, data);
    },
    onSuccess: () => {
      toast({
        title: "Message Sent",
        description: "Thank you for your interest. We will be in touch shortly.",
      });
      form.reset();
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to send message. Please try again.",
        variant: "destructive"
      });
    }
  });

  const onSubmit = (data: InsertContactSubmission) => {
    mutation.mutate(data);
  };

  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      {/* Navigation */}
      <nav className="border-b sticky top-0 bg-background/95 backdrop-blur z-50">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <div className="font-bold text-2xl text-primary">ProMentra</div>
          <div className="hidden md:flex gap-6">
            <a href="#challenge" className="text-sm hover:text-primary transition-colors">The Challenge</a>
            <a href="#solution" className="text-sm hover:text-primary transition-colors">Solution</a>
            <a href="#market" className="text-sm hover:text-primary transition-colors">Market</a>
            <a href="#roadmap" className="text-sm hover:text-primary transition-colors">Roadmap</a>
            <a href="#team" className="text-sm hover:text-primary transition-colors">Team</a>
          </div>
          <Button onClick={scrollToContact}>Request Deck</Button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative py-24 lg:py-32 overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-5xl lg:text-7xl font-bold tracking-tight mb-6">
              The Future of <br/>
              <span className="text-blue-400">Workforce Training</span>
            </h1>
            <p className="text-xl lg:text-2xl text-slate-300 mb-10 leading-relaxed">
              Introducing <span className="font-semibold text-white">ProMentra</span>: Combining Level-4 Agentic AI with Industry Professional Experts to bridge the skills gap.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" onClick={scrollToContact} className="bg-blue-600 hover:bg-blue-700 text-lg px-8">
                Request Investor Deck
              </Button>
              <Button variant="outline" size="lg" className="text-lg px-8 bg-transparent text-white border-white hover:bg-white/10">
                <Download className="mr-2 h-5 w-5" />
                Download One-Pager
              </Button>
            </div>
          </div>
        </div>
        {/* Abstract Background Element */}
        <div className="absolute top-1/2 right-0 -translate-y-1/2 translate-x-1/4 w-[800px] h-[800px] bg-blue-500/10 rounded-full blur-3xl" />
      </section>

      {/* The Challenge */}
      <section id="challenge" className="py-24 bg-slate-50 dark:bg-slate-900/50">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6">The Challenge</h2>
              <p className="text-lg text-muted-foreground mb-6">
                The global training market is a vast, untapped opportunity ($389.6B), yet companies struggle to find effective, scalable solutions.
              </p>
              <ul className="space-y-4">
                <li className="flex gap-3">
                  <div className="mt-1 bg-red-100 dark:bg-red-900/30 p-1 rounded">
                    <TrendingUp className="h-5 w-5 text-red-600 dark:text-red-400" />
                  </div>
                  <div>
                    <h3 className="font-semibold">Inefficient Onboarding</h3>
                    <p className="text-sm text-muted-foreground">Costly, slow time-to-productivity for new hires.</p>
                  </div>
                </li>
                <li className="flex gap-3">
                  <div className="mt-1 bg-red-100 dark:bg-red-900/30 p-1 rounded">
                    <Users className="h-5 w-5 text-red-600 dark:text-red-400" />
                  </div>
                  <div>
                    <h3 className="font-semibold">Limited Scalability</h3>
                    <p className="text-sm text-muted-foreground">Human mentorship is unscalable; pure e-learning lacks engagement.</p>
                  </div>
                </li>
              </ul>
            </div>
            <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-lg border">
              <div className="text-center mb-8">
                <div className="text-5xl font-bold text-primary mb-2">$389.6B</div>
                <div className="text-sm text-muted-foreground">Corporate Training Market (2023)</div>
              </div>
              <div className="space-y-4">
                <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-blue-500 w-[40%]" />
                </div>
                <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-blue-400 w-[65%]" />
                </div>
                <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-blue-300 w-[85%]" />
                </div>
              </div>
              <p className="mt-8 text-center text-sm text-muted-foreground italic">
                "Companies often neglect meaningful on-the-job training—the human element that drives long-term growth."
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* The Solution */}
      <section id="solution" className="py-24">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-bold mb-4">The Solution: ProMentra</h2>
            <p className="text-lg text-muted-foreground">
              A Level-4 Agentic AI platform that autonomously plans and adapts workforce training while preserving human authority where it matters most.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card>
              <CardHeader>
                <Brain className="h-10 w-10 text-primary mb-2" />
                <CardTitle>Contextual Understanding</CardTitle>
              </CardHeader>
              <CardContent>
                AI that understands the specific context of your business and role, delivering hyper-relevant training content.
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <Users className="h-10 w-10 text-primary mb-2" />
                <CardTitle>Expert Matching</CardTitle>
              </CardHeader>
              <CardContent>
                Seamlessly connects learners with Subject Matter Experts (SMEs) via Zoom when human guidance is critical.
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <ShieldCheck className="h-10 w-10 text-primary mb-2" />
                <CardTitle>Structured & Audit-Ready</CardTitle>
              </CardHeader>
              <CardContent>
                Automated tracking and compliance ensuring all training meets regulatory and industry standards.
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Market Opportunity */}
      <section id="market" className="py-24 bg-slate-900 text-white">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16">
            <div>
              <h2 className="text-3xl font-bold mb-6">Market Opportunity</h2>
              <p className="text-slate-300 mb-8">
                We are positioned at the intersection of two explosive growth markets: Corporate Training and AI Workforce Management.
              </p>
              <div className="grid grid-cols-2 gap-8">
                <div>
                  <div className="text-4xl font-bold text-blue-400 mb-1">8.2%</div>
                  <div className="text-sm text-slate-400">CAGR Corporate Training</div>
                </div>
                <div>
                  <div className="text-4xl font-bold text-blue-400 mb-1">22.3%</div>
                  <div className="text-sm text-slate-400">CAGR AI Management</div>
                </div>
              </div>
            </div>
            <div className="space-y-6">
              <div className="p-6 bg-slate-800 rounded-lg border border-slate-700">
                <div className="flex justify-between items-end mb-2">
                  <span className="font-semibold">Corporate Training Market</span>
                  <span className="text-2xl font-bold">$791.9B</span>
                </div>
                <div className="text-sm text-slate-400">Projected by 2032</div>
              </div>
              <div className="p-6 bg-slate-800 rounded-lg border border-slate-700">
                <div className="flex justify-between items-end mb-2">
                  <span className="font-semibold">AI in Workforce Mgmt</span>
                  <span className="text-2xl font-bold">$14.2B</span>
                </div>
                <div className="text-sm text-slate-400">Projected by 2032</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Roadmap */}
      <section id="roadmap" className="py-24">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold mb-12 text-center">Growth Roadmap</h2>
          <div className="grid md:grid-cols-4 gap-4">
            {[
              { year: "2026", title: "Alpha/Beta", desc: "5 Pilot Clients, 10 Small Businesses" },
              { year: "2027", title: "First Ship", desc: "5 Major Accounts, 1,000 Small Businesses" },
              { year: "2028", title: "US Expansion", desc: "25 Major Accounts, 10,000 Small Businesses" },
              { year: "2029", title: "Global Scale", desc: "125 Major Accounts, International Expansion" },
            ].map((item, i) => (
              <div key={i} className="relative p-6 border rounded-xl hover:shadow-md transition-shadow">
                <div className="text-xl font-bold text-primary mb-2">{item.year}</div>
                <div className="font-semibold mb-2">{item.title}</div>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section id="team" className="py-24 bg-slate-50 dark:bg-slate-900/50">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-12">Leadership</h2>
          <div className="max-w-md mx-auto">
            <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-lg">
              <div className="w-24 h-24 bg-slate-200 rounded-full mx-auto mb-6 flex items-center justify-center">
                <Users className="h-10 w-10 text-slate-400" />
              </div>
              <h3 className="text-xl font-bold">Lloyd Spencer</h3>
              <div className="text-primary font-medium mb-4">Founder & CEO</div>
              <p className="text-muted-foreground text-sm">
                "Vision to create a scalable, intelligent mentoring ecosystem that empowers employees to thrive in the age of AI."
              </p>
            </div>
          </div>
          <div className="mt-12 grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <h4 className="font-semibold">Farina Ahsan</h4>
              <p className="text-sm text-muted-foreground">Advisor</p>
            </div>
            <div className="text-center">
              <h4 className="font-semibold">Marilee Fitch</h4>
              <p className="text-sm text-muted-foreground">Advisor</p>
            </div>
            <div className="text-center">
              <h4 className="font-semibold">Ahsan Iqbal</h4>
              <p className="text-sm text-muted-foreground">Advisor</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16">
            <div>
              <h2 className="text-3xl font-bold mb-6">Partner with a Category-Defining Company</h2>
              <p className="text-lg text-muted-foreground mb-8">
                This is not just a financial opportunity—it's a chance to revolutionize how organizations develop their most valuable asset: their people.
              </p>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <Globe className="h-5 w-5 text-primary" />
                  <span>www.promentra.ai</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-primary" />
                  <span>lloyd@workforcementor.com</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-primary" />
                  <span>+1 (425) 270-8160</span>
                </div>
              </div>
            </div>
            <div className="bg-slate-50 dark:bg-slate-900/50 p-8 rounded-2xl">
              <h3 className="text-xl font-bold mb-6">Request Information</h3>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Name</FormLabel>
                        <FormControl>
                          <Input placeholder="John Doe" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Email</FormLabel>
                        <FormControl>
                          <Input placeholder="john@example.com" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="company"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Company</FormLabel>
                        <FormControl>
                          <Input placeholder="Acme Inc." {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Message</FormLabel>
                        <FormControl>
                          <Textarea placeholder="I'm interested in the seed round..." {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button type="submit" className="w-full" disabled={mutation.isPending}>
                    {mutation.isPending ? "Sending..." : "Send Message"}
                  </Button>
                </form>
              </Form>
            </div>
          </div>
        </div>
      </section>

      <footer className="py-8 border-t text-center text-sm text-muted-foreground">
        © 2026 Workforce Mentor Inc. All rights reserved.
      </footer>
    </div>
  );
}
