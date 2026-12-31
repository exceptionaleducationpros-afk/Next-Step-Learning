import "server-only";

import { createClient } from "@supabase/supabase-js";

/**
 * This client bypasses RLS. Import it only from server-side admin pages/actions
 * after the caller's signed-in profile has been verified as an administrator.
 */
export function createAdminClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !serviceRoleKey) {
    throw new Error("Admin server configuration is missing.");
  }

  return createClient(url, serviceRoleKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
      detectSessionInUrl: false,
    },
  });
}
