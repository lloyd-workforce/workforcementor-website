import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { TrendingUp, DollarSign } from "lucide-react";

const data = [
  { year: '2023', training: 389.6, ai: 1.9 },
  { year: '2025', training: 450.2, ai: 4.5 },
  { year: '2027', training: 550.8, ai: 8.2 },
  { year: '2029', training: 650.5, ai: 11.5 },
  { year: '2032', training: 791.9, ai: 14.2 },
];

export function MarketChart() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
      <div className="space-y-6">
        <h3 className="text-3xl font-display font-bold text-primary">Explosive Market Growth</h3>
        <p className="text-lg text-muted-foreground">
          The global training market is a vast opportunity, projected to nearly double by 2032. Simultaneously, AI in workforce management is growing at a massive 22.3% CAGR.
        </p>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Card className="border-l-4 border-l-primary bg-white shadow-lg">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Corporate Training</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-primary flex items-baseline">
                $791.9B
                <span className="text-sm font-normal text-muted-foreground ml-2">by 2032</span>
              </div>
              <div className="flex items-center mt-1 text-green-600 font-medium text-sm">
                <TrendingUp className="w-4 h-4 mr-1" />
                8.2% CAGR
              </div>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-secondary bg-white shadow-lg">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-wider">AI Management</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-primary flex items-baseline">
                $14.2B
                <span className="text-sm font-normal text-muted-foreground ml-2">by 2032</span>
              </div>
              <div className="flex items-center mt-1 text-green-600 font-medium text-sm">
                <TrendingUp className="w-4 h-4 mr-1" />
                22.3% CAGR
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <div className="h-[400px] w-full bg-white rounded-2xl p-6 shadow-xl border border-slate-100">
        <h4 className="text-lg font-semibold mb-6 text-center">Market Size Projection (USD Billions)</h4>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="colorTraining" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#0f172a" stopOpacity={0.8}/>
                <stop offset="95%" stopColor="#0f172a" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <XAxis dataKey="year" />
            <YAxis />
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <Tooltip 
              contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)' }}
            />
            <Area 
              type="monotone" 
              dataKey="training" 
              stroke="#0f172a" 
              fillOpacity={1} 
              fill="url(#colorTraining)" 
              strokeWidth={3}
              name="Corporate Training"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
