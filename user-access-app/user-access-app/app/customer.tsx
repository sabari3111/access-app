import { Text, View } from "react-native";
import { Screen, Heading, Button } from "../src/components/UI";
import { useAuth } from "../src/context/AuthContext";
import { router } from "expo-router";

export default function Customer() {
  const { profile, signOut } = useAuth();
  return <Screen>
    <Heading eyebrow="CUSTOMER WORKSPACE" title={`Hello, ${profile?.full_name || "there"} 👋`} subtitle="You're signed in with customer access." />
    <View style={{ backgroundColor: "#ECE9FF", borderRadius: 22, padding: 22, marginVertical: 12 }}>
      <Text style={{ fontSize: 13, color: "#6B6192", fontWeight: "700" }}>YOUR ACCESS</Text>
      <Text style={{ fontSize: 25, color: "#28233F", fontWeight: "800", marginTop: 8 }}>Customer</Text>
      <Text style={{ color: "#716B83", marginTop: 8 }}>Your account can access customer features. Admin tools are restricted.</Text>
    </View>
    <Button title="Sign out" variant="secondary" onPress={async () => { await signOut(); router.replace("/login"); }} />
  </Screen>;
}