import { redirect } from "next/navigation";
import { createClient } from "@/utils/supabase/server";
import { updateProfile } from "@/app/actions";
import { signOut } from "@/app/login/actions";
import { FeedbackToast } from "@/components/feedback-toast";
import { PendingSubmit } from "@/components/pending-submit";

type Props = { searchParams: Promise<{ notice?: string }> };

export default async function AccountPage({ searchParams }: Props) {
  const q = await searchParams;
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");
  const { data: profile } = await supabase.from("profiles").select("full_name,school_name,role").eq("id", user.id).maybeSingle();

  return (
    <main id="main" className="container narrow">
      <p className="eyebrow">Account settings · Smartboard profile</p>
      <h1>Your teacher profile</h1>
      <p>Update your display name and optional school/workspace label.</p>
      <FeedbackToast message={q.notice === "saved" ? "Your profile was saved." : q.notice === "save-error" ? "The profile could not be saved. Confirm the database setup is complete." : null} kind={q.notice === "save-error" ? "error" : "success"} />
      <section className="card">
        <form action={updateProfile}>
          <label htmlFor="profile-name">Display name</label>
          <input id="profile-name" name="full_name" defaultValue={profile?.full_name || String(user.user_metadata?.full_name || "")} maxLength={100} required />
          <label htmlFor="profile-email">Account email</label>
          <input id="profile-email" value={user.email || ""} readOnly aria-describedby="email-help" />
          <p id="email-help" className="small muted">Email changes require Supabase Auth confirmation.</p>
          <p className="small muted">Account role: <strong>{profile?.role || "teacher"}</strong>. Roles are managed by a trusted administrator.</p>
          <label htmlFor="school-name">School or workspace (optional)</label>
          <input id="school-name" name="school_name" defaultValue={profile?.school_name || ""} maxLength={140} />
          <PendingSubmit pendingLabel="Saving profile…">Save profile</PendingSubmit>
        </form>
        <form action={signOut} style={{ marginTop: 16 }}>
          <PendingSubmit pendingLabel="Signing out…">Sign out</PendingSubmit>
        </form>
      </section>
    </main>
  );
}
