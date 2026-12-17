import { StyleSheet, Text, View } from "react-native";
import {
  BankingScreen,
  bankColors,
  PageHeading,
} from "../../components/banking-ui";
import { useAuth } from "../../context/AuthContext";

export default function Cards() {
  const { email } = useAuth();
  const initial = email?.charAt(0).toUpperCase() ?? "G";

  return (
    <BankingScreen>
      <PageHeading
        title="My cards"
        subtitle="Manage your cards and keep an eye on how you use them."
      />
      <View style={styles.card}>
        <View style={styles.cardTop}>
          <Text style={styles.brand}>GiftBank</Text>
          <Text style={styles.cardType}>DEBIT</Text>
        </View>
        <View style={styles.chip}>
          <View style={styles.chipLine} />
        </View>
        <Text style={styles.cardNumber}>••••  ••••  ••••  4821</Text>
        <View style={styles.cardBottom}>
          <View>
            <Text style={styles.cardCaption}>CARDHOLDER</Text>
            <Text style={styles.cardName}>{initial} · DEMO USER</Text>
          </View>
          <Text style={styles.visa}>VISA</Text>
        </View>
      </View>
      <View style={styles.notice}>
        <Text style={styles.noticeTitle}>Demo card</Text>
        <Text style={styles.noticeText}>
          This is a visual preview only. No real card details or controls are connected.
        </Text>
      </View>
    </BankingScreen>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#087D72",
    borderRadius: 22,
    minHeight: 220,
    justifyContent: "space-between",
    padding: 22,
  },
  cardTop: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between",
  },
  brand: {
    color: "#FFFFFF",
    fontSize: 19,
    fontWeight: "700",
  },
  cardType: {
    color: "#D1EFEB",
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 1,
  },
  chip: {
    backgroundColor: "#D9C58A",
    borderRadius: 6,
    height: 28,
    justifyContent: "center",
    marginTop: 24,
    width: 38,
  },
  chipLine: {
    borderTopColor: "#A99255",
    borderTopWidth: 1,
    height: 8,
  },
  cardNumber: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "600",
    letterSpacing: 1.2,
    marginTop: 22,
  },
  cardBottom: {
    alignItems: "flex-end",
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 20,
  },
  cardCaption: {
    color: "#D1EFEB",
    fontSize: 9,
    fontWeight: "700",
    letterSpacing: 0.7,
  },
  cardName: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "600",
    marginTop: 5,
  },
  visa: {
    color: "#FFFFFF",
    fontSize: 20,
    fontStyle: "italic",
    fontWeight: "800",
  },
  notice: {
    backgroundColor: "#FFFFFF",
    borderColor: "#E1E9E7",
    borderRadius: 16,
    borderWidth: 1,
    marginTop: 20,
    padding: 16,
  },
  noticeTitle: {
    color: bankColors.ink,
    fontSize: 15,
    fontWeight: "700",
  },
  noticeText: {
    color: bankColors.muted,
    fontSize: 13,
    lineHeight: 19,
    marginTop: 6,
  },
});
