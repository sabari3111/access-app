import "react-native-url-polyfill/auto";
import { createClient } from "@supabase/supabase-js";
import * as SecureStore from "expo-secure-store";
import { Platform } from "react-native";

const url = process.env.EXPO_PUBLIC_SUPABASE_URL;
const anonKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY;

if (!url || !anonKey) {
  console.warn("Supabase env vars are missing. Copy .env.example to .env and add your project values.");
}

const storage = {
  getItem: async (key: string) => Platform.OS === "web" ? localStorage.getItem(key) : SecureStore.getItemAsync(key),
  setItem: async (key: string, value: string) => Platform.OS === "web" ? localStorage.setItem(key, value) : SecureStore.setItemAsync(key, value),
  removeItem: async (key: string) => Platform.OS === "web" ? localStorage.removeItem(key) : SecureStore.deleteItemAsync(key)
};

export const supabase = createClient(url || "https://placeholder.supabase.co", anonKey || "placeholder-anon-key", {
  auth: { storage, autoRefreshToken: true, persistSession: true, detectSessionInUrl: Platform.OS === "web" }
});