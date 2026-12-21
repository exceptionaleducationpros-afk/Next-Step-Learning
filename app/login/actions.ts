"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/utils/supabase/server";

async function getSupabaseClient() {
  try {
    return await createClient();
  } catch {
    redirect("/login?error=backend-config");
  }
}

export async function signIn(formData: FormData) {
  const email = String(formData.get("email") || "").trim();
  const password = String(formData.get("password") || "");

  if (!email || !password) redirect("/login?error=missing");

  const supabase = await getSupabaseClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });

  if (error) {
    if (error.code === "email_not_confirmed") redirect("/login?error=email-unconfirmed");
    redirect("/login?error=credentials");
  }

  redirect("/teacher");
}

export async function signUp(formData: FormData) {
  const email = String(formData.get("email") || "").trim();
  const password = String(formData.get("password") || "");
  const full_name = String(formData.get("full_name") || "").trim().slice(0, 100);

  if (!email || !full_name) redirect("/login?error=missing");
  if (password.length < 10) redirect("/login?error=password-length");

  const supabase = await getSupabaseClient();
  const { error } = await supabase.auth.signUp({
    email,
    password,
    options: { data: { full_name } },
  });

  if (error) {
    // Log only the provider error code/status for diagnosis; never log credentials.
    console.error("Supabase signup failed", { code: error.code, status: error.status });
    switch (error.code) {
      case "weak_password":
        redirect("/login?error=weak-password");
      case "email_exists":
      case "user_already_exists":
        redirect("/login?error=email-exists");
      case "over_email_send_rate_limit":
      case "over_request_rate_limit":
        redirect("/login?error=rate-limit");
      case "signup_disabled":
        redirect("/login?error=signup-disabled");
      case "invalid_email":
        redirect("/login?error=invalid-email");
      default:
        redirect("/login?error=signup");
    }
  }

  redirect("/login?message=check-email");
}

export async function signOut() {
  const supabase = await getSupabaseClient();
  await supabase.auth.signOut();
  redirect("/login?message=signed-out");
}
