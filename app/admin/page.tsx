import { redirect } from "next/navigation";
import { createClient } from "@/utils/supabase/server";
import { createAdminClient } from "@/utils/supabase/admin";
import { updateUserRole } from "./actions";
import { FeedbackToast } from "@/components/feedback-toast";
import { PendingSubmit } from "@/components/pending-submit";

type Props = { searchParams: Promise<{ notice?: string }> };
type ProfileRow = {
  id: string;
  full_name: string | null;
  school_name: string | null;
  role: "teacher" | "admin";
  created_at: string;
};

const noticeMessages: Record<string, string> = {
  saved: "Account role updated.",
  "save-error": "The role could not be updated. Check the server configuration and database policies.",
  "admin-config": "Admin management is not configured. A site administrator must add the server-only SUPABASE_SERVICE_ROLE_KEY in Netlify.",
  "invalid-role": "Choose a valid role and try again.",
  "self-role": "You cannot change your own role from this page.",
};

export default async function AdminPage({ searchParams }: Props) {
  const query = await searchParams;
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) redirect("/login?message=signin-required");

  const { data: currentProfile, error: profileError } = await supabase
    .from("profiles")
    .select("role,full_name")
    .eq("id", user.id)
    .maybeSingle();

  if (profileError || currentProfile?.role !== "admin") {
    redirect("/login?error=admin-required");
  }

  let profiles: ProfileRow[] = [];
  let setupMissing = false;
  let listFailed = false;

  try {
    const adminClient = createAdminClient();
    const { data, error } = await adminClient
      .from("profiles")
      .select("id,full_name,school_name,role,created_at")
      .order("created_at", { ascending: false })
      .limit(500);
    if (error) listFailed = true;
    else profiles = (data || []) as ProfileRow[];
  } catch {
    setupMissing = true;
  }

  return (
    <main id="main" className="container">
      <section className="hero">
        <p className="eyebrow">Restricted workspace · Administrator role verified</p>
        <h1>Account administration.</h1>
        <p>Review profile records and manage teacher/admin roles. This page does not display classroom or student activity records.</p>
      </section>

      {query.notice && (
        <FeedbackToast
          message={noticeMessages[query.notice] || "Review the account settings."}
          kind={["save-error", "admin-config", "invalid-role", "self-role"].includes(query.notice) ? "error" : "success"}
        />
      )}

      <section className="section-title">
        <p className="eyebrow">01 · Account access</p>
        <h2>Profiles and roles</h2>
        <p className="muted">Showing up to 500 profile records. New accounts default to the teacher role. Promote an account only when you have verified that it should have administrative access.</p>

        {setupMissing ? (
          <div className="card">
            <h3>Complete server configuration</h3>
            <p>Role management requires the server-only <code>SUPABASE_SERVICE_ROLE_KEY</code> environment variable in Netlify. Never name it with a <code>NEXT_PUBLIC_</code> prefix, put it in client code, or share it in chat.</p>
          </div>
        ) : listFailed ? (
          <div className="error" role="alert">The profiles list could not be loaded. Check that the role migration has been applied and the Supabase project is configured correctly.</div>
        ) : (
          <div className="table-scroll" role="region" aria-label="Account profiles and roles" tabIndex={0}>
            <table>
              <caption>Account profiles ({profiles.length})</caption>
              <thead>
                <tr><th scope="col">Profile</th><th scope="col">School/workspace</th><th scope="col">Role</th><th scope="col">Access</th></tr>
              </thead>
              <tbody>
                {profiles.map((profile) => (
                  <tr key={profile.id}>
                    <td>
                      <strong>{profile.full_name || "Unnamed account"}</strong>
                      <div className="small muted" title={profile.id}>ID: {profile.id.slice(0, 8)}…</div>
                      {profile.id === user.id && <span className="small">Your account</span>}
                    </td>
                    <td>{profile.school_name || "—"}</td>
                    <td>{profile.role}</td>
                    <td>
                      {profile.id === user.id ? (
                        <span className="small muted">Self changes disabled</span>
                      ) : (
                        <form action={updateUserRole} className="inline-form">
                          <input type="hidden" name="user_id" value={profile.id} />
                          <label className="visually-hidden" htmlFor={`role-${profile.id}`}>Role for {profile.full_name || "unnamed account"}</label>
                          <select id={`role-${profile.id}`} name="role" defaultValue={profile.role}>
                            <option value="teacher">Teacher</option>
                            <option value="admin">Admin</option>
                          </select>
                          <PendingSubmit pendingLabel="Saving…">Save role</PendingSubmit>
                        </form>
                      )}
                    </td>
                  </tr>
                ))}
                {profiles.length === 0 && <tr><td colSpan={4}>No profiles found yet. New profiles are created automatically when Supabase creates an auth user, once the trigger is installed.</td></tr>}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <section className="card section-title">
        <p className="eyebrow">Security notes</p>
        <h3>How access is protected</h3>
        <ul>
          <li>This route checks the signed-in user's profile role on the server.</li>
          <li>Role changes use a server-only service key and repeat the admin check inside the server action.</li>
          <li>Users cannot promote themselves through the normal profile form.</li>
          <li>Row Level Security remains enabled for teacher-owned content.</li>
        </ul>
      </section>
    </main>
  );
}
