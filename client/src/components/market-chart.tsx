import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, Legend } from "recharts";

const data = [
  {
    name: "2023",
    CorporateTraining: 389.6,
    AIWorkforce: 1.9,
  },
  {
    name: "2026 (Proj)",
    CorporateTraining: 493.5,
    AIWorkforce: 4.8,
  },
  {
    name: "2029 (Proj)",
    CorporateTraining: 625.1,
    AIWorkforce: 8.2,
  },
  {
    name: "2032 (Proj)",
    CorporateTraining: 791.9,
    AIWorkforce: 14.2,
  },
];

export function MarketChart() {
  return (
    <div className="h-[400px] w-full bg-card rounded-2xl p-6 shadow-sm border border-border/50">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={data}
          margin={{
            top: 20,
            right: 30,
            left: 20,
            bottom: 5,
          }}
        >
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
          <XAxis 
            dataKey="name" 
            stroke="hsl(var(--muted-foreground))" 
            fontSize={12} 
            tickLine={false} 
            axisLine={false} 
          />
          <YAxis 
            stroke="hsl(var(--muted-foreground))" 
            fontSize={12} 
            tickLine={false} 
            axisLine={false}
            tickFormatter={(value) => `$${value}B`}
          />
          <Tooltip 
            cursor={{ fill: 'hsl(var(--muted)/0.4)' }}
            contentStyle={{ 
              backgroundColor: 'hsl(var(--popover))', 
              borderColor: 'hsl(var(--border))',
              borderRadius: '8px',
              boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
            }}
          />
          <Legend />
          <Bar dataKey="CorporateTraining" name="Corporate Training Market ($B)" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
          <Bar dataKey="AIWorkforce" name="AI in Workforce ($B)" fill="hsl(var(--secondary))" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
