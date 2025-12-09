import React, { createContext, useContext, useState, ReactNode } from "react";
import { Account, Transaction, initialAccounts, initialTransactions } from "./mock-data";
import { toast } from "@/hooks/use-toast";

interface BankContextType {
  accounts: Account[];
  transactions: Transaction[];
  formatAmount: (amount: number) => string;
  transferMoney: (fromAccountId: string, toAccountNumber: string, amount: number, description: string) => void;
}

const BankContext = createContext<BankContextType | undefined>(undefined);

export function BankProvider({ children }: { children: ReactNode }) {
  const [accounts, setAccounts] = useState<Account[]>(initialAccounts);
  const [transactions, setTransactions] = useState<Transaction[]>(initialTransactions);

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
    <BankContext.Provider value={{ accounts, transactions, formatAmount, transferMoney }}>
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
