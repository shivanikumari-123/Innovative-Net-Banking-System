import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "wouter";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import logo from "@assets/generated_images/minimalist_abstract_banking_logo_icon.png";
import { useBank } from "@/lib/bank-context";
import { users } from "@/lib/mock-data";

const loginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export default function Login() {
  const { login } = useBank();
  
  const form = useForm<z.infer<typeof loginSchema>>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  function onSubmit(values: z.infer<typeof loginSchema>) {
    login(values.email);
  }

  const fillCredentials = (email: string) => {
    form.setValue("email", email);
    form.setValue("password", "password123");
  };

  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      {/* Left Side - Hero */}
      <div className="hidden lg:flex flex-col justify-between bg-primary p-10 text-primary-foreground relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary to-blue-900 opacity-90" />
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=1470&auto=format&fit=crop')] bg-cover bg-center mix-blend-overlay opacity-20" />
        
        <div className="relative z-10 flex items-center gap-2">
           <img src={logo} alt="Logo" className="h-8 w-8 brightness-0 invert" />
           <span className="font-mono text-xl font-bold">SafeNet</span>
        </div>

        <div className="relative z-10 max-w-md">
          <h1 className="font-mono text-4xl font-bold mb-4">Secure Banking for the Digital Age</h1>
          <p className="text-primary-foreground/80 text-lg">
            Experience the future of finance with our secure, fast, and intuitive net banking platform.
          </p>
        </div>

        <div className="relative z-10 text-sm text-primary-foreground/60">
          © 2024 SafeNet Banking. All rights reserved.
        </div>
      </div>

      {/* Right Side - Form */}
      <div className="flex items-center justify-center p-6 bg-background">
        <Card className="w-full max-w-md border-0 shadow-none sm:border sm:shadow-lg">
          <CardHeader className="space-y-1">
            <CardTitle className="text-2xl font-bold tracking-tight">Sign in to your account</CardTitle>
            <CardDescription>Enter your email and password to access your dashboard</CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email</FormLabel>
                      <FormControl>
                        <Input placeholder="name@example.com" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="password"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Password</FormLabel>
                      <FormControl>
                        <Input type="password" placeholder="••••••••" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" className="w-full" size="lg">Sign In</Button>
              </form>
            </Form>

            <div className="mt-6">
                <p className="text-xs text-muted-foreground mb-2 text-center uppercase tracking-wider">Demo Credentials (Click to fill)</p>
                <div className="space-y-2">
                    {users.map(user => (
                        <div 
                            key={user.id}
                            onClick={() => fillCredentials(user.email)}
                            className="p-2 border rounded-md text-xs cursor-pointer hover:bg-muted transition-colors flex justify-between items-center"
                        >
                            <span className="font-medium">{user.name}</span>
                            <span className="text-muted-foreground">{user.email}</span>
                        </div>
                    ))}
                </div>
            </div>
          </CardContent>
          <CardFooter className="flex flex-col gap-4 text-center text-sm">
            <Link href="/register" className="text-primary hover:underline">
              Don't have an account? Sign up
            </Link>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
