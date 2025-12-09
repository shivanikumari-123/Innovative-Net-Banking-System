import { useBank } from "@/lib/bank-context";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { ArrowRight, Wallet, ShieldCheck } from "lucide-react";
import { useState } from "react";

const transferSchema = z.object({
  fromAccount: z.string(),
  toAccount: z.string().min(10, "Account number must be at least 10 digits"),
  amount: z.string().refine((val) => !isNaN(Number(val)) && Number(val) > 0, "Amount must be greater than 0"),
  description: z.string().optional(),
});

export default function Transfer() {
  const { accounts, transferMoney, formatAmount } = useBank();
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<z.infer<typeof transferSchema>>({
    resolver: zodResolver(transferSchema),
    defaultValues: {
      fromAccount: accounts[0]?.id,
      toAccount: "",
      amount: "",
      description: "",
    },
  });

  function onSubmit(values: z.infer<typeof transferSchema>) {
    setIsLoading(true);
    try {
      transferMoney(
        values.fromAccount,
        values.toAccount,
        Number(values.amount),
        values.description || ""
      );
      form.reset({
        fromAccount: values.fromAccount,
        toAccount: "",
        amount: "",
        description: "",
      });
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Transfer Funds</h1>
        <p className="text-muted-foreground">Send money securely to other FINOVA Bank accounts.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {/* Transfer Form */}
        <div className="md:col-span-2">
            <Card className="border-t-4 border-t-primary">
            <CardHeader>
                <CardTitle>Transfer Details</CardTitle>
                <CardDescription>Enter the recipient details and amount (INR).</CardDescription>
            </CardHeader>
            <CardContent>
                <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <FormField
                    control={form.control}
                    name="fromAccount"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>From Account</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                            <SelectTrigger>
                                <SelectValue placeholder="Select account" />
                            </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                            {accounts.map((acc) => (
                                <SelectItem key={acc.id} value={acc.id}>
                                <div className="flex items-center justify-between w-full gap-2">
                                    <span className="font-medium">{acc.type}</span>
                                    <span className="text-muted-foreground font-mono">({acc.accountNumber.slice(-4)})</span>
                                    <span className="ml-auto font-bold text-primary">{formatAmount(acc.balance)}</span>
                                </div>
                                </SelectItem>
                            ))}
                            </SelectContent>
                        </Select>
                        <FormMessage />
                        </FormItem>
                    )}
                    />

                    <div className="grid md:grid-cols-2 gap-4">
                        <FormField
                        control={form.control}
                        name="toAccount"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>Recipient Account Number</FormLabel>
                            <FormControl>
                                <Input placeholder="0000 0000 0000" {...field} />
                            </FormControl>
                            <FormMessage />
                            </FormItem>
                        )}
                        />
                         <FormField
                        control={form.control}
                        name="amount"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>Amount (₹)</FormLabel>
                            <FormControl>
                                <Input type="number" placeholder="0.00" {...field} />
                            </FormControl>
                            <FormMessage />
                            </FormItem>
                        )}
                        />
                    </div>

                    <FormField
                    control={form.control}
                    name="description"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Note (Optional)</FormLabel>
                        <FormControl>
                            <Input placeholder="What's this for?" {...field} />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                    />

                    <Button type="submit" className="w-full bg-primary text-primary-foreground hover:bg-primary/90" size="lg" disabled={isLoading}>
                    {isLoading ? "Processing..." : "Send Money"} <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                </form>
                </Form>
            </CardContent>
            </Card>
        </div>

        <div className="md:col-span-1 space-y-4">
            <Card className="bg-primary text-primary-foreground border-none shadow-lg">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-accent"><ShieldCheck className="h-5 w-5"/> Secure Transfer</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-primary-foreground/80 text-sm">
                        Your transfers are protected by 256-bit encryption. Transfers to other FINOVA accounts are instant.
                    </p>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle className="text-sm">Daily Limit</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                            <span>Used</span>
                            <span className="font-bold text-primary">₹25,000</span>
                        </div>
                        <div className="h-2 bg-muted rounded-full overflow-hidden">
                            <div className="h-full bg-accent w-[24%]" />
                        </div>
                        <div className="flex justify-between text-xs text-muted-foreground">
                            <span>Limit: ₹1,00,000</span>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
}
