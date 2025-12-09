import { mockInvestments } from "@/lib/mock-data";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from "recharts";
import { TrendingUp, TrendingDown, DollarSign, PieChart as PieIcon, ArrowUpRight } from "lucide-react";

const COLORS = ['#DAA520', '#0F172A', '#10B981', '#64748B'];

export default function Investments() {
  const totalInvestment = mockInvestments.reduce((sum, inv) => sum + inv.amount, 0);
  const totalReturns = mockInvestments.reduce((sum, inv) => sum + (inv.amount * inv.returns / 100), 0);
  const overallReturnRate = (totalReturns / totalInvestment) * 100;

  const pieData = mockInvestments.map(inv => ({
    name: inv.type,
    value: inv.amount
  }));

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Investments</h1>
          <p className="text-muted-foreground">Track your portfolio performance and asset allocation.</p>
        </div>
        <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
          <Plus className="mr-2 h-4 w-4" /> New Investment
        </Button>
      </div>

      {/* Portfolio Summary */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card className="bg-primary text-primary-foreground border-none">
            <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-primary-foreground/80">Total Portfolio Value</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="text-3xl font-bold font-serif">₹{(totalInvestment + totalReturns).toLocaleString()}</div>
                <div className="flex items-center mt-1 text-emerald-400 text-sm">
                    <TrendingUp className="h-4 w-4 mr-1" />
                    +{overallReturnRate.toFixed(2)}% Overall Returns
                </div>
            </CardContent>
        </Card>
        <Card>
            <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">Total Invested</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="text-3xl font-bold font-serif">₹{totalInvestment.toLocaleString()}</div>
                <p className="text-xs text-muted-foreground mt-1">Across {mockInvestments.length} Assets</p>
            </CardContent>
        </Card>
        <Card>
            <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">Current Returns</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="text-3xl font-bold font-serif text-emerald-600">+₹{totalReturns.toLocaleString()}</div>
                <p className="text-xs text-muted-foreground mt-1">Unrealized Gains</p>
            </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {/* Asset Allocation Chart */}
        <Card className="lg:col-span-1">
            <CardHeader>
                <CardTitle>Asset Allocation</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="h-[300px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                            <Pie
                                data={pieData}
                                cx="50%"
                                cy="50%"
                                innerRadius={60}
                                outerRadius={80}
                                fill="#8884d8"
                                paddingAngle={5}
                                dataKey="value"
                            >
                                {pieData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                ))}
                            </Pie>
                            <Tooltip formatter={(value: number) => `₹${value.toLocaleString()}`} />
                            <Legend verticalAlign="bottom" height={36}/>
                        </PieChart>
                    </ResponsiveContainer>
                </div>
            </CardContent>
        </Card>

        {/* Investment List */}
        <Card className="lg:col-span-2">
            <CardHeader>
                <CardTitle>Your Holdings</CardTitle>
                <CardDescription>Detailed view of your current investments.</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="space-y-6">
                    {mockInvestments.map((inv) => (
                        <div key={inv.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                            <div className="flex items-center gap-4">
                                <div className="h-10 w-10 rounded-full bg-accent/10 flex items-center justify-center text-accent">
                                    <PieIcon className="h-5 w-5" />
                                </div>
                                <div>
                                    <p className="font-medium">{inv.name}</p>
                                    <p className="text-sm text-muted-foreground">{inv.type}</p>
                                </div>
                            </div>
                            <div className="text-right">
                                <p className="font-bold font-mono">₹{inv.amount.toLocaleString()}</p>
                                <p className={`text-sm flex items-center justify-end ${inv.returns >= 0 ? 'text-emerald-600' : 'text-red-600'}`}>
                                    {inv.returns >= 0 ? <TrendingUp className="h-3 w-3 mr-1" /> : <TrendingDown className="h-3 w-3 mr-1" />}
                                    {inv.returns}%
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </CardContent>
        </Card>
      </div>
    </div>
  );
}

function Plus(props: any) {
    return (
        <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 12h14" />
      <path d="M12 5v14" />
    </svg>
    )
}
