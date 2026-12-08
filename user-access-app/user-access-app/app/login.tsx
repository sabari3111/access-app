import { useState } from "react";
import { Link, router } from "expo-router";
import { Alert, Text } from "react-native";
import { Screen, Field, Button, Heading } from "../src/components/UI";
import { useAuth } from "../src/context/AuthContext";

export default function Login() {
  const { signIn } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  async function submit() {
    if (!email.trim() || !password) return Alert.alert("Missing details", "Enter your email and password.");
    setBusy(true);
    const { error } = await signIn(email.trim(), password);
    setBusy(false);
    if (error) Alert.alert("Sign in failed", error);
    else router.replace("/");
  }
  return <Screen>
    <Heading eyebrow="WELCOME BACK" title="Sign in" subtitle="Use your account details to continue." />
    <Field label="Email address" value={email} onChangeText={setEmail} placeholder="you@example.com" keyboardType="email-address" autoCapitalize="none" />
    <Field label="Password" value={password} onChangeText={setPassword} placeholder="Enter your password" secureTextEntry />
    <Text onPress={() => router.push("/forgot-password")} style={{ color: "#5B4BDB", fontWeight: "700", textAlign: "right", marginTop: 4 }}>Forgot password?</Text>
    <Button title="Sign in" onPress={submit} loading={busy} />
    <Text style={{ textAlign: "center", color: "#777482", marginTop: 22 }}>New here? <Text onPress={() => router.push("/register")} style={{ color: "#5B4BDB", fontWeight: "700" }}>Create account</Text></Text>
  </Screen>;
}