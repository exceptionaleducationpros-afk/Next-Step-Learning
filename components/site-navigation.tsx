import Link from "next/link";
import { createClient } from "@/utils/supabase/server";

export async function SiteNavigation() {
  let signedIn = false;
  let isAdmin = false;

  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    signedIn = Boolean(user);

    if (user) {
      const { data: profile } = await supabase
        .from("profiles")
        .select("role")
        .eq("id", user.id)
        .maybeSingle();
      isAdmin = profile?.role === "admin";
    }
  } catch {
    // Keep public/student pages usable when the optional Supabase config is absent.
  }

  return (
    <nav aria-label="Main navigation">
      <Link href="/student">Student Dashboard</Link>
      <Link href="/learn">Learning Library</Link>
      {signedIn ? (
        <>
          <Link href="/teacher">Teacher Dashboard</Link>
          <Link href="/account">Account</Link>
          {isAdmin && <Link href="/admin">Admin Dashboard</Link>}
        </>
      ) : (
        <>
          <Link href="/login">Teacher Sign In</Link>
          <Link href="/signup">Create Teacher Account</Link>
        </>
      )}
    </nav>
  );
}
