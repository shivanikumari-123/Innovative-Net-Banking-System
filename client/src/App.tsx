import { Switch, Route, Redirect } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { BankProvider } from "@/lib/bank-context";

// Auth Pages
import Login from "@/pages/auth/Login";
import Register from "@/pages/auth/Register";

// Dashboard Pages
import Overview from "@/pages/dashboard/Overview";
import Transactions from "@/pages/dashboard/Transactions";
import Transfer from "@/pages/dashboard/Transfer";
import AdminDashboard from "@/pages/admin/AdminDashboard";

function Router() {
  return (
    <Switch>
      {/* Public Routes */}
      <Route path="/login" component={Login} />
      <Route path="/register" component={Register} />

      {/* Redirect root to login for this demo */}
      <Route path="/">
        <Redirect to="/login" />
      </Route>

      {/* Protected Routes (Mock) */}
      <Route path="/dashboard">
        <DashboardLayout>
            <Overview />
        </DashboardLayout>
      </Route>
      <Route path="/dashboard/transactions">
        <DashboardLayout>
            <Transactions />
        </DashboardLayout>
      </Route>
      <Route path="/dashboard/transfer">
        <DashboardLayout>
            <Transfer />
        </DashboardLayout>
      </Route>

      {/* Admin Route */}
      <Route path="/admin">
        <DashboardLayout>
            <AdminDashboard />
        </DashboardLayout>
      </Route>

      {/* Catch-all for dashboard sub-routes not yet implemented */}
      <Route path="/dashboard/:any*">
         <DashboardLayout>
            <div className="flex items-center justify-center h-[50vh]">
                <div className="text-center">
                    <h2 className="text-2xl font-bold text-muted-foreground">Coming Soon</h2>
                    <p className="text-muted-foreground mt-2">This feature is under development.</p>
                </div>
            </div>
         </DashboardLayout>
      </Route>

      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <BankProvider>
            <Toaster />
            <Router />
        </BankProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
