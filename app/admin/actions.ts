"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/utils/supabase/server";
import { createAdminClient } from "@/utils/supabase/admin";

async function requireAdmin() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login?message=signin-required");

  const { data: profile, error } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .maybeSingle();

  if (error || profile?.role !== "admin") redirect("/login?error=admin-required");
  return { user, supabase };
}

export async function updateUserRole(formData: FormData) {
  const { user } = await requireAdmin();
  const userId = String(formData.get("user_id") || "").trim();
  const role = String(formData.get("role") || "").trim();

  if (!userId || !["teacher", "admin"].includes(role)) {
    redirect("/admin?notice=invalid-role");
  }

  // Prevent an administrator from accidentally removing their own access.
  if (userId === user.id) redirect("/admin?notice=self-role");

  let adminClient;
  try {
    adminClient = createAdminClient();
  } catch {
    redirect("/admin?notice=admin-config");
  }

  const { data, error } = await adminClient
    .from("profiles")
    .update({ role })
    .eq("id", userId)
    .select("id")
    .maybeSingle();

  if (error || !data) {
    console.error("Admin role update failed", { code: error?.code });
    redirect("/admin?notice=save-error");
  }

  revalidatePath("/admin");
  revalidatePath("/");
  redirect("/admin?notice=saved");
}
