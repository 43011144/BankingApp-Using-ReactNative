import { Image } from "expo-image";
import { router } from "expo-router";
import { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useAuth } from "../context/AuthContext";
import { createAccountWithEmail, signInWithEmail } from "../services/auth";

export default function Index() {
  const { setAuthenticatedEmail } = useAuth();
  const [email, setEmail] = useState("");
  const [createAccount, setCreateAccount] = useState(false);
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [feedbackMessage, setFeedbackMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async () => {
    if (!email.trim() || !password) {
      setFeedbackMessage("Enter your email and password to continue.");
      return;
    }

    if (createAccount && password !== confirmPassword) {
      setFeedbackMessage("Your passwords do not match.");
      return;
    }

    if (createAccount && password.length < 8) {
      setFeedbackMessage("Use a password with at least 8 characters.");
      return;
    }

    setIsSubmitting(true);
    setFeedbackMessage("");

    try {
      if (createAccount) {
        const result = await createAccountWithEmail(email.trim(), password);
        setCreateAccount(false);
        setPassword("");
        setConfirmPassword("");
        setFeedbackMessage(result.message);
      } else {
        await signInWithEmail(email.trim(), password);
        setAuthenticatedEmail(email.trim().toLowerCase());
        router.replace("/(tabs)/Dashboard");
      }
    } catch (error) {
      setFeedbackMessage(
        error instanceof Error ? error.message : "Something went wrong. Try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <SafeAreaView style={styles.screen}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        style={styles.screen}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.brandHeader}>
            <Image
              accessibilityLabel="GiftBank - Banking, made simple"
              contentFit="contain"
              source={require("../../assets/images/Logo.png")}
              style={styles.logo}
            />
          </View>

          <View style={styles.formSection}>
            <View style={styles.formContent}>
              <Text style={styles.title}>
                {createAccount ? "Create your account" : "Welcome back"}
              </Text>
              <Text style={styles.subtitle}>
                {createAccount
                  ? "Create an account to manage your money with confidence."
                  : "Sign in to manage your money with confidence."}
              </Text>

              <View style={styles.form}>
                <View style={styles.fieldGroup}>
                  <Text style={styles.label}>Email address</Text>
                  <TextInput
                    autoCapitalize="none"
                    autoComplete="email"
                    autoCorrect={false}
                    keyboardType="email-address"
                    onChangeText={setEmail}
                    placeholder=" Enter email: you@example.com"
                    placeholderTextColor="#87949D"
                    returnKeyType="next"
                    style={styles.input}
                    textContentType="emailAddress"
                    value={email}
                  />
                </View>

                <View style={styles.fieldGroup}>
                  <Text style={styles.label}>Password</Text>
                  <View style={styles.passwordInput}>
                    <TextInput
                      autoComplete={createAccount ? "new-password" : "current-password"}
                      onChangeText={setPassword}
                      placeholder={createAccount ? "Create a password" : "Enter your password"}
                      placeholderTextColor="#87949D"
                      onSubmitEditing={createAccount ? undefined : handleSubmit}
                      returnKeyType="go"
                      secureTextEntry={!passwordVisible}
                      style={styles.passwordTextInput}
                      textContentType={createAccount ? "newPassword" : "password"}
                      value={password}
                    />
                    <Pressable
                      accessibilityRole="button"
                      accessibilityLabel={
                        passwordVisible ? "Hide password" : "Show password"
                      }
                      onPress={() => setPasswordVisible((visible) => !visible)}
                      style={styles.passwordToggle}
                    >
                      <Text style={styles.passwordToggleText}>
                        {passwordVisible ? "Hide" : "Show"}
                      </Text>
                    </Pressable>
                  </View>
                </View>

                {createAccount ? (
                  <View style={styles.fieldGroup}>
                    <Text style={styles.label}>Confirm password</Text>
                    <TextInput
                      autoCapitalize="none"
                      autoComplete="new-password"
                      onChangeText={setConfirmPassword}
                      onSubmitEditing={handleSubmit}
                      placeholder="Re-enter your password"
                      placeholderTextColor="#87949D"
                      returnKeyType="go"
                      secureTextEntry={!passwordVisible}
                      style={styles.input}
                      textContentType="newPassword"
                      value={confirmPassword}
                    />
                  </View>
                ) : null}

                <Pressable
                  accessibilityRole="button"
                  disabled={isSubmitting}
                  onPress={handleSubmit}
                  style={({ pressed }) => [
                    styles.signInButton,
                    pressed && !isSubmitting && styles.signInButtonPressed,
                    isSubmitting && styles.signInButtonDisabled,
                  ]}
                >
                  <Text style={styles.signInButtonText}>
                    {isSubmitting
                      ? "Please wait..."
                      : createAccount
                        ? "Create account"
                        : "Sign in"}
                  </Text>
                </Pressable>
                {feedbackMessage ? (
                  <Text
                    accessibilityLiveRegion="polite"
                    accessibilityRole="alert"
                    style={styles.feedback}
                  >
                    {feedbackMessage}
                  </Text>
                ) : null}
              </View>

              <Pressable
                accessibilityRole="button"
                onPress={() => {
                  setCreateAccount((creating) => !creating);
                  setConfirmPassword("");
                  setFeedbackMessage("");
                }}
                style={styles.modeToggle}
              >
                <Text style={styles.modeToggleText}>
                  {createAccount
                    ? "Already have an account? Sign in"
                    : "Don't have an account? Create one"}
                </Text>
              </Pressable>

              <Text style={styles.footerText}>
                Your banking, made simple and secure.
              </Text>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  scrollContent: {
    flexGrow: 1,
  },
  brandHeader: {
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 24,
    paddingTop: 16,
    paddingBottom: 18,
  },
  logo: {
    width: 280,
    height: 140,
    maxWidth: "100%",
  },
  formSection: {
    flexGrow: 1,
    backgroundColor: "#F4F8F7",
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    marginTop: -4,
    paddingHorizontal: 28,
    paddingTop: 34,
    paddingBottom: 28,
  },
  formContent: {
    alignSelf: "center",
    maxWidth: 480,
    width: "100%",
  },
  title: {
    color: "#1B1B40",
    fontSize: 28,
    fontWeight: "700",
    letterSpacing: -0.5,
  },
  subtitle: {
    color: "#617078",
    fontSize: 15,
    lineHeight: 22,
    marginTop: 8,
  },
  form: {
    marginTop: 30,
  },
  fieldGroup: {
    marginBottom: 20,
  },
  label: {
    color: "#26383E",
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 9,
  },
  input: {
    backgroundColor: "#FFFFFF",
    borderColor: "#DCE6E3",
    borderRadius: 13,
    borderWidth: 1,
    color: "#1B1B40",
    fontSize: 16,
    height: 54,
    paddingHorizontal: 16,
  },
  passwordInput: {
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderColor: "#DCE6E3",
    borderRadius: 13,
    borderWidth: 1,
    flexDirection: "row",
    height: 54,
    paddingLeft: 16,
    paddingRight: 14,
  },
  passwordTextInput: {
    color: "#1B1B40",
    flex: 1,
    fontSize: 16,
    height: "100%",
  },
  passwordToggle: {
    paddingVertical: 10,
    paddingLeft: 12,
  },
  passwordToggleText: {
    color: "#087D72",
    fontSize: 14,
    fontWeight: "600",
  },
  signInButton: {
    alignItems: "center",
    backgroundColor: "#087D72",
    borderRadius: 14,
    height: 56,
    justifyContent: "center",
    marginTop: 8,
  },
  signInButtonPressed: {
    backgroundColor: "#06685F",
  },
  signInButtonDisabled: {
    opacity: 0.65,
  },
  signInButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
  },
  modeToggle: {
    alignItems: "center",
    marginTop: 22,
    paddingVertical: 8,
  },
  modeToggleText: {
    color: "#087D72",
    fontSize: 14,
    fontWeight: "600",
    textAlign: "center",
  },
  feedback: {
    color: "#617078",
    fontSize: 14,
    lineHeight: 20,
    marginTop: 14,
    textAlign: "center",
  },
  footerText: {
    color: "#718087",
    fontSize: 13,
    marginTop: 28,
    textAlign: "center",
  },
});
