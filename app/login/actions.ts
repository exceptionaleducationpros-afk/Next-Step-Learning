"use server";
import { redirect } from "next/navigation";
import { createClient } from "@/utils/supabase/server";
export async function signIn(formData:FormData){const email=String(formData.get("email")||"").trim();const password=String(formData.get("password")||"");if(!email||!password)redirect("/login?error=missing");const supabase=await createClient();const {error}=await supabase.auth.signInWithPassword({email,password});if(error)redirect("/login?error=credentials");redirect("/teacher");}
export async function signUp(formData:FormData){const email=String(formData.get("email")||"").trim();const password=String(formData.get("password")||"");const full_name=String(formData.get("full_name")||"").trim().slice(0,100);if(!email||password.length<10||!full_name)redirect("/login?error=signup");const supabase=await createClient();const {error}=await supabase.auth.signUp({email,password,options:{data:{full_name}}});if(error)redirect("/login?error=signup");redirect("/login?message=check-email");}
export async function signOut(){const supabase=await createClient();await supabase.auth.signOut();redirect("/login?message=signed-out");}
