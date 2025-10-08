import { apiRequest } from "./apiRequest";

export interface Transaction {
  id: number;
  title: string;
  amount: number;
  category: string;
  user_id: string;
  created_at: string;
}

export interface TransactionSummary {
  balance: number;
  income: number;
  expense: number;
}

export interface CreateTransactionData {
  title: string;
  amount: number;
  category: string;
  user_id: string;
}

export const TransactionService = {
  getByUserId: (userId: string) =>
    apiRequest<Transaction[]>("get", `/transactions/${userId}`),

  getSummary: (userId: string) =>
    apiRequest<TransactionSummary>("get", `/transactions/summary/${userId}`),

  create: (data: CreateTransactionData) =>
    apiRequest<Transaction>("post", "/transactions", data),

  delete: (id: string) => apiRequest<void>("delete", `/transactions/${id}`),
};
