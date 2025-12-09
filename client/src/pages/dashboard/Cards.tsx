import { mockCards } from "@/lib/mock-data";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { CreditCard, Plus, ShieldAlert, Lock, Unlock, Eye } from "lucide-react";
import { useState } from "react";

export default function Cards() {
  const [showNumber, setShowNumber] = useState<Record<string, boolean>>({});

  const toggleNumber = (id: string) => {
    setShowNumber(prev => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">My Cards</h1>
          <p className="text-muted-foreground">Manage your debit and credit cards securely.</p>
        </div>
        <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
          <Plus className="mr-2 h-4 w-4" /> Add New Card
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {mockCards.map((card) => (
          <div key={card.id} className="group relative">
            {/* Visual Card Representation */}
            <div className={`
              relative h-56 rounded-2xl p-6 text-white shadow-xl transition-transform duration-300 hover:scale-[1.02]
              ${card.type === 'Credit' 
                ? 'bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 border border-slate-700' 
                : 'bg-gradient-to-br from-primary via-blue-800 to-primary border border-primary/50'
              }
            `}>
              {/* Background Pattern */}
              <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] rounded-2xl"></div>
              
              <div className="relative z-10 flex flex-col justify-between h-full">
                <div className="flex justify-between items-start">
                  <CreditCard className="h-8 w-8 opacity-80" />
                  <span className="font-mono text-lg font-bold tracking-wider opacity-80">{card.brand}</span>
                </div>
                
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-2xl tracking-widest drop-shadow-md">
                      {showNumber[card.id] ? card.number : `**** **** **** ${card.number.slice(-4)}`}
                    </span>
                    <button 
                      onClick={() => toggleNumber(card.id)}
                      className="opacity-60 hover:opacity-100 transition-opacity"
                    >
                      <Eye className="h-4 w-4" />
                    </button>
                  </div>
                  
                  <div className="flex justify-between items-end">
                    <div>
                      <p className="text-xs opacity-60 uppercase tracking-wider">Card Holder</p>
                      <p className="font-medium tracking-wide">{card.holder}</p>
                    </div>
                    <div>
                      <p className="text-xs opacity-60 uppercase tracking-wider">Expires</p>
                      <p className="font-medium tracking-wide">{card.expiry}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Card Details & Actions */}
            <Card className="mt-4 border-t-0 rounded-t-none -mt-2 pt-4 relative z-0">
                <CardContent className="space-y-4">
                    <div className="flex justify-between items-center">
                        <Badge variant={card.status === 'Active' ? 'default' : 'destructive'} 
                             className={card.status === 'Active' ? 'bg-emerald-600' : ''}>
                            {card.status}
                        </Badge>
                        <span className="text-sm text-muted-foreground">{card.type} Card</span>
                    </div>

                    {card.type === 'Credit' && card.limit && (
                        <div className="space-y-2">
                            <div className="flex justify-between text-sm">
                                <span className="text-muted-foreground">Used Limit</span>
                                <span className="font-medium">₹{card.spent?.toLocaleString()} / ₹{card.limit.toLocaleString()}</span>
                            </div>
                            <Progress value={((card.spent || 0) / card.limit) * 100} className="h-2" />
                        </div>
                    )}

                    <div className="flex gap-2">
                        <Button variant="outline" className="w-full text-xs" size="sm">
                            {card.status === 'Active' ? (
                                <><Lock className="mr-2 h-3 w-3" /> Block</>
                            ) : (
                                <><Unlock className="mr-2 h-3 w-3" /> Unblock</>
                            )}
                        </Button>
                        <Button variant="outline" className="w-full text-xs" size="sm">
                            <ShieldAlert className="mr-2 h-3 w-3" /> Report
                        </Button>
                    </div>
                </CardContent>
            </Card>
          </div>
        ))}
      </div>
    </div>
  );
}
