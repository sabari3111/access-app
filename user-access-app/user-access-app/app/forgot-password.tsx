import { useState } from "react";
import { Alert } from "react-native";
import { Screen, Field, Button, Heading } from "../src/components/UI";
import { supabase } from "../src/services/supabase";
import { router } from "expo-router";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [busy, setBusy] = useState(false);
  async function submit() {
    if (!email.includes("@")) return Alert.alert("Enter your email", "Please enter a valid email address.");
    setBusy(true);
    const { error } = await supabase.auth.resetPasswordForEmail(email.trim());
    setBusy(false);
    if (error) Alert.alert("Could not send link", error.message);
    else Alert.alert("Check your inbox", "If an account exists for this email, a reset link will be sent.");
  }
  return <Screen>
    <Heading eyebrow="ACCOUNT RECOVERY" title="Reset password" subtitle="We'll send a password recovery link to your email." />
    <Field label="Email address" value={email} onChangeText={setEmail} placeholder="you@example.com" keyboardType="email-address" autoCapitalize="none" />
    <Button title="Send reset link" onPress={submit} loading={busy} />
    <Button title="Back to sign in" variant="secondary" onPress={() => router.replace("/login")} />
  </Screen>;
}