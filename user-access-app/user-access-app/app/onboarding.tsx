import { router } from "expo-router";
import { Screen, Button } from "../src/components/UI";
import { Text, View } from "react-native";

export default function Onboarding() {
  return (
    <Screen>
      <View style={{ flex: 1, justifyContent: "center" }}>
        <Text style={{ color: "#5B4BDB", fontWeight: "800", letterSpacing: 3, fontSize: 13 }}>NOVA • USER ACCESS</Text>
        <Text style={{ fontSize: 42, fontWeight: "800", color: "#171522", marginTop: 20, lineHeight: 48 }}>Everything starts with a better account.</Text>
        <Text style={{ fontSize: 16, color: "#777482", lineHeight: 25, marginTop: 16 }}>Sign in securely, manage your profile, and access the right workspace for your role.</Text>
        <View style={{ height: 38 }} />
        <View style={{ backgroundColor: "#ECE9FF", borderRadius: 28, padding: 24 }}>
          <Text style={{ fontSize: 52 }}>✦</Text>
          <Text style={{ fontSize: 21, fontWeight: "700", color: "#28233F", marginTop: 12 }}>One account. The right access.</Text>
          <Text style={{ color: "#716B83", marginTop: 8, lineHeight: 22 }}>A simple, secure starting point for customers and administrators.</Text>
        </View>
      </View>
      <Button title="Get started" onPress={() => router.push("/login")} />
      <Button title="Create an account" variant="secondary" onPress={() => router.push("/register")} />
    </Screen>
  );
}