import { useClerk, useUser } from "@clerk/clerk-expo";
import {
  Alert,
  FlatList,
  Image,
  RefreshControl,
  Text,
  View,
} from "react-native";

import useTransactions from "@/hooks/useTransactions";
import PageLoader from "@/components/PageLoader";
import { styles } from "@/assets/styles/home.styles";
import { COLORS } from "@/constants/colors";
import BalanceCard from "@/components/BalanceCard";
import TransactionItem from "@/components/TransactionItem";
import NoTransactionsFound from "@/components/NoTransactionFound";
import { useState } from "react";
import { useRouter } from "expo-router";
import { Button } from "@/components/Modules";

export default function Page() {
  const { user } = useUser();
  const router = useRouter();
  const { signOut } = useClerk();
  const [refreshing, setRefreshing] = useState(false);
  const { transaction, summary, loading, deleteTransaction, loadData } =
    useTransactions(user?.id || "");

  const handleDelete = (id: string) => {
    Alert.alert(
      "Delete Transaction",
      "Are you sure want to delete this transaction?",
      [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "Delete",
          style: "destructive",
          onPress: () => deleteTransaction(id),
        },
      ]
    );
  };

  const handleSignOut = async () => {
    Alert.alert("Logout", "Are you sure want to logout?", [
      {
        text: "Cancel",
        style: "cancel",
      },
      {
        text: "Logout",
        style: "destructive",
        onPress: () => signOut(),
      },
    ]);
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadData();
    setRefreshing(false);
  };

  const _renderHeader = () => {
    return (
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Image
            source={require("@/assets/images/logo.png")}
            style={styles.headerLogo}
            resizeMode="contain"
          />
          <View style={styles.welcomeContainer}>
            <Text style={styles.welcomeText}>Welcome</Text>
            <Text style={styles.usernameText}>
              {user?.emailAddresses[0].emailAddress.split("@")[0]}
            </Text>
          </View>
        </View>
        <View style={styles.headerRight}>
          <Button
            style={styles.addButton}
            onPress={() => router.push("/create")}
          >
            <Button.Icon name="add" size={24} color={COLORS.white} />
            <Button.Label textStyle={styles.addButtonText}>Add</Button.Label>
          </Button>

          <Button style={styles.logoutButton} onPress={handleSignOut}>
            <Button.Icon name="log-out-outline" size={24} color={COLORS.text} />
          </Button>
        </View>
      </View>
    );
  };

  const _renderBalanceCard = () => {
    return <BalanceCard summary={summary} />;
  };

  const _renderListTransaction = () => {
    return (
      <View style={styles.container}>
        <View style={styles.transactionsHeaderContainer}>
          <Text style={styles.sectionTitle}>Recent Transaction</Text>
        </View>
        <FlatList
          style={styles.transactionsList}
          contentContainerStyle={styles.transactionsListContent}
          data={transaction}
          renderItem={({ item }) => (
            <TransactionItem item={item} onDelete={handleDelete} />
          )}
          keyExtractor={(item) => item.id.toString()}
          ListEmptyComponent={() => <NoTransactionsFound />}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
        />
      </View>
    );
  };

  if (loading && !refreshing) return <PageLoader />;

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        {_renderHeader()}
        {_renderBalanceCard()}
      </View>
      {_renderListTransaction()}
    </View>
  );
}
