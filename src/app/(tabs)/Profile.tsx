import { router } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";
import {
  BankingScreen,
  bankColors,
  InfoCard,
  PageHeading,
} from "../../components/banking-ui";
import { useAuth } from "../../context/AuthContext";

export default function Profile() {
  const { email, setAuthenticatedEmail } = useAuth();

  const handleSignOut = () => {
    setAuthenticatedEmail(null);
    router.replace("/");
  };

  return (
    <BankingScreen>
      <PageHeading
        title="Profile"
        subtitle="Your account information and app settings."
      />
      <InfoCard>
        <View style={styles.profileRow}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>
              {email?.charAt(0).toUpperCase() ?? "U"}
            </Text>
          </View>
          <View style={styles.profileDetails}>
            <Text style={styles.profileLabel}>SIGNED IN AS</Text>
            <Text style={styles.email}>{email}</Text>
          </View>
        </View>
      </InfoCard>

      <View style={styles.info}>
        <Text style={styles.infoTitle}>Demo dashboard</Text>
        <Text style={styles.infoText}>
          Balances, cards, and activity on these screens are sample data and are
          not connected to a bank account.
        </Text>
      </View>

      <Pressable
        accessibilityRole="button"
        onPress={handleSignOut}
        style={({ pressed }) => [
          styles.signOutButton,
          pressed && styles.signOutPressed,
        ]}
      >
        <Text style={styles.signOutText}>Sign out</Text>
      </Pressable>
    </BankingScreen>
  );
}

const styles = StyleSheet.create({
  profileRow: {
    alignItems: "center",
    flexDirection: "row",
  },
  avatar: {
    alignItems: "center",
    backgroundColor: "#DCEDE9",
    borderRadius: 25,
    height: 50,
    justifyContent: "center",
    width: 50,
  },
  avatarText: {
    color: bankColors.teal,
    fontSize: 18,
    fontWeight: "700",
  },
  profileDetails: {
    flex: 1,
    marginLeft: 14,
  },
  profileLabel: {
    color: bankColors.muted,
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 0.6,
  },
  email: {
    color: bankColors.ink,
    fontSize: 14,
    fontWeight: "600",
    marginTop: 5,
  },
  info: {
    backgroundColor: "#EAF2F0",
    borderRadius: 16,
    marginTop: 20,
    padding: 16,
  },
  infoTitle: {
    color: bankColors.ink,
    fontSize: 14,
    fontWeight: "700",
  },
  infoText: {
    color: bankColors.muted,
    fontSize: 13,
    lineHeight: 19,
    marginTop: 6,
  },
  signOutButton: {
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderColor: "#E1E9E7",
    borderRadius: 14,
    borderWidth: 1,
    height: 52,
    justifyContent: "center",
    marginTop: 24,
  },
  signOutPressed: {
    backgroundColor: "#EAF2F0",
  },
  signOutText: {
    color: "#B43B3B",
    fontSize: 15,
    fontWeight: "700",
  },
});
