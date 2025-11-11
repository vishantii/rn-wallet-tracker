import { styles } from "@/assets/styles/create.styles";
import { COLORS } from "@/constants/colors";
import useTransactions from "@/hooks/useTransactions";
import { useUser } from "@clerk/clerk-expo";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

const CATEGORIES = [
  { id: "food", name: "Food & Drinks", icon: "fast-food" },
  { id: "shopping", name: "Shopping", icon: "cart" },
  { id: "transportation", name: "Transportation", icon: "car" },
  { id: "entertainment", name: "Entertainment", icon: "film" },
  { id: "bills", name: "Bills", icon: "receipt" },
  { id: "income", name: "Income", icon: "cash" },
  { id: "other", name: "Other", icon: "ellipsis-horizontal" },
];

const CreateScreen = () => {
  const router = useRouter();
  const { user } = useUser();

  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [isExpense, setIsExpense] = useState(true);
  const { createTransaction, isCreating } = useTransactions(user?.id || "");

  const handleCreate = () => {
    // Validation
    if (!title.trim()) {
      return Alert.alert("Error", "Please enter a transaction title");
    }
    if (!amount || isNaN(parseFloat(amount)) || parseFloat(amount) <= 0) {
      return Alert.alert("Error", "Please enter a valid amount");
    }
    if (!selectedCategory) {
      return Alert.alert("Error", "Please select a category");
    }

    // Calculate final amount (negative for expense, positive for income)
    const finalAmount = isExpense
      ? -Math.abs(parseFloat(amount))
      : Math.abs(parseFloat(amount));

    // Call mutation
    createTransaction(
      {
        title,
        amount: finalAmount,
        category: selectedCategory,
        user_id: user?.id || "",
      },
      {
        onSuccess: () => {
          router.back();
        },
        onError: (error) => {
          console.error("Create transaction error:", error);
          Alert.alert(
            "Error",
            "Failed to create transaction. Please try again."
          );
        },
      }
    );
  };

  const _renderHeader = () => {
    return (
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <Ionicons name="arrow-back" size={24} color={COLORS.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>New Transaction</Text>
        <TouchableOpacity
          style={[
            styles.saveButtonContainer,
            isCreating && styles.saveButtonDisabled,
          ]}
          onPress={handleCreate}
          disabled={isCreating}
        >
          <Text style={styles.saveButton}>
            {isCreating ? "Saving..." : "Save"}
          </Text>
          {!isCreating && (
            <Ionicons name="checkmark" size={18} color={COLORS.primary} />
          )}
        </TouchableOpacity>
      </View>
    );
  };

  const _renderSelector = () => {
    return (
      <View style={styles.typeSelector}>
        {/* EXPENSE SELECTOR */}
        <TouchableOpacity
          style={[styles.typeButton, isExpense && styles.typeButtonActive]}
          onPress={() => setIsExpense(true)}
        >
          <Ionicons
            name="arrow-down-circle"
            size={22}
            color={isExpense ? COLORS.white : COLORS.expense}
            style={styles.typeIcon}
          />
          <Text
            style={[
              styles.typeButtonText,
              isExpense && styles.typeButtonTextActive,
            ]}
          >
            Expense
          </Text>
        </TouchableOpacity>

        {/* INCOME SELECTOR */}
        <TouchableOpacity
          style={[styles.typeButton, !isExpense && styles.typeButtonActive]}
          onPress={() => setIsExpense(false)}
        >
          <Ionicons
            name="arrow-up-circle"
            size={22}
            color={!isExpense ? COLORS.white : COLORS.income}
            style={styles.typeIcon}
          />
          <Text
            style={[
              styles.typeButtonText,
              !isExpense && styles.typeButtonTextActive,
            ]}
          >
            Income
          </Text>
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      {/* HEADER */}
      {_renderHeader()}
      <View style={styles.card}>
        {_renderSelector()}
        {/* AMOUNT CONTAINER */}
        <View style={styles.amountContainer}>
          <Text style={styles.currencySymbol}>$</Text>
          <TextInput
            style={styles.amountInput}
            placeholder="0.00"
            placeholderTextColor={COLORS.textLight}
            value={amount}
            onChangeText={setAmount}
            keyboardType="numeric"
          />
        </View>

        {/* INPUT CONTAINER */}
        <View style={styles.inputContainer}>
          <Ionicons
            name="create-outline"
            size={22}
            color={COLORS.textLight}
            style={styles.inputIcon}
          />
          <TextInput
            style={styles.input}
            placeholder="Transaction Title"
            placeholderTextColor={COLORS.textLight}
            value={title}
            onChangeText={setTitle}
          />
        </View>

        {/* TITLE */}
        <Text style={styles.sectionTitle}>
          <Ionicons name="pricetag-outline" size={16} color={COLORS.text} />{" "}
          Category
        </Text>

        <View style={styles.categoryGrid}>
          {CATEGORIES.map((category) => (
            <TouchableOpacity
              key={category.id}
              style={[
                styles.categoryButton,
                selectedCategory === category.name &&
                  styles.categoryButtonActive,
              ]}
              onPress={() => setSelectedCategory(category.name)}
            >
              <Ionicons
                name={category.icon as any}
                size={20}
                color={
                  selectedCategory === category.name
                    ? COLORS.white
                    : COLORS.text
                }
                style={styles.categoryIcon}
              />
              <Text
                style={[
                  styles.categoryButtonText,
                  selectedCategory === category.name &&
                    styles.categoryButtonTextActive,
                ]}
              >
                {category.name}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {isCreating && (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={COLORS.primary} />
        </View>
      )}
    </View>
  );
};

export default CreateScreen;
