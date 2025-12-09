import { addDays, format, subDays } from "date-fns";

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
}

export interface Account {
  id: string;
  accountNumber: string;
  type: "Savings" | "Current" | "FD" | "Investment";
  balance: number;
  currency: string;
  change: number; // Percentage change
}

export interface Transaction {
  id: string;
  type: "credit" | "debit";
  amount: number;
  date: string;
  description: string;
  status: "completed" | "pending" | "failed";
  recipient?: string;
  sender?: string;
  category: "shopping" | "food" | "transport" | "income" | "transfer" | "utilities";
}

export const currentUser: User = {
  id: "u1",
  name: "Aditya Sharma",
  email: "aditya.sharma@finova.com",
  avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
};

export const initialAccounts: Account[] = [
  {
    id: "acc_1",
    accountNumber: "9876 5432 1098",
    type: "Savings",
    balance: 145000.00,
    currency: "INR",
    change: 12.5,
  },
  {
    id: "acc_2",
    accountNumber: "1234 5678 9012",
    type: "Current",
    balance: 25000.00,
    currency: "INR",
    change: -2.1,
  },
  {
    id: "acc_3",
    accountNumber: "FD-88997766",
    type: "FD",
    balance: 500000.00,
    currency: "INR",
    change: 6.5,
  }
];

export const initialTransactions: Transaction[] = [
  {
    id: "tx_1",
    type: "debit",
    amount: 850.00,
    date: new Date().toISOString(),
    description: "Zomato Food Delivery",
    status: "completed",
    category: "food",
  },
  {
    id: "tx_2",
    type: "credit",
    amount: 85000.00,
    date: subDays(new Date(), 1).toISOString(),
    description: "Salary Deposit - TCS",
    status: "completed",
    sender: "TCS Ltd.",
    category: "income",
  },
  {
    id: "tx_3",
    type: "debit",
    amount: 450.00,
    date: subDays(new Date(), 2).toISOString(),
    description: "Uber Ride",
    status: "completed",
    category: "transport",
  },
  {
    id: "tx_4",
    type: "debit",
    amount: 699.00,
    date: subDays(new Date(), 3).toISOString(),
    description: "Netflix Subscription",
    status: "pending",
    category: "utilities",
  },
  {
    id: "tx_5",
    type: "debit",
    amount: 2500.00,
    date: subDays(new Date(), 4).toISOString(),
    description: "Reliance Smart",
    status: "completed",
    category: "shopping",
  },
  {
    id: "tx_6",
    type: "debit",
    amount: 10000.00,
    date: subDays(new Date(), 5).toISOString(),
    description: "Transfer to Mom",
    status: "completed",
    recipient: "Mrs. Sharma",
    category: "transfer",
  },
];
