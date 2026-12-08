import { useState } from "react";
import { router } from "expo-router";
import { Alert, Text } from "react-native";
import { Screen, Field, Button, Heading } from "../src/components/UI";
import { useAuth } from "../src/context/AuthContext";

export default function Register() {
  const { signUp } = useAuth();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  async function submit() {
    if (!name.trim() || !email.trim() || password.length < 8) return Alert.alert("Check your details", "Enter your name, valid email, and a password with at least 8 characters.");
    setBusy(true);
    const { error } = await signUp(name.trim(), email.trim(), password);
    setBusy(false);
    if (error) Alert.alert("Registration failed", error);
    else Alert.alert("Account created", "Check your email if confirmation is enabled, then sign in.", [{ text: "OK", onPress: () => router.replace("/login") }]);
  }
  return <Screen>
    <Heading eyebrow="JOIN NOVA" title="Create account" subtitle="Create a customer account to get started." />
    <Field label="Full name" value={name} onChangeText={setName} placeholder="Your name" />
    <Field label="Email address" value={email} onChangeText={setEmail} placeholder="you@example.com" keyboardType="email-address" autoCapitalize="none" />
    <Field label="Password" value={password} onChangeText={setPassword} placeholder="At least 8 characters" secureTextEntry />
    <Text style={{ color: "#777482", fontSize: 12, lineHeight: 18 }}>New registrations are customers by default. Admin access can only be granted securely by an existing trusted administrator.</Text>
    <Button title="Create account" onPress={submit} loading={busy} />
    <Text onPress={() => router.replace("/login")} style={{ color: "#5B4BDB", textAlign: "center", fontWeight: "700", marginTop: 18 }}>Already have an account? Sign in</Text>
  </Screen>;
}