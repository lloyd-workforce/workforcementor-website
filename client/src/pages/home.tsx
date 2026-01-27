import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertContactSchema, type InsertContactSubmission } from "@shared/schema";
import { api } from "@shared/routes";
import { useToast } from "@/hooks/use-toast";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { 
  ArrowRight, 
  Brain, 
  Users, 
  MessageSquare,
  ShieldCheck, 
  Globe, 
  CheckCircle,
  Building2,
  GraduationCap,
  Briefcase,
  Award,
  Clock,
  AlertTriangle,
  BookOpen,
  TrendingUp,
  Search,
  FileCheck,
  Layers,
} from "lucide-react";
import constructionWorkerImg from "@assets/construction_worker_-_woman_1767274686891.png";
import promentraScreenshot from "@assets/image_1767974163854.png";

export default function Home() {
  const { toast } = useToast();
  
  const form = useForm<InsertContactSubmission>({
    resolver: zodResolver(insertContactSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      company: "",
      address: "",
      interests: [],
      message: ""
    }
  });

  const mutation = useMutation({
    mutationFn: async (data: InsertContactSubmission) => {
      await apiRequest("POST", api.contact.create.path, data);
    },
    onSuccess: () => {
      toast({
        title: "You're on the List!",
        description: "Thank you for joining the Workforce Mentor early access list. We'll be in touch soon.",
      });
      form.reset();
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to submit. Please try again.",
        variant: "destructive"
      });
    }
  });

  const onSubmit = (data: InsertContactSubmission) => {
    mutation.mutate(data);
  };

  const scrollToSignup = () => {
    document.getElementById("signup")?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToInvestor = () => {
    form.setValue("message", "I'm interested in investment opportunities. Please send me more information including an investor presentation.");
    document.getElementById("signup")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      {/* Navigation */}
      <nav className="border-b sticky top-0 bg-background/95 backdrop-blur z-50">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center gap-4">
          <div className="font-bold text-xl md:text-2xl text-primary">Workforce Mentor</div>
          <div className="hidden lg:flex gap-6">
            <a href="#platforms" className="text-sm text-muted-foreground" data-testid="link-platforms">Our Platforms</a>
            <a href="#problem" className="text-sm text-muted-foreground" data-testid="link-problem">The Problem</a>
            <a href="#solution" className="text-sm text-muted-foreground" data-testid="link-solution">Solution</a>
            <a href="#how-it-works" className="text-sm text-muted-foreground" data-testid="link-how">How It Works</a>
            <a href="#who" className="text-sm text-muted-foreground" data-testid="link-who">Who It's For</a>
          </div>
          <Button onClick={scrollToSignup} data-testid="button-nav-join">Join Waitlist</Button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative py-20 lg:py-28 overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-blue-400 font-medium mb-3 uppercase tracking-wider text-sm">Workforce Mentor</p>
              <h1 className="text-4xl lg:text-6xl font-bold tracking-tight mb-6" data-testid="text-hero-headline">
                Agentic AI-Powered Platforms That <span className="text-blue-400">Empower People</span>
              </h1>
              <p className="text-lg lg:text-xl text-slate-300 mb-8 leading-relaxed" data-testid="text-hero-subheadline">
                We build intelligent platforms that combine the power of Agentic AI with human expertise—delivering training, research, and professional development that actually works.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" onClick={scrollToSignup} className="bg-blue-600 text-lg px-8" data-testid="button-hero-cta">
                  Get Early Access
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </div>
              <p className="text-sm text-slate-400 mt-4">
                Join the early access list for pilot opportunities and launch pricing.
              </p>
            </div>
            <div className="hidden lg:block">
              <img 
                src={constructionWorkerImg} 
                alt="Professional using Workforce Mentor platforms" 
                className="rounded-2xl shadow-2xl w-full max-w-lg mx-auto"
              />
            </div>
          </div>
        </div>
        <div className="absolute top-1/2 right-0 -translate-y-1/2 translate-x-1/4 w-[800px] h-[800px] bg-blue-500/10 rounded-full blur-3xl" />
      </section>

      {/* Trust Strip */}
      <section className="py-6 bg-slate-100 dark:bg-slate-800 border-b">
        <div className="container mx-auto px-6">
          <div className="flex flex-wrap justify-center gap-6 md:gap-12 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <Award className="h-4 w-4 text-primary" />
              <span>Built by industry veterans and training specialists</span>
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-primary" />
              <span>Designed for job preparation and professional growth</span>
            </div>
            <div className="flex items-center gap-2">
              <Brain className="h-4 w-4 text-primary" />
              <span>Patent Pending Hybrid AI and Human Mentor Platform</span>
            </div>
          </div>
        </div>
      </section>

      {/* Our Platforms Section */}
      <section id="platforms" className="py-20 lg:py-24 bg-gradient-to-b from-white to-slate-50 dark:from-slate-900 dark:to-slate-800">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4" data-testid="text-platforms-headline">Our Platforms</h2>
            <p className="text-lg text-muted-foreground">
              Two powerful AI applications designed to empower professionals, learners, and organizations.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* ProMentra Card */}
            <Card className="bg-white dark:bg-slate-800 overflow-hidden border-2">
              <CardContent className="p-0">
                <div className="bg-gradient-to-r from-blue-600 to-blue-700 p-6 text-white">
                  <div className="flex items-center gap-3 mb-2">
                    <Users className="h-8 w-8" />
                    <h3 className="text-2xl font-bold" data-testid="text-platform-promentra">ProMentra</h3>
                  </div>
                  <p className="text-blue-100">AI-Powered Workforce Training & Mentoring</p>
                </div>
                <div className="p-6">
                  <p className="text-muted-foreground mb-6">
                    Combines Agentic AI with human expert mentors to deliver contextual, on-the-job training that actually sticks.
                  </p>
                  <ul className="space-y-3 mb-6">
                    <li className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                      <span className="text-sm">AI guidance for step-by-step learning</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                      <span className="text-sm">Access to vetted human mentors</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                      <span className="text-sm">Real-time support while working</span>
                    </li>
                  </ul>
                  <a 
                    href="https://promentra.ai" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-blue-600 font-medium"
                    data-testid="link-promentra"
                  >
                    Visit promentra.ai <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
              </CardContent>
            </Card>

            {/* ProLibria Card */}
            <Card className="bg-white dark:bg-slate-800 overflow-hidden border-2">
              <CardContent className="p-0">
                <div className="bg-gradient-to-r from-cyan-500 to-cyan-600 p-6 text-white">
                  <div className="flex items-center gap-3 mb-2">
                    <Search className="h-8 w-8" />
                    <h3 className="text-2xl font-bold" data-testid="text-platform-prolibria">ProLibria</h3>
                  </div>
                  <p className="text-cyan-100">Agentic AI Research Assistant</p>
                </div>
                <div className="p-6">
                  <p className="text-muted-foreground mb-6">
                    An MCP-ready research assistant that delivers citation-verified research you can actually defend.
                  </p>
                  <ul className="space-y-3 mb-6">
                    <li className="flex items-start gap-3">
                      <FileCheck className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                      <span className="text-sm">Citation-first responses with verified sources</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <Layers className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                      <span className="text-sm">Complete research packets on demand</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <Brain className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                      <span className="text-sm">Native agent integration (Claude, GPT, MCP)</span>
                    </li>
                  </ul>
                  <a 
                    href="https://prolibria.com" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-cyan-600 font-medium"
                    data-testid="link-prolibria"
                  >
                    Visit prolibria.com <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* The Problem */}
      <section id="problem" className="py-20 lg:py-24">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4" data-testid="text-problem-headline">Training Is Expensive. Ineffective. And Disconnected From Real Work.</h2>
            <p className="text-lg text-muted-foreground">
              Organizations spend billions on onboarding and upskilling—yet most learning never translates into performance. Static courses, generic AI tools, and limited access to mentors leave employees stuck when real judgment is required.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center p-6">
              <div className="mx-auto mb-4 w-14 h-14 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center">
                <Clock className="h-7 w-7 text-red-600 dark:text-red-400" />
              </div>
              <h3 className="font-semibold mb-2" data-testid="text-problem-rampup">Long Ramp-Up Times</h3>
              <p className="text-sm text-muted-foreground">New hires take months to become productive</p>
            </div>
            <div className="text-center p-6">
              <div className="mx-auto mb-4 w-14 h-14 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center">
                <AlertTriangle className="h-7 w-7 text-red-600 dark:text-red-400" />
              </div>
              <h3 className="font-semibold mb-2" data-testid="text-problem-mistakes">Repeated Mistakes</h3>
              <p className="text-sm text-muted-foreground">Without real-time guidance, errors compound</p>
            </div>
            <div className="text-center p-6">
              <div className="mx-auto mb-4 w-14 h-14 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center">
                <BookOpen className="h-7 w-7 text-red-600 dark:text-red-400" />
              </div>
              <h3 className="font-semibold mb-2" data-testid="text-problem-knowledge">Lost Institutional Knowledge</h3>
              <p className="text-sm text-muted-foreground">Expert knowledge walks out the door with retirees</p>
            </div>
          </div>
        </div>
      </section>

      {/* The Solution */}
      <section id="solution" className="py-20 lg:py-24 bg-green-100 dark:bg-green-900/30">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4" data-testid="text-solution-headline">Why Workforce Mentor Built <a href="https://promentra.ai" target="_blank" rel="noopener noreferrer" className="text-primary underline" data-testid="link-solution-promentra">ProMentra</a></h2>
            <p className="text-lg text-muted-foreground">
              <a href="https://promentra.ai" target="_blank" rel="noopener noreferrer" className="text-primary underline" data-testid="link-solution-promentra-2">ProMentra</a> is a hybrid system that combines <strong>Agentic AI</strong> for structured, context-aware guidance with <strong>experienced human mentors</strong> for judgment, nuance, and accountability.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <Card className="bg-white dark:bg-slate-800">
              <CardContent className="pt-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center flex-shrink-0">
                    <Brain className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-2" data-testid="text-solution-ai">Agentic AI Guidance</h3>
                    <p className="text-muted-foreground">Intelligent AI that understands your context, breaks down complex tasks, and guides you step-by-step through real work situations.</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="bg-white dark:bg-slate-800">
              <CardContent className="pt-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center flex-shrink-0">
                    <Users className="h-6 w-6 text-green-600 dark:text-green-400" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-2" data-testid="text-solution-mentors">Human Expert Mentors</h3>
                    <p className="text-muted-foreground">When judgment matters, connect instantly with vetted industry professionals who provide real accountability and nuanced advice.</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
          <div className="text-center mt-10">
            <p className="text-lg font-medium text-primary">
              This blend delivers continuous, on-the-job learning that adapts to each role, task, and moment.
            </p>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-20 lg:py-24">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4" data-testid="text-how-headline">How It Works</h2>
            <p className="text-lg text-muted-foreground">
              Three simple steps to transform how your team learns on the job.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-8 bg-slate-50 dark:bg-slate-900/50 rounded-2xl border">
              <div className="mx-auto mb-6 w-16 h-16 rounded-full bg-blue-600 text-white flex items-center justify-center text-2xl font-bold">1</div>
              <MessageSquare className="h-10 w-10 text-primary mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-3" data-testid="text-step-1">Ask While You're Working</h3>
              <p className="text-muted-foreground">
                Employees ask questions in real context—no searching manuals or courses.
              </p>
            </div>
            <div className="text-center p-8 bg-slate-50 dark:bg-slate-900/50 rounded-2xl border">
              <div className="mx-auto mb-6 w-16 h-16 rounded-full bg-blue-600 text-white flex items-center justify-center text-2xl font-bold">2</div>
              <Brain className="h-10 w-10 text-primary mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-3" data-testid="text-step-2">Get Structured Guidance</h3>
              <p className="text-muted-foreground">
                AI breaks problems into clear steps, reinforcing learning instead of dumping answers.
              </p>
            </div>
            <div className="text-center p-8 bg-slate-50 dark:bg-slate-900/50 rounded-2xl border">
              <div className="mx-auto mb-6 w-16 h-16 rounded-full bg-blue-600 text-white flex items-center justify-center text-2xl font-bold">3</div>
              <Users className="h-10 w-10 text-primary mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-3" data-testid="text-step-3">Escalate to a Human Expert</h3>
              <p className="text-muted-foreground">
                When judgment matters, <a href="https://promentra.ai" target="_blank" rel="noopener noreferrer" className="text-primary underline" data-testid="link-how-promentra">ProMentra</a> connects the worker to a vetted professional mentor.
              </p>
            </div>
          </div>
          <div className="max-w-5xl mx-auto mt-12">
            <a 
              href="https://promentra.ai" 
              target="_blank" 
              rel="noopener noreferrer"
              className="block cursor-pointer"
              data-testid="link-promentra-screenshot"
            >
              <img 
                src={promentraScreenshot} 
                alt="ProMentra AI Mentor Platform Interface" 
                className="rounded-xl shadow-2xl border border-slate-200 dark:border-slate-700 w-full"
                data-testid="img-promentra-screenshot"
              />
            </a>
          </div>
        </div>
      </section>

      {/* Who It's For */}
      <section id="who" className="py-20 lg:py-24 bg-slate-100 dark:bg-slate-800">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4" data-testid="text-who-headline">Who It's For</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="bg-white dark:bg-slate-900">
              <CardContent className="pt-6">
                <Building2 className="h-10 w-10 text-primary mb-4" />
                <h3 className="font-semibold text-lg mb-2" data-testid="text-audience-enterprise">Enterprises</h3>
                <p className="text-sm text-muted-foreground">Reducing onboarding time and compliance risk</p>
              </CardContent>
            </Card>
            <Card className="bg-white dark:bg-slate-900">
              <CardContent className="pt-6">
                <Briefcase className="h-10 w-10 text-primary mb-4" />
                <h3 className="font-semibold text-lg mb-2" data-testid="text-audience-midmarket">Mid-Market Companies</h3>
                <p className="text-sm text-muted-foreground">Scaling training without adding headcount</p>
              </CardContent>
            </Card>
            <Card className="bg-white dark:bg-slate-900">
              <CardContent className="pt-6">
                <Award className="h-10 w-10 text-primary mb-4" />
                <h3 className="font-semibold text-lg mb-2" data-testid="text-audience-professionals">Experienced Professionals</h3>
                <p className="text-sm text-muted-foreground">Sharing expertise as mentors</p>
              </CardContent>
            </Card>
            <Card className="bg-white dark:bg-slate-900">
              <CardContent className="pt-6">
                <GraduationCap className="h-10 w-10 text-primary mb-4" />
                <h3 className="font-semibold text-lg mb-2" data-testid="text-audience-employees">Employees</h3>
                <p className="text-sm text-muted-foreground">Who need answers that actually help them do the job</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Why This Matters Now */}
      <section className="py-20 lg:py-24">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4" data-testid="text-why-headline">Why This Matters Now</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto mb-10">
            <div className="text-center p-6">
              <TrendingUp className="h-10 w-10 text-primary mx-auto mb-4" />
              <h3 className="font-semibold mb-2">Training Spend Rising</h3>
              <p className="text-sm text-muted-foreground">But effectiveness is not keeping pace</p>
            </div>
            <div className="text-center p-6">
              <AlertTriangle className="h-10 w-10 text-primary mx-auto mb-4" />
              <h3 className="font-semibold mb-2">Skills Gaps Accelerating</h3>
              <p className="text-sm text-muted-foreground">Across every industry</p>
            </div>
            <div className="text-center p-6">
              <Users className="h-10 w-10 text-primary mx-auto mb-4" />
              <h3 className="font-semibold mb-2">AI Must Augment People</h3>
              <p className="text-sm text-muted-foreground">Not replace them</p>
            </div>
          </div>
          <div className="text-center">
            <p className="text-xl font-semibold text-primary">
              <a href="https://promentra.ai" target="_blank" rel="noopener noreferrer" className="underline" data-testid="link-why-promentra">ProMentra</a> was designed for this moment.
            </p>
          </div>
        </div>
      </section>

      {/* Final CTA - Sign Up */}
      <section id="signup" className="py-20 lg:py-24 bg-gradient-to-br from-blue-900 via-slate-800 to-slate-900 text-white">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-start">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold mb-6" data-testid="text-cta-headline">Get Early Access to Our Platforms</h2>
              <p className="text-lg text-slate-300 mb-8">
                Join the Workforce Mentor early access list to:
              </p>
              <ul className="space-y-4 mb-8">
                <li className="flex gap-3">
                  <CheckCircle className="h-5 w-5 text-green-400 mt-1 flex-shrink-0" />
                  <span>Participate in pilots</span>
                </li>
                <li className="flex gap-3">
                  <CheckCircle className="h-5 w-5 text-green-400 mt-1 flex-shrink-0" />
                  <span>Influence product direction</span>
                </li>
                <li className="flex gap-3">
                  <CheckCircle className="h-5 w-5 text-green-400 mt-1 flex-shrink-0" />
                  <span>Secure early-access pricing</span>
                </li>
              </ul>
              <div className="space-y-4 text-slate-300">
                <div className="flex items-center gap-3">
                  <Globe className="h-5 w-5 text-blue-400" />
                  <span>www.workforcementor.com</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-blue-400" />
                  <span>info@workforcementor.com</span>
                </div>
              </div>
            </div>
            <div className="bg-white p-8 rounded-2xl">
              <h3 className="text-xl font-bold mb-6 text-slate-900" data-testid="text-form-title">Join the Workforce Mentor Early Access List</h3>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 text-slate-900">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Name</FormLabel>
                        <FormControl>
                          <Input placeholder="Your name" {...field} data-testid="input-name" />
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
                        <FormLabel>Email <span className="text-destructive">*</span></FormLabel>
                        <FormControl>
                          <Input placeholder="you@company.com" {...field} data-testid="input-email" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="phone"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Phone Number</FormLabel>
                        <FormControl>
                          <Input placeholder="+1 (555) 123-4567" {...field} value={field.value || ""} data-testid="input-phone" />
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
                        <FormLabel>Company / Organization</FormLabel>
                        <FormControl>
                          <Input placeholder="Your company name" {...field} value={field.value || ""} data-testid="input-company" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="interests"
                    render={() => (
                      <FormItem>
                        <FormLabel>I'm interested in being a:</FormLabel>
                        <div className="space-y-2 mt-2">
                          {[
                            { id: "learner", label: "Learner" },
                            { id: "sme", label: "Subject Matter Expert" },
                            { id: "customer", label: "Customer" },
                            { id: "investor", label: "Investor" },
                          ].map((item) => (
                            <FormField
                              key={item.id}
                              control={form.control}
                              name="interests"
                              render={({ field }) => (
                                <FormItem className="flex items-center space-x-3 space-y-0">
                                  <FormControl>
                                    <Checkbox
                                      checked={field.value?.includes(item.id)}
                                      onCheckedChange={(checked) => {
                                        const currentValue = field.value || [];
                                        if (checked) {
                                          field.onChange([...currentValue, item.id]);
                                        } else {
                                          field.onChange(currentValue.filter((v) => v !== item.id));
                                        }
                                      }}
                                      data-testid={`checkbox-${item.id}`}
                                    />
                                  </FormControl>
                                  <FormLabel className="font-normal cursor-pointer">{item.label}</FormLabel>
                                </FormItem>
                              )}
                            />
                          ))}
                        </div>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>How can we help you?</FormLabel>
                        <FormControl>
                          <Textarea placeholder="Tell us about your training challenges..." {...field} data-testid="input-message" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button type="submit" className="w-full" size="lg" disabled={mutation.isPending} data-testid="button-submit">
                    {mutation.isPending ? "Joining..." : "Join the Early Access List"}
                  </Button>
                </form>
              </Form>
            </div>
          </div>
        </div>
      </section>

      {/* Investor Section (Lower Priority) */}
      <section className="py-12 bg-slate-50 dark:bg-slate-900/50 border-t">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto">
            <h3 className="text-xl font-semibold mb-3" data-testid="text-investor-headline">Investors</h3>
            <p className="text-muted-foreground mb-4">
              Interested in the investment opportunity? We're building a category-defining company at the intersection of AI and workforce development.
            </p>
            <Button variant="outline" onClick={scrollToInvestor} data-testid="button-investor">
              Request Investor Information
            </Button>
          </div>
        </div>
      </section>

      <footer className="py-8 border-t text-center text-sm text-muted-foreground">
        <div className="container mx-auto px-6">
          <div className="flex flex-wrap justify-center gap-6 mb-4">
            <a href="#platforms" data-testid="link-footer-platforms">Our Platforms</a>
            <a href="#problem" data-testid="link-footer-about">About</a>
            <a href="#signup" data-testid="link-footer-contact">Contact</a>
            <a href="https://promentra.ai" target="_blank" rel="noopener noreferrer" data-testid="link-footer-promentra">ProMentra.ai</a>
            <a href="https://prolibria.com" target="_blank" rel="noopener noreferrer" data-testid="link-footer-prolibria">ProLibria.com</a>
          </div>
          <p>© 2026 Workforce Mentor Inc. All rights reserved.</p>
          <p className="text-xs mt-2 text-muted-foreground/70">Agentic AI-Powered Platforms That Empower People</p>
        </div>
      </footer>
    </div>
  );
}
