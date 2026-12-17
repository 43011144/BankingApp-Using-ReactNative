import { StyleSheet, View } from "react-native";
import {
  BankingScreen,
  PageHeading,
  sampleTransactions,
  SectionHeading,
  TransactionRow,
} from "../../components/banking-ui";

export default function Activity() {
  return (
    <BankingScreen>
      <PageHeading
        title="Activity"
        subtitle="A snapshot of recent account activity."
      />
      <SectionHeading title="December · Demo activity" />
      <View style={styles.transactions}>
        {sampleTransactions.map((transaction) => (
          <TransactionRow key={transaction.id} transaction={transaction} />
        ))}
      </View>
    </BankingScreen>
  );
}

const styles = StyleSheet.create({
  transactions: {
    backgroundColor: "#FFFFFF",
    borderColor: "#E1E9E7",
    borderRadius: 18,
    borderWidth: 1,
    paddingHorizontal: 14,
  },
});
