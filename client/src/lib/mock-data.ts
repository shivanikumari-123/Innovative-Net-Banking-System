import { addDays, format, subDays } from "date-fns";

export interface User {
  id: string;
  name: string;
  email: string;
  mobile: string;
  address: string;
  avatar: string;
  password?: string; // Mock password for demo
}

export interface Account {
  id: string;
  userId: string;
  accountNumber: string;
  type: "Savings" | "Current" | "FD" | "Investment";
  balance: number;
  currency: string;
  change: number; // Percentage change
}

export interface Transaction {
  id: string;
  userId: string;
  type: "credit" | "debit";
  amount: number;
  date: string;
  description: string;
  status: "completed" | "pending" | "failed";
  recipient?: string;
  sender?: string;
  category: "shopping" | "food" | "transport" | "income" | "transfer" | "utilities";
}

export interface Card {
  id: string;
  userId: string;
  type: "Debit" | "Credit";
  number: string;
  expiry: string;
  holder: string;
  brand: "Visa" | "Mastercard" | "RuPay";
  status: "Active" | "Blocked" | "Frozen";
  limit?: number;
  spent?: number;
}

export interface Investment {
  id: string;
  userId: string;
  name: string;
  type: "Mutual Fund" | "Stock" | "Gold" | "FD";
  amount: number;
  returns: number; // Percentage
  status: "Active" | "Matured";
}

export const users: User[] = [
  {
    id: "u1",
    name: "Aditya Sharma",
    email: "aditya.sharma@finova.com",
    mobile: "+91 98765 43210",
    address: "42, Park Street, Indiranagar, Bangalore, KA 560038",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
    password: "password123"
  },
  {
    id: "u2",
    name: "Priya Patel",
    email: "priya.patel@gmail.com",
    mobile: "+91 87654 32109",
    address: "15, Sea View Apartments, Worli, Mumbai, MH 400018",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
    password: "password123"
  },
  {
    id: "u3",
    name: "Rahul Verma",
    email: "rahul.verma@outlook.com",
    mobile: "+91 76543 21098",
    address: "B-12, Green Park, New Delhi, DL 110016",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
    password: "password123"
  }
];

export const currentUser = users[0]; // Default for backward compatibility

export const initialAccounts: Account[] = [
  {
    id: "acc_1",
    userId: "u1",
    accountNumber: "9876 5432 1098",
    type: "Savings",
    balance: 145000.00,
    currency: "INR",
    change: 12.5,
  },
  {
    id: "acc_2",
    userId: "u1",
    accountNumber: "1234 5678 9012",
    type: "Current",
    balance: 25000.00,
    currency: "INR",
    change: -2.1,
  },
  {
    id: "acc_3",
    userId: "u1",
    accountNumber: "FD-88997766",
    type: "FD",
    balance: 500000.00,
    currency: "INR",
    change: 6.5,
  },
  {
    id: "acc_4",
    userId: "u2",
    accountNumber: "5566 7788 9900",
    type: "Savings",
    balance: 85000.00,
    currency: "INR",
    change: 5.4,
  },
  {
    id: "acc_5",
    userId: "u3",
    accountNumber: "1122 3344 5566",
    type: "Current",
    balance: 210000.00,
    currency: "INR",
    change: 8.2,
  }
];

export const initialTransactions: Transaction[] = [
  {
    id: "tx_1",
    userId: "u1",
    type: "debit",
    amount: 850.00,
    date: new Date().toISOString(),
    description: "Zomato Food Delivery",
    status: "completed",
    category: "food",
  },
  {
    id: "tx_2",
    userId: "u1",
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
    userId: "u1",
    type: "debit",
    amount: 450.00,
    date: subDays(new Date(), 2).toISOString(),
    description: "Uber Ride",
    status: "completed",
    category: "transport",
  },
  {
    id: "tx_4",
    userId: "u2",
    type: "debit",
    amount: 2500.00,
    date: subDays(new Date(), 1).toISOString(),
    description: "Myntra Shopping",
    status: "completed",
    category: "shopping",
  },
  {
    id: "tx_5",
    userId: "u3",
    type: "credit",
    amount: 15000.00,
    date: subDays(new Date(), 3).toISOString(),
    description: "Freelance Payment",
    status: "completed",
    category: "income",
  }
];

export const mockCards: Card[] = [
  {
    id: "c1",
    userId: "u1",
    type: "Debit",
    number: "4532 1122 3344 5566",
    expiry: "12/28",
    holder: "ADITYA SHARMA",
    brand: "Visa",
    status: "Active",
  },
  {
    id: "c2",
    userId: "u1",
    type: "Credit",
    number: "5412 8899 7766 5544",
    expiry: "09/27",
    holder: "ADITYA SHARMA",
    brand: "Mastercard",
    status: "Active",
    limit: 150000,
    spent: 45000,
  },
  {
    id: "c3",
    userId: "u1",
    type: "Credit",
    number: "6075 1122 4433 2211",
    expiry: "05/30",
    holder: "ADITYA SHARMA",
    brand: "RuPay",
    status: "Blocked",
    limit: 50000,
    spent: 0,
  },
  {
    id: "c4",
    userId: "u2",
    type: "Debit",
    number: "4111 2222 3333 4444",
    expiry: "08/29",
    holder: "PRIYA PATEL",
    brand: "Visa",
    status: "Active",
  }
];

export const mockInvestments: Investment[] = [
  {
    id: "inv_1",
    userId: "u1",
    name: "HDFC Top 100 Fund",
    type: "Mutual Fund",
    amount: 150000,
    returns: 14.5,
    status: "Active",
  },
  {
    id: "inv_2",
    userId: "u1",
    name: "Reliance Industries",
    type: "Stock",
    amount: 75000,
    returns: 8.2,
    status: "Active",
  },
  {
    id: "inv_3",
    userId: "u1",
    name: "Sovereign Gold Bond",
    type: "Gold",
    amount: 50000,
    returns: 12.1,
    status: "Active",
  },
  {
    id: "inv_4",
    userId: "u2",
    name: "Axis Bluechip Fund",
    type: "Mutual Fund",
    amount: 25000,
    returns: 11.2,
    status: "Active",
  }
];
