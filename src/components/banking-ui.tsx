import type { PropsWithChildren } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export const bankColors = {
  background: "#F4F8F7",
  ink: "#1B1B40",
  muted: "#718087",
  teal: "#087D72",
  border: "#E1E9E7",
  white: "#FFFFFF",
  income: "#14836F",
  expense: "#26383E",
};

export type Transaction = {
  id: string;
  merchant: string;
  detail: string;
  amount: string;
  direction: "income" | "expense";
  symbol: string;
};

export const sampleTransactions: Transaction[] = [
  {
    id: "market",
    merchant: "Market Street",
    detail: "Groceries · Today",
    amount: "-£42.80",
    direction: "expense",
    symbol: "M",
  },
  {
    id: "salary",
    merchant: "Northstar Studio",
    detail: "Salary · Yesterday",
    amount: "+£2,450.00",
    direction: "income",
    symbol: "N",
  },
  {
    id: "coffee",
    merchant: "Common Ground",
    detail: "Coffee · Yesterday",
    amount: "-£6.40",
    direction: "expense",
    symbol: "C",
  },
  {
    id: "travel",
    merchant: "City Transit",
    detail: "Transport · 16 Dec",
    amount: "-£18.20",
    direction: "expense",
    symbol: "T",
  },
];

export function BankingScreen({ children }: PropsWithChildren) {
  return (
    <SafeAreaView edges={["top"]} style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {children}
      </ScrollView>
    </SafeAreaView>
  );
}

export function PageHeading({
  title,
  subtitle,
}: {
  title: string;
  subtitle: string;
}) {
  return (
    <View style={styles.pageHeading}>
      <Text style={styles.pageTitle}>{title}</Text>
      <Text style={styles.pageSubtitle}>{subtitle}</Text>
    </View>
  );
}

export function SectionHeading({ title }: { title: string }) {
  return (
    <Text accessibilityRole="header" style={styles.sectionTitle}>
      {title}
    </Text>
  );
}

export function TransactionRow({ transaction }: { transaction: Transaction }) {
  return (
    <View style={styles.transactionRow}>
      <View style={styles.transactionSymbol}>
        <Text style={styles.transactionSymbolText}>{transaction.symbol}</Text>
      </View>
      <View style={styles.transactionDescription}>
        <Text style={styles.transactionMerchant}>{transaction.merchant}</Text>
        <Text style={styles.transactionDetail}>{transaction.detail}</Text>
      </View>
      <Text
        style={[
          styles.transactionAmount,
          transaction.direction === "income" && styles.incomeAmount,
        ]}
      >
        {transaction.amount}
      </Text>
    </View>
  );
}

export function InfoCard({ children }: PropsWithChildren) {
  return <View style={styles.infoCard}>{children}</View>;
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: bankColors.background,
  },
  content: {
    alignSelf: "center",
    maxWidth: 560,
    paddingHorizontal: 22,
    paddingTop: 16,
    paddingBottom: 28,
    width: "100%",
  },
  pageHeading: {
    marginBottom: 24,
  },
  pageTitle: {
    color: bankColors.ink,
    fontSize: 28,
    fontWeight: "700",
    letterSpacing: -0.5,
  },
  pageSubtitle: {
    color: bankColors.muted,
    fontSize: 14,
    lineHeight: 21,
    marginTop: 6,
  },
  sectionTitle: {
    color: bankColors.ink,
    fontSize: 17,
    fontWeight: "700",
    marginBottom: 14,
  },
  transactionRow: {
    alignItems: "center",
    borderBottomColor: bankColors.border,
    borderBottomWidth: StyleSheet.hairlineWidth,
    flexDirection: "row",
    paddingVertical: 14,
  },
  transactionSymbol: {
    alignItems: "center",
    backgroundColor: "#EAF2F0",
    borderRadius: 22,
    height: 44,
    justifyContent: "center",
    marginRight: 12,
    width: 44,
  },
  transactionSymbolText: {
    color: bankColors.teal,
    fontSize: 16,
    fontWeight: "700",
  },
  transactionDescription: {
    flex: 1,
  },
  transactionMerchant: {
    color: bankColors.ink,
    fontSize: 14,
    fontWeight: "600",
  },
  transactionDetail: {
    color: bankColors.muted,
    fontSize: 12,
    marginTop: 4,
  },
  transactionAmount: {
    color: bankColors.expense,
    fontSize: 14,
    fontWeight: "600",
    marginLeft: 8,
  },
  incomeAmount: {
    color: bankColors.income,
  },
  infoCard: {
    backgroundColor: bankColors.white,
    borderColor: bankColors.border,
    borderRadius: 18,
    borderWidth: 1,
    padding: 18,
  },
});
