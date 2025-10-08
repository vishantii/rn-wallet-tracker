import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Alert } from "react-native";
import {
  TransactionService,
  CreateTransactionData,
} from "@/api/transactionService";

const useTransactions = (userId: string) => {
  const queryClient = useQueryClient();

  const {
    data: transactions = [],
    isLoading: isLoadingTransactions,
    refetch: refetchTransactions,
  } = useQuery({
    queryKey: ["transactions", userId],
    queryFn: () => TransactionService.getByUserId(userId),
    enabled: !!userId,
    staleTime: 1000 * 60 * 5, // 5 minutes
  });

  // Query for fetching summary
  const {
    data: summary = { balance: 0, income: 0, expense: 0 },
    isLoading: isLoadingSummary,
    refetch: refetchSummary,
  } = useQuery({
    queryKey: ["summary", userId],
    queryFn: () => TransactionService.getSummary(userId),
    enabled: !!userId,
    staleTime: 1000 * 60 * 5, // 5 minutes
  });

  // Mutation for creating a transaction
  const createTransactionMutation = useMutation({
    mutationFn: (data: CreateTransactionData) =>
      TransactionService.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["transactions", userId] });
      queryClient.invalidateQueries({ queryKey: ["summary", userId] });
      Alert.alert("Success", "Transaction created successfully");
    },
    onError: (error) => {
      console.log("[createTransaction]", error);
      Alert.alert("Error", "Failed to create transaction");
    },
  });

  // Mutation for deleting a transaction
  const deleteTransactionMutation = useMutation({
    mutationFn: (transactionId: string) =>
      TransactionService.delete(transactionId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["transactions", userId] });
      queryClient.invalidateQueries({ queryKey: ["summary", userId] });
      Alert.alert("Success", "Transaction deleted successfully");
    },
    onError: (error) => {
      console.log("[deleteTransaction]", error);
      Alert.alert("Error", "Failed to delete transaction");
    },
  });

  const loading = isLoadingTransactions || isLoadingSummary;

  const loadData = async () => {
    if (!userId) return;
    await Promise.all([refetchTransactions(), refetchSummary()]);
  };

  return {
    summary,
    loading,
    loadData,
    transaction: transactions,
    isDeleting: deleteTransactionMutation.isPending,
    isCreating: createTransactionMutation.isPending,
    deleteTransaction: deleteTransactionMutation.mutate,
    createTransaction: createTransactionMutation.mutate,
  };
};

export default useTransactions;
