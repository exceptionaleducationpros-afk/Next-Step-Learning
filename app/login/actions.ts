"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/utils/supabase/server";

function getSiteUrl() {
  const raw = process.env.DEPLOY_PRIME_URL || process.env.URL || process.env.NEXT_PUBLIC_SITE_URL || "https://nextsteps-learning.netlify.app";
  return raw.replace(/\/+$/, "");
}

function safeInternalPath(value: unknown, fallback = "/teacher") {
  if (typeof value !== "string") return fallback;
  if (!value.startsWith("/") || value.startsWith("//") || value.includes("\\")) return fallback;
  return value;
}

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

export async function signInWithGoogle(formData: FormData) {
  const next = safeInternalPath(formData.get("next"), "/teacher");
  const supabase = await getSupabaseClient();
  const redirectTo = `${getSiteUrl()}/auth/callback?next=${encodeURIComponent(next)}`;
  const { data, error } = await supabase.auth.signInWithOAuth({ provider: "google", options: { redirectTo } });
  if (error || !data.url) {
    console.error("Supabase Google OAuth initialization failed", { code: error?.code, status: error?.status });
    redirect("/login?error=google-oauth");
  }
  redirect(data.url);
}

export async function signUp(formData: FormData) {
  const email = String(formData.get("email") || "").trim();
  const password = String(formData.get("password") || "");
  const full_name = String(formData.get("full_name") || "").trim().slice(0, 100);
  const returnTo = formData.get("return_to") === "/signup" ? "/signup" : "/login";
  const fail = (code: string): never => redirect(`${returnTo}?error=${code}`);
  if (!email || !full_name) fail("missing");
  if (password.length < 10) fail("password-length");
  const supabase = await getSupabaseClient();
  const emailRedirectTo = `${getSiteUrl()}/auth/callback?next=${encodeURIComponent("/teacher")}`;
  const { error } = await supabase.auth.signUp({ email, password, options: { data: { full_name }, emailRedirectTo } });
  if (error) {
    console.error("Supabase signup failed", { code: error.code, status: error.status });
    switch (error.code) {
      case "weak_password": fail("weak-password");
      case "email_exists":
      case "user_already_exists": fail("email-exists");
      case "over_email_send_rate_limit":
      case "over_request_rate_limit": fail("rate-limit");
      case "signup_disabled": fail("signup-disabled");
      case "invalid_email": fail("invalid-email");
      default: fail("signup");
    }
  }
  redirect(`${returnTo}?message=check-email`);
}

export async function signOut() {
  const supabase = await getSupabaseClient();
  await supabase.auth.signOut();
  redirect("/login?message=signed-out");
}
