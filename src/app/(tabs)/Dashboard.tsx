import { router } from "expo-router";
import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import {
  BankingScreen,
  bankColors,
  sampleTransactions,
  SectionHeading,
  TransactionRow,
} from "../../components/banking-ui";
import { useAuth } from "../../context/AuthContext";

export default function Dashboard() {
  const { email } = useAuth();
  const [balanceVisible, setBalanceVisible] = useState(true);
  const name = email?.split("@")[0]?.split(/[._-]/)[0] ?? "there";
  const greetingName = name.charAt(0).toUpperCase() + name.slice(1);

  return (
    <BankingScreen>
      <View style={styles.greetingRow}>
        <View>
          <Text style={styles.greeting}>Good day,</Text>
          <Text style={styles.name}>{greetingName}</Text>
        </View>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{greetingName.charAt(0)}</Text>
        </View>
      </View>

      <View style={styles.balanceCard}>
        <View style={styles.balanceHeading}>
          <Text style={styles.balanceLabel}>AVAILABLE BALANCE · DEMO</Text>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={balanceVisible ? "Hide balance" : "Show balance"}
            onPress={() => setBalanceVisible((visible) => !visible)}
            hitSlop={8}
          >
            <Text style={styles.hideBalance}>
              {balanceVisible ? "Hide" : "Show"}
            </Text>
          </Pressable>
        </View>
        <Text style={styles.balanceAmount}>
          {balanceVisible ? "£8,245.80" : "••••••••"}
        </Text>
        <View style={styles.balanceFooter}>
          <Text style={styles.accountName}>GiftBank Everyday</Text>
          <Text style={styles.accountNumber}>•••• 4821</Text>
        </View>
      </View>

      <SectionHeading title="Quick access" />
      <View style={styles.quickActions}>
        <Pressable
          accessibilityRole="button"
          onPress={() => router.navigate("/(tabs)/Cards")}
          style={({ pressed }) => [
            styles.quickAction,
            pressed && styles.quickActionPressed,
          ]}
        >
          <Text style={styles.quickActionGlyph}>▣</Text>
          <Text style={styles.quickActionLabel}>My cards</Text>
        </Pressable>
        <Pressable
          accessibilityRole="button"
          onPress={() => router.navigate("/(tabs)/Activity")}
          style={({ pressed }) => [
            styles.quickAction,
            pressed && styles.quickActionPressed,
          ]}
        >
          <Text style={styles.quickActionGlyph}>↕</Text>
          <Text style={styles.quickActionLabel}>Activity</Text>
        </Pressable>
        <Pressable
          accessibilityRole="button"
          onPress={() => router.navigate("/(tabs)/Profile")}
          style={({ pressed }) => [
            styles.quickAction,
            pressed && styles.quickActionPressed,
          ]}
        >
          <Text style={styles.quickActionGlyph}>●</Text>
          <Text style={styles.quickActionLabel}>Profile</Text>
        </Pressable>
      </View>

      <View style={styles.summaryRow}>
        <View style={styles.summaryCard}>
          <Text style={styles.summaryLabel}>INCOME THIS MONTH</Text>
          <Text style={styles.summaryAmount}>£2,450.00</Text>
        </View>
        <View style={styles.summaryCard}>
          <Text style={styles.summaryLabel}>SPENT THIS MONTH</Text>
          <Text style={styles.summaryAmount}>£684.30</Text>
        </View>
      </View>

      <View style={styles.activityHeading}>
        <SectionHeading title="Recent activity" />
        <Pressable
          accessibilityRole="button"
          onPress={() => router.navigate("/(tabs)/Activity")}
        >
          <Text style={styles.seeAll}>See all</Text>
        </Pressable>
      </View>
      <View style={styles.transactions}>
        {sampleTransactions.slice(0, 3).map((transaction) => (
          <TransactionRow key={transaction.id} transaction={transaction} />
        ))}
      </View>

      <Text style={styles.demoNotice}>
        Sample figures only. Connect account data to show live balances and transactions.
      </Text>
    </BankingScreen>
  );
}

const styles = StyleSheet.create({
  greetingRow: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 22,
  },
  greeting: {
    color: bankColors.muted,
    fontSize: 14,
  },
  name: {
    color: bankColors.ink,
    fontSize: 26,
    fontWeight: "700",
    marginTop: 3,
  },
  avatar: {
    alignItems: "center",
    backgroundColor: "#DCEDE9",
    borderRadius: 23,
    height: 46,
    justifyContent: "center",
    width: 46,
  },
  avatarText: {
    color: bankColors.teal,
    fontSize: 18,
    fontWeight: "700",
  },
  balanceCard: {
    backgroundColor: "#087D72",
    borderRadius: 22,
    marginBottom: 28,
    padding: 22,
  },
  balanceHeading: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between",
  },
  balanceLabel: {
    color: "#D1EFEB",
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 0.6,
  },
  hideBalance: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "600",
    padding: 4,
  },
  balanceAmount: {
    color: "#FFFFFF",
    fontSize: 34,
    fontWeight: "700",
    letterSpacing: -0.7,
    marginTop: 20,
  },
  balanceFooter: {
    borderTopColor: "rgba(255,255,255,0.25)",
    borderTopWidth: StyleSheet.hairlineWidth,
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 20,
    paddingTop: 14,
  },
  accountName: {
    color: "#E7F7F5",
    fontSize: 12,
  },
  accountNumber: {
    color: "#E7F7F5",
    fontSize: 12,
    fontWeight: "600",
  },
  quickActions: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 24,
  },
  quickAction: {
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderColor: "#E1E9E7",
    borderRadius: 16,
    borderWidth: 1,
    flex: 1,
    minHeight: 94,
    justifyContent: "center",
    padding: 10,
  },
  quickActionPressed: {
    backgroundColor: "#EAF2F0",
  },
  quickActionGlyph: {
    color: bankColors.teal,
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 7,
  },
  quickActionLabel: {
    color: bankColors.ink,
    fontSize: 12,
    fontWeight: "600",
  },
  summaryRow: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 28,
  },
  summaryCard: {
    backgroundColor: "#FFFFFF",
    borderColor: "#E1E9E7",
    borderRadius: 16,
    borderWidth: 1,
    flex: 1,
    padding: 15,
  },
  summaryLabel: {
    color: bankColors.muted,
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 0.3,
  },
  summaryAmount: {
    color: bankColors.ink,
    fontSize: 16,
    fontWeight: "700",
    marginTop: 10,
  },
  activityHeading: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between",
  },
  seeAll: {
    color: bankColors.teal,
    fontSize: 13,
    fontWeight: "600",
    marginBottom: 14,
  },
  transactions: {
    backgroundColor: "#FFFFFF",
    borderColor: "#E1E9E7",
    borderRadius: 18,
    borderWidth: 1,
    paddingHorizontal: 14,
  },
  demoNotice: {
    color: bankColors.muted,
    fontSize: 11,
    lineHeight: 16,
    marginTop: 18,
    textAlign: "center",
  },
});