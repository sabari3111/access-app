import { useEffect, useState } from "react";
import { Alert, Text } from "react-native";
import { Screen, Heading, Button } from "../src/components/UI";
import { useAuth } from "../src/context/AuthContext";
import { router } from "expo-router";

export default function CompleteProfile() {
  const { refreshProfile, signOut } = useAuth();
  const [busy, setBusy] = useState(false);
  async function retry() {
    setBusy(true);
    await refreshProfile();
    setBusy(false);
    router.replace("/");
  }
  return <Screen>
    <Heading eyebrow="ONE LAST STEP" title="Profile setup" subtitle="Your account was created. If email confirmation is enabled, confirm your email and sign in again." />
    <Button title="I've confirmed my email" onPress={retry} loading={busy} />
    <Button title="Sign out" variant="secondary" onPress={async () => { await signOut(); router.replace("/login"); }} />
  </Screen>;
}