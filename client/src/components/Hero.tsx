import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ChevronRight, Download } from "lucide-react";

export function Hero() {
  const scrollToContact = () => {
    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#F8FAFC]">
      {/* Abstract Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-50 to-slate-100 z-0" />
      <div className="absolute top-0 right-0 w-2/3 h-full bg-gradient-to-bl from-[#E0F2F1] to-transparent opacity-50 skew-x-12 translate-x-1/4" />
      
      {/* Decorative tech grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(15,23,42,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(15,23,42,0.03)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,black_70%,transparent_100%)] pointer-events-none" />

      <div className="container relative z-10 px-4 md:px-6 pt-20">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-secondary/10 text-secondary font-semibold text-sm mb-6 tracking-wide uppercase">
              Introducing ProMentra
            </span>
            <h1 className="text-5xl md:text-7xl font-display font-extrabold tracking-tight text-primary leading-[1.1]">
              The Future of <span className="text-secondary">Workforce Training</span>
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl md:text-2xl text-muted-foreground leading-relaxed max-w-2xl mx-auto"
          >
            Combining <span className="text-primary font-semibold">Agentic AI</span> and <span className="text-primary font-semibold">Industry Experts</span> to deliver adaptive, personalized, and scalable mentoring.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
          >
            <Button
              onClick={scrollToContact}
              size="lg"
              className="text-lg px-8 py-6 rounded-full bg-primary hover:bg-primary/90 shadow-xl shadow-primary/20 hover:shadow-2xl hover:shadow-primary/30 transition-all hover:-translate-y-1"
            >
              Request Investor Deck
              <ChevronRight className="ml-2 w-5 h-5" />
            </Button>
            
            <Button
              variant="outline"
              size="lg"
              className="text-lg px-8 py-6 rounded-full border-2 border-primary/10 hover:border-primary/20 bg-white/50 backdrop-blur-sm hover:bg-white text-primary"
            >
              Download One-Pager
              <Download className="ml-2 w-5 h-5" />
            </Button>
          </motion.div>
        </div>
      </div>
      
      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
      >
        <div className="w-6 h-10 border-2 border-primary/20 rounded-full flex justify-center p-1">
          <motion.div 
            animate={{ y: [0, 12, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
            className="w-1.5 h-1.5 bg-secondary rounded-full"
          />
        </div>
      </motion.div>
    </section>
  );
}
