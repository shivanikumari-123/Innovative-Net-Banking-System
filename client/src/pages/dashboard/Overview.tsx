import { useBank } from "@/lib/bank-context";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowUpRight, ArrowDownLeft, Wallet, TrendingUp, Plus } from "lucide-react";
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

// Mock chart data - static for now, could be dynamic later
const chartData = [
  { name: "Mon", total: 12000 },
  { name: "Tue", total: 21000 },
  { name: "Wed", total: 18000 },
  { name: "Thu", total: 24000 },
  { name: "Fri", total: 19000 },
  { name: "Sat", total: 32000 },
  { name: "Sun", total: 28000 },
];

export default function Overview() {
  const { accounts, transactions, formatAmount } = useBank();
  const totalBalance = accounts.reduce((sum, acc) => sum + acc.balance, 0);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground">Welcome back, Aditya. Here's your financial overview.</p>
        </div>
        <div className="flex gap-2">
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
              <Plus className="mr-2 h-4 w-4" /> Deposit
            </Button>
            <Button variant="outline" className="border-primary/20 text-primary hover:bg-primary/5">
              <ArrowUpRight className="mr-2 h-4 w-4" /> Transfer
            </Button>
        </div>
      </div>

      {/* Account Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {accounts.map((account) => (
          <Card key={account.id} className="glass-card hover:shadow-xl transition-all duration-300 border-l-4 border-l-accent">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {account.type}
              </CardTitle>
              {account.type === "Savings" ? (
                <Wallet className="h-4 w-4 text-primary" />
              ) : account.type === "FD" || account.type === "Investment" ? (
                <TrendingUp className="h-4 w-4 text-emerald-600" />
              ) : (
                <ArrowUpRight className="h-4 w-4 text-blue-600" />
              )}
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold font-serif text-primary">
                {formatAmount(account.balance)}
              </div>
              <p className="text-xs text-muted-foreground mt-1 font-mono">
                {account.accountNumber}
              </p>
              <div className="mt-4 flex items-center text-xs">
                <span className={account.change > 0 ? "text-emerald-600" : "text-red-500"}>
                  {account.change > 0 ? "+" : ""}{account.change}%
                </span>
                <span className="text-muted-foreground ml-1">from last month</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        {/* Chart */}
        <Card className="col-span-4 shadow-sm border-none bg-card/50">
          <CardHeader>
            <CardTitle>Cash Flow</CardTitle>
            <CardDescription>Income and expenses over the last 7 days</CardDescription>
          </CardHeader>
          <CardContent className="pl-2">
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData}>
                  <defs>
                    <linearGradient id="colorTotal" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(var(--accent))" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="hsl(var(--accent))" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis
                    dataKey="name"
                    stroke="#888888"
                    fontSize={12}
                    tickLine={false}
                    axisLine={false}
                  />
                  <YAxis
                    stroke="#888888"
                    fontSize={12}
                    tickLine={false}
                    axisLine={false}
                    tickFormatter={(value) => `₹${value/1000}k`}
                  />
                  <Tooltip
                    contentStyle={{ backgroundColor: "hsl(var(--card))", borderColor: "hsl(var(--border))", borderRadius: "8px" }}
                    itemStyle={{ color: "hsl(var(--foreground))" }}
                    formatter={(value: number) => [`₹${value}`, "Total"]}
                  />
                  <Area
                    type="monotone"
                    dataKey="total"
                    stroke="hsl(var(--accent))"
                    fillOpacity={1}
                    fill="url(#colorTotal)"
                    strokeWidth={2}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Recent Transactions */}
        <Card className="col-span-3 shadow-sm border-none bg-card/50">
          <CardHeader>
            <CardTitle>Recent Transactions</CardTitle>
            <CardDescription>Latest account activities</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {transactions.slice(0, 5).map((tx) => (
                <div key={tx.id} className="flex items-center justify-between group">
                  <div className="flex items-center gap-4">
                    <div className={`h-10 w-10 rounded-full flex items-center justify-center ${
                      tx.type === 'credit' ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'
                    }`}>
                      {tx.type === 'credit' ? <ArrowDownLeft className="h-5 w-5" /> : <ArrowUpRight className="h-5 w-5" />}
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm font-medium leading-none group-hover:text-primary transition-colors">{tx.description}</p>
                      <p className="text-xs text-muted-foreground">{new Date(tx.date).toLocaleDateString()}</p>
                    </div>
                  </div>
                  <div className={`font-mono font-medium ${
                    tx.type === 'credit' ? 'text-emerald-700' : 'text-foreground'
                  }`}>
                    {tx.type === 'credit' ? '+' : '-'}{formatAmount(tx.amount)}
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
