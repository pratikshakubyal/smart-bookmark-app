"use client";
console.log("LIB SUPABASE LOADED"); // ensures this runs on client side

import { createClient } from "@supabase/supabase-js";

// Safe access to env variables
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  // Throw clear error if keys are missing
  throw new Error(
    "Supabase URL or anon key missing! Check your .env.local file."
  );
}

// Export supabase client
export const supabase = createClient(supabaseUrl, supabaseAnonKey);