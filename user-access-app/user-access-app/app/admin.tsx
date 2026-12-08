import { Text, View } from "react-native";
import { Screen, Heading, Button } from "../src/components/UI";
import { useAuth } from "../src/context/AuthContext";
import { router } from "expo-router";

export default function Admin() {
  const { profile, signOut } = useAuth();
  return <Screen>
    <Heading eyebrow="ADMIN WORKSPACE" title="Admin dashboard" subtitle={`Welcome, ${profile?.full_name || "Administrator"}.`} />
    <View style={{ backgroundColor: "#E8F4EF", borderRadius: 22, padding: 22, marginVertical: 12 }}>
      <Text style={{ fontSize: 13, color: "#39765B", fontWeight: "700" }}>VERIFIED ROLE</Text>
      <Text style={{ fontSize: 25, color: "#173D2D", fontWeight: "800", marginTop: 8 }}>Administrator</Text>
      <Text style={{ color: "#527564", marginTop: 8 }}>This screen is available only when the database profile role is admin.</Text>
    </View>
    <Button title="Sign out" variant="secondary" onPress={async () => { await signOut(); router.replace("/login"); }} />
  </Screen>;
}