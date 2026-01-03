import { cn } from "@/lib/utils";
import { ReactNode } from "react";
import { motion } from "framer-motion";

interface SectionProps {
  id?: string;
  className?: string;
  children: ReactNode;
  background?: "white" | "gray" | "dark";
}

export function Section({ id, className, children, background = "white" }: SectionProps) {
  const bgStyles = {
    white: "bg-background",
    gray: "bg-muted/30",
    dark: "bg-primary text-primary-foreground",
  };

  return (
    <section 
      id={id}
      className={cn(
        "py-20 md:py-32 px-4 sm:px-6 lg:px-8 overflow-hidden", 
        bgStyles[background], 
        className
      )}
    >
      <div className="max-w-7xl mx-auto">
        {children}
      </div>
    </section>
  );
}

export function SectionHeader({ title, subtitle, centered = true }: { title: string; subtitle?: string; centered?: boolean }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className={cn("mb-16", centered && "text-center max-w-3xl mx-auto")}
    >
      <h2 className="text-3xl md:text-5xl font-bold mb-6 tracking-tight">{title}</h2>
      {subtitle && (
        <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
