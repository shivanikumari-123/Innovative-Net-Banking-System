import React, { createContext, useContext, useState, ReactNode } from "react";
import { Account, Transaction, User, initialAccounts, initialTransactions, users } from "./mock-data";
import { toast } from "@/hooks/use-toast";
import { useLocation } from "wouter";

interface BankContextType {
  user: User | null;
  accounts: Account[];
  transactions: Transaction[];
  login: (email: string) => void;
  logout: () => void;
  formatAmount: (amount: number) => string;
  transferMoney: (fromAccountId: string, toAccountNumber: string, amount: number, description: string) => void;
}

const BankContext = createContext<BankContextType | undefined>(undefined);

export function BankProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(users[0]); // Default logged in for dev
  const [accounts, setAccounts] = useState<Account[]>(initialAccounts);
  const [transactions, setTransactions] = useState<Transaction[]>(initialTransactions);
  const [, setLocation] = useLocation();

  // Filter data for current user
  const userAccounts = accounts.filter(acc => acc.userId === user?.id);
  const userTransactions = transactions.filter(tx => tx.userId === user?.id);

  const login = (email: string) => {
    const foundUser = users.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (foundUser) {
      setUser(foundUser);
      toast({
        title: "Welcome back!",
        description: `Logged in as ${foundUser.name}`,
      });
      setLocation("/dashboard");
    } else {
      toast({
        title: "Login Failed",
        description: "Invalid credentials. Please try again.",
        variant: "destructive",
      });
    }
  };

  const logout = () => {
    setUser(null);
    setLocation("/login");
    toast({
      title: "Logged out",
      description: "You have been securely logged out.",
    });
  };

  const formatAmount = (amount: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const transferMoney = (fromAccountId: string, toAccountNumber: string, amount: number, description: string) => {
    // Simulate API delay
    setTimeout(() => {
      setAccounts((prev) =>
        prev.map((acc) => {
          if (acc.id === fromAccountId) {
            if (acc.balance < amount) {
              throw new Error("Insufficient funds");
            }
            return { ...acc, balance: acc.balance - amount };
          }
          return acc;
        })
      );

      const newTransaction: Transaction = {
        id: `tx_${Date.now()}`,
        userId: user?.id || "u1",
        type: "debit",
        amount: amount,
        date: new Date().toISOString(),
        description: description || `Transfer to ${toAccountNumber}`,
        status: "completed",
        category: "transfer",
        recipient: toAccountNumber,
      };

      setTransactions((prev) => [newTransaction, ...prev]);

      toast({
        title: "Transfer Successful",
        description: `Successfully transferred ${formatAmount(amount)} to ${toAccountNumber}`,
      });
    }, 1000);
  };

  return (
    <BankContext.Provider value={{ 
      user, 
      accounts: userAccounts, 
      transactions: userTransactions, 
      login, 
      logout,
      formatAmount, 
      transferMoney 
    }}>
      {children}
    </BankContext.Provider>
  );
}

export function useBank() {
  const context = useContext(BankContext);
  if (context === undefined) {
    throw new Error("useBank must be used within a BankProvider");
  }
  return context;
}
