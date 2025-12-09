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
  type: "Savings" | "Current" | "Investment";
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
  name: "Alex Morgan",
  email: "alex.morgan@safenet.com",
  avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
};

export const accounts: Account[] = [
  {
    id: "acc_1",
    accountNumber: "**** **** **** 4589",
    type: "Savings",
    balance: 24500.50,
    currency: "USD",
    change: 12.5,
  },
  {
    id: "acc_2",
    accountNumber: "**** **** **** 9012",
    type: "Current",
    balance: 1250.00,
    currency: "USD",
    change: -2.1,
  },
  {
    id: "acc_3",
    accountNumber: "**** **** **** 3341",
    type: "Investment",
    balance: 85000.00,
    currency: "USD",
    change: 5.4,
  }
];

export const transactions: Transaction[] = [
  {
    id: "tx_1",
    type: "debit",
    amount: 120.50,
    date: new Date().toISOString(),
    description: "Amazon Marketplace",
    status: "completed",
    category: "shopping",
  },
  {
    id: "tx_2",
    type: "credit",
    amount: 4500.00,
    date: subDays(new Date(), 1).toISOString(),
    description: "Salary Deposit",
    status: "completed",
    sender: "Tech Corp Inc.",
    category: "income",
  },
  {
    id: "tx_3",
    type: "debit",
    amount: 45.00,
    date: subDays(new Date(), 2).toISOString(),
    description: "Uber Ride",
    status: "completed",
    category: "transport",
  },
  {
    id: "tx_4",
    type: "debit",
    amount: 89.99,
    date: subDays(new Date(), 3).toISOString(),
    description: "Netflix Subscription",
    status: "pending",
    category: "utilities",
  },
  {
    id: "tx_5",
    type: "debit",
    amount: 250.00,
    date: subDays(new Date(), 4).toISOString(),
    description: "Whole Foods Market",
    status: "completed",
    category: "food",
  },
  {
    id: "tx_6",
    type: "debit",
    amount: 1200.00,
    date: subDays(new Date(), 5).toISOString(),
    description: "Transfer to Savings",
    status: "completed",
    recipient: "Alex Morgan Savings",
    category: "transfer",
  },
];
