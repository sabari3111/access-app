import React from "react";
import { ActivityIndicator, KeyboardAvoidingView, Platform, ScrollView, Text, TextInput, TextInputProps, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export function Screen({ children }: { children: React.ReactNode }) {
  return <SafeAreaView style={{ flex: 1, backgroundColor: "#F7F5F2" }}>
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === "ios" ? "padding" : undefined}>
      <ScrollView contentContainerStyle={{ flexGrow: 1, padding: 24, paddingTop: 32, paddingBottom: 36 }} keyboardShouldPersistTaps="handled">{children}</ScrollView>
    </KeyboardAvoidingView>
  </SafeAreaView>;
}
export function Heading({ eyebrow, title, subtitle }: { eyebrow: string; title: string; subtitle: string }) {
  return <View style={{ marginBottom: 30 }}>
    <Text style={{ color: "#5B4BDB", fontWeight: "800", fontSize: 11, letterSpacing: 2 }}>{eyebrow}</Text>
    <Text style={{ color: "#171522", fontWeight: "800", fontSize: 34, marginTop: 12 }}>{title}</Text>
    <Text style={{ color: "#777482", fontSize: 15, lineHeight: 23, marginTop: 9 }}>{subtitle}</Text>
  </View>;
}
export function Field({ label, ...props }: TextInputProps & { label: string }) {
  return <View style={{ marginBottom: 18 }}>
    <Text style={{ color: "#302D3A", fontWeight: "700", marginBottom: 9 }}>{label}</Text>
    <TextInput placeholderTextColor="#A19EAA" {...props} style={[{ backgroundColor: "#FFFFFF", borderColor: "#E8E5EC", borderWidth: 1, borderRadius: 15, paddingHorizontal: 16, paddingVertical: 15, fontSize: 15, color: "#171522" }, props.style]} />
  </View>;
}
export function Button({ title, onPress, variant = "primary", loading = false }: { title: string; onPress: () => void; variant?: "primary" | "secondary"; loading?: boolean }) {
  const primary = variant === "primary";
  return <TouchableOpacity onPress={onPress} disabled={loading} activeOpacity={0.85} style={{ backgroundColor: primary ? "#5B4BDB" : "#ECE9FF", padding: 17, borderRadius: 15, alignItems: "center", marginTop: 12 }}>
    {loading ? <ActivityIndicator color={primary ? "#FFFFFF" : "#5B4BDB"} /> : <Text style={{ color: primary ? "#FFFFFF" : "#5142C2", fontSize: 15, fontWeight: "800" }}>{title}</Text>}
  </TouchableOpacity>;
}