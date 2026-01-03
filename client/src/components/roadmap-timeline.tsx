import { motion } from "framer-motion";
import { CheckCircle2, Circle } from "lucide-react";

interface Milestone {
  year: string;
  title: string;
  items: string[];
  status: "completed" | "current" | "upcoming";
}

const roadmap: Milestone[] = [
  {
    year: "2026",
    title: "Alpha & Beta Release",
    items: ["5 Pilot Clients", "10 Small Business Customers", "Series A Investment Target"],
    status: "current",
  },
  {
    year: "2027",
    title: "First Customer Ship",
    items: ["5 Major Accounts", "1,000 Small Business Customers", "Series B Investment Target"],
    status: "upcoming",
  },
  {
    year: "2028",
    title: "US Expansion",
    items: ["25 Major Accounts", "10,000 Small Business Customers", "Projected Breakeven"],
    status: "upcoming",
  },
  {
    year: "2029",
    title: "National & International",
    items: ["125 Major Accounts", "100,000 Small Business Customers", "Global Scale"],
    status: "upcoming",
  },
];

export function RoadmapTimeline() {
  return (
    <div className="relative">
      {/* Vertical Line */}
      <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-border -translate-x-1/2 hidden md:block" />
      
      <div className="space-y-12">
        {roadmap.map((milestone, index) => (
          <motion.div 
            key={milestone.year}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className={`relative flex flex-col md:flex-row gap-8 md:gap-0 ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
          >
            {/* Timeline Dot */}
            <div className="absolute left-4 md:left-1/2 top-0 w-8 h-8 -translate-x-1/2 rounded-full bg-background border-4 border-primary z-10 hidden md:flex items-center justify-center">
              <div className="w-2.5 h-2.5 bg-primary rounded-full" />
            </div>

            {/* Content Card */}
            <div className="flex-1 md:w-1/2 px-4 md:px-12">
              <div className="bg-card p-6 rounded-xl border border-border shadow-sm hover:shadow-md transition-all duration-300">
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-2xl font-bold text-primary">{milestone.year}</span>
                  <div className="h-px flex-1 bg-border" />
                  {milestone.status === "completed" && <CheckCircle2 className="w-5 h-5 text-green-500" />}
                  {milestone.status === "current" && <div className="px-2 py-0.5 rounded-full bg-primary/10 text-primary text-xs font-semibold">Active</div>}
                </div>
                
                <h3 className="text-xl font-bold mb-3">{milestone.title}</h3>
                
                <ul className="space-y-2">
                  {milestone.items.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-muted-foreground text-sm">
                      <Circle className="w-1.5 h-1.5 mt-2 fill-primary stroke-none shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            
            {/* Empty space for alternate side */}
            <div className="flex-1 hidden md:block" />
          </motion.div>
        ))}
      </div>
    </div>
  );
}
