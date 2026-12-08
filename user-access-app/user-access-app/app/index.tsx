import { Redirect } from "expo-router";
import { useAuth } from "../src/context/AuthContext";
import { ActivityIndicator, View } from "react-native";

export default function Index() {
  const { session, profile, loading } = useAuth();
  if (loading) return <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}><ActivityIndicator size="large" color="#5B4BDB" /></View>;
  if (!session) return <Redirect href="/onboarding" />;
  if (!profile) return <Redirect href="/complete-profile" />;
  return <Redirect href={profile.role === "admin" ? "/admin" : "/customer"} />;
}