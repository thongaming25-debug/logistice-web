import { createClient } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const SUPABASE_CONFIG = {
  url: supabaseUrl || "",
  anonKey: supabaseAnonKey || "",
  appMode: import.meta.env.VITE_APP_MODE || "default",
};

export const supabase =
  supabaseUrl && supabaseAnonKey
    ? createClient(supabaseUrl, supabaseAnonKey)
    : null;

if (!supabase) {
  console.warn("[supabase] VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY not set");
}

// Throw-away client used only to check the current password.
export function createSupabaseAuthProbe() {
  if (!supabaseUrl || !supabaseAnonKey) {
    throw new Error("Supabase is not connected");
  }
  return createClient(supabaseUrl, supabaseAnonKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
      detectSessionInUrl: false,
      storageKey: "cb-auth-probe",
    },
  });
}
