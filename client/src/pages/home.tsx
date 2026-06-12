import { useState, useRef, useCallback } from "react";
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
  AlertTriangle,
  BookOpen,
  Search,
  FileCheck,
  Layers,
  Mic,
  MicOff,
  Sparkles,
  Loader2,
} from "lucide-react";
import { SiAndroid } from "react-icons/si";
import NewsletterSegmented from "@/components/newsletter-segmented";
import constructionWorkerImg from "@assets/construction_worker_-_woman_1767274686891.png";
import promentraScreenshot from "@assets/image_1767974163854.png";
import prolibriaScreenshot from "@assets/image_1769544996250.png";
import proSummaryLogo from "@assets/prosummarylogo_1781281087079.png";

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

  // Speech-to-text state
  const [isListening, setIsListening] = useState(false);
  const [isImproving, setIsImproving] = useState(false);
  const recognitionRef = useRef<any>(null);

  const toggleSpeechRecognition = useCallback(() => {
    const win = window as any;
    if (!win.webkitSpeechRecognition && !win.SpeechRecognition) {
      toast({
        title: "Not Supported",
        description: "Speech recognition is not supported in your browser.",
        variant: "destructive"
      });
      return;
    }

    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
      return;
    }

    const SpeechRecognitionClass = win.SpeechRecognition || win.webkitSpeechRecognition;
    const recognition = new SpeechRecognitionClass();
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = 'en-US';

    recognition.onresult = (event: any) => {
      let transcript = '';
      for (let i = 0; i < event.results.length; i++) {
        transcript += event.results[i][0].transcript;
      }
      const currentMessage = form.getValues("message") || '';
      form.setValue("message", currentMessage + (currentMessage ? ' ' : '') + transcript);
    };

    recognition.onerror = () => {
      setIsListening(false);
      toast({
        title: "Speech Error",
        description: "Failed to recognize speech. Please try again.",
        variant: "destructive"
      });
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognitionRef.current = recognition;
    recognition.start();
    setIsListening(true);
  }, [isListening, form, toast]);

  const improveWithAI = useCallback(async () => {
    const currentMessage = form.getValues("message");
    if (!currentMessage || currentMessage.trim().length < 10) {
      toast({
        title: "Not Enough Text",
        description: "Please enter more text before improving with AI.",
        variant: "destructive"
      });
      return;
    }

    setIsImproving(true);
    try {
      const response = await fetch("/api/improve-text", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: currentMessage })
      });
      
      if (!response.ok) {
        throw new Error("Failed to improve text");
      }
      
      const data = await response.json();
      form.setValue("message", data.improvedText);
      toast({
        title: "Text Improved",
        description: "Your message has been enhanced by AI.",
      });
    } catch {
      toast({
        title: "Error",
        description: "Failed to improve text. Please try again.",
        variant: "destructive"
      });
    } finally {
      setIsImproving(false);
    }
  }, [form, toast]);

  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      {/* Navigation */}
      <nav className="border-b sticky top-0 bg-background/95 backdrop-blur z-50">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center gap-4">
          <div className="font-bold text-xl md:text-2xl text-primary">Workforce Mentor</div>
          <div className="hidden lg:flex gap-6">
            <a href="#platforms" className="text-sm text-muted-foreground" data-testid="link-platforms">Our Platforms</a>
            <a href="#how-it-works" className="text-sm text-muted-foreground" data-testid="link-how">Training</a>
            <a href="#who" className="text-sm text-muted-foreground" data-testid="link-who">Research</a>
            <a href="/about" className="text-sm text-muted-foreground" data-testid="link-about">About</a>
          </div>
          <div className="flex items-center gap-3">
            <a href="/about" className="lg:hidden text-sm font-medium text-muted-foreground hover:text-foreground transition-colors" data-testid="link-about-mobile">About</a>
            <Button onClick={scrollToSignup} data-testid="button-nav-join">Join Waitlist</Button>
          </div>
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
              Three powerful AI applications designed to empower professionals, learners, and organizations.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {/* ProMentra Card */}
            <Card className="bg-white dark:bg-slate-800 overflow-hidden border-2">
              <CardContent className="p-0">
                <div className="bg-gradient-to-r from-blue-600 to-blue-700 p-6 text-white">
                  <div className="flex items-center gap-3 mb-2">
                    <Users className="h-8 w-8" />
                    <h3 className="text-2xl font-bold" data-testid="text-platform-promentra"><a href="https://promentra.ai" target="_blank" rel="noopener noreferrer" className="underline">ProMentra</a></h3>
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
                    <h3 className="text-2xl font-bold" data-testid="text-platform-prolibria"><a href="https://prolibria.com" target="_blank" rel="noopener noreferrer" className="underline">ProLibria</a></h3>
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

            {/* ProSummary Card */}
            <Card className="bg-white dark:bg-slate-800 overflow-hidden border-2">
              <CardContent className="p-0">
                <div className="bg-gradient-to-r from-green-500 to-green-600 p-6 text-white">
                  <div className="flex items-center gap-3 mb-2">
                    <img src={proSummaryLogo} alt="ProSummary logo" className="h-10 w-10 rounded-lg" />
                    <h3 className="text-2xl font-bold" data-testid="text-platform-prosummary">ProSummary</h3>
                  </div>
                  <p className="text-green-100">AI Article & Content Summarizer</p>
                </div>
                <div className="p-6">
                  <p className="text-muted-foreground mb-5">
                    Summarize anything instantly — URLs, documents, images, and text
                  </p>
                  <div className="flex items-center gap-3 mb-5 p-3 rounded-lg bg-slate-50 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600">
                    <img src="/mistral-logo.webp" alt="Mistral AI" className="h-5 object-contain" />
                    <span className="text-slate-300 dark:text-slate-500 text-sm">·</span>
                    <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                      <SiAndroid className="h-4 w-4 text-[#3DDC84]" />
                      <span>Android</span>
                    </div>
                  </div>
                  <ul className="space-y-3 mb-6">
                    <li className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                      <span className="text-sm">Paste any URL for an instant summary</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                      <span className="text-sm">Summarizes PDFs, Word files, and images</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                      <span className="text-sm">Available free on Google Play</span>
                    </li>
                  </ul>
                  <a
                    href="https://play.google.com/store/search?q=prosummary+workforce+mentor&c=apps"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-green-600 font-medium"
                    data-testid="link-prosummary"
                  >
                    Get it on Google Play <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>


      {/* How It Works */}
      <section id="how-it-works" className="py-20 lg:py-24 bg-green-50 dark:bg-green-900/20">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4" data-testid="text-how-headline">Transform Your Workforce Training</h2>
            <p className="text-lg text-muted-foreground">
              <a href="https://promentra.ai" target="_blank" rel="noopener noreferrer" className="bg-blue-600 text-white font-bold px-2 py-0.5 rounded">ProMentra</a> combines Agentic AI and human mentorship to deliver adaptive, personalized, and scalable training across industries. From construction to healthcare, empower your teams with the wisdom of experts.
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

      {/* Research Section */}
      <section id="who" className="py-20 lg:py-24 bg-slate-100 dark:bg-slate-800">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4" data-testid="text-who-headline">Verifiable Agentic AI Research You Can Trust</h2>
            <p className="text-lg text-muted-foreground">
              <a href="https://prolibria.com" target="_blank" rel="noopener noreferrer" className="bg-blue-600 text-white font-bold px-2 py-0.5 rounded">ProLibria</a> delivers accurate results, verifiable sources, audit trails, and downloadable evidence for research and education.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card className="bg-white dark:bg-slate-900">
              <CardContent className="pt-6">
                <Search className="h-10 w-10 text-primary mb-4" />
                <h3 className="font-semibold text-lg mb-2" data-testid="text-research-faster">Faster, Deeper Research</h3>
                <p className="text-sm text-muted-foreground">Autonomous research agents plan and execute multi-step investigations, reducing hours of manual searching to minutes.</p>
              </CardContent>
            </Card>
            <Card className="bg-white dark:bg-slate-900">
              <CardContent className="pt-6">
                <FileCheck className="h-10 w-10 text-primary mb-4" />
                <h3 className="font-semibold text-lg mb-2" data-testid="text-research-citations">Citations You Can Stand Behind</h3>
                <p className="text-sm text-muted-foreground">Every result is grounded in retrieved source material—patents, academic literature, standards, and institutional publications.</p>
              </CardContent>
            </Card>
            <Card className="bg-white dark:bg-slate-900">
              <CardContent className="pt-6">
                <Layers className="h-10 w-10 text-primary mb-4" />
                <h3 className="font-semibold text-lg mb-2" data-testid="text-research-findings">Clear, Structured Findings</h3>
                <p className="text-sm text-muted-foreground">Receive organized research outputs designed for professional use: summaries, issue breakdowns, source tables, and insights.</p>
              </CardContent>
            </Card>
            <Card className="bg-white dark:bg-slate-900">
              <CardContent className="pt-6">
                <BookOpen className="h-10 w-10 text-primary mb-4" />
                <h3 className="font-semibold text-lg mb-2" data-testid="text-research-reusable">Reusable Research Assets</h3>
                <p className="text-sm text-muted-foreground">Save and reuse research packets, building a growing institutional knowledge base instead of starting from scratch.</p>
              </CardContent>
            </Card>
            <Card className="bg-white dark:bg-slate-900">
              <CardContent className="pt-6">
                <MessageSquare className="h-10 w-10 text-primary mb-4" />
                <h3 className="font-semibold text-lg mb-2" data-testid="text-research-natural">Natural Interaction, Professional Rigor</h3>
                <p className="text-sm text-muted-foreground">Ask questions conversationally while <a href="https://prolibria.com" target="_blank" rel="noopener noreferrer" className="underline">ProLibria</a> maintains disciplined research structure and evidentiary control.</p>
              </CardContent>
            </Card>
            <Card className="bg-white dark:bg-slate-900">
              <CardContent className="pt-6">
                <Building2 className="h-10 w-10 text-primary mb-4" />
                <h3 className="font-semibold text-lg mb-2" data-testid="text-research-professional">Built for Professional Environments</h3>
                <p className="text-sm text-muted-foreground">Designed for law firms, consultants, and technical teams that require accuracy, traceability, and accountability.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* ProLibria Screenshot */}
      <section className="py-20 lg:py-24 bg-slate-100 dark:bg-slate-800">
        <div className="container mx-auto px-6">
          <div className="max-w-5xl mx-auto">
            <a 
              href="https://prolibria.com" 
              target="_blank" 
              rel="noopener noreferrer"
              data-testid="link-prolibria-screenshot"
            >
              <img 
                src={prolibriaScreenshot} 
                alt="ProLibria AI Research Platform Interface" 
                className="rounded-xl shadow-2xl border border-slate-200 dark:border-slate-700 w-full"
                data-testid="img-prolibria-screenshot"
              />
            </a>
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="py-20 lg:py-24 bg-gradient-to-b from-slate-50 to-white dark:from-slate-900 dark:to-slate-800">
        <div className="container mx-auto px-6">
          <NewsletterSegmented />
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
                        <FormLabel>I'm interested in:</FormLabel>
                        <div className="space-y-2 mt-2">
                          {[
                            { id: "prolibria", label: <><a href="https://prolibria.com" target="_blank" rel="noopener noreferrer" className="underline">ProLibria</a> - Agentic AI Research</> },
                            { id: "promentra", label: <><a href="https://promentra.ai" target="_blank" rel="noopener noreferrer" className="underline">ProMentra</a> - AI-Powered Workforce Training</> },
                            { id: "prosummary", label: "ProSummary - AI Article Summarizer (Android)" },
                            { id: "investor", label: "Becoming an Investor" },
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
                        <FormLabel>Tell us more about what you are interested in</FormLabel>
                        <div className="flex gap-2 mb-2">
                          <Button
                            type="button"
                            variant={isListening ? "destructive" : "outline"}
                            size="sm"
                            onClick={toggleSpeechRecognition}
                            data-testid="button-speech-to-text"
                          >
                            {isListening ? <MicOff className="h-4 w-4 mr-1" /> : <Mic className="h-4 w-4 mr-1" />}
                            {isListening ? "Stop" : "Speak"}
                          </Button>
                          <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={improveWithAI}
                            disabled={isImproving}
                            data-testid="button-improve-with-ai"
                          >
                            {isImproving ? <Loader2 className="h-4 w-4 mr-1 animate-spin" /> : <Sparkles className="h-4 w-4 mr-1" />}
                            Improve With AI
                          </Button>
                        </div>
                        <FormControl>
                          <Textarea 
                            placeholder="Tell us more about what you are interested in..." 
                            className="min-h-[120px]"
                            {...field} 
                            data-testid="input-message" 
                          />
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
            <a href="#signup" data-testid="link-footer-contact">Contact</a>
            <a href="https://promentra.ai" target="_blank" rel="noopener noreferrer" data-testid="link-footer-promentra">ProMentra.ai</a>
            <a href="https://prolibria.com" target="_blank" rel="noopener noreferrer" data-testid="link-footer-prolibria">ProLibria.com</a>
            <a href="https://play.google.com/store/search?q=prosummary+workforce+mentor&c=apps" target="_blank" rel="noopener noreferrer" data-testid="link-footer-prosummary">ProSummary</a>
          </div>
          <p>© 2026 Workforce Mentor Inc. All rights reserved.</p>
          <p className="text-xs mt-2 text-muted-foreground/70">Agentic AI-Powered Platforms That Empower People</p>
          <p className="text-xs mt-2"><a href="/privacy" className="text-muted-foreground/70 hover:text-foreground transition-colors" data-testid="link-footer-privacy">Privacy Policy</a></p>
        </div>
      </footer>
    </div>
  );
}
