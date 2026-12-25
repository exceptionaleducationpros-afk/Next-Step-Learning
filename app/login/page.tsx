import { signIn, signInWithGoogle, signUp } from "./actions";
import { FeedbackToast } from "@/components/feedback-toast";
import { PendingSubmit } from "@/components/pending-submit";

type Props = { searchParams: Promise<{ error?: string; message?: string }> };

export default async function LoginPage({ searchParams }: Props) {
  const q = await searchParams;
  const messages: Record<string, string> = {
    missing: "Enter your name, email address, and password where requested.",
    credentials: "We could not sign you in. Check your email and password. If you just created the account, check your email for a confirmation link.",
    signup: "We could not create your account. Check that the email address is valid and try again.",
    "password-length": "Your new password must be at least 10 characters long.",
    "weak-password": "Supabase rejected that password. Choose a longer password that is not commonly used.",
    "email-unconfirmed": "Please confirm your email address using the link sent to your inbox before signing in.",
    "check-email": "If account creation succeeded, check your email for a confirmation link before signing in.",
    "signed-out": "You have signed out.",
    "signin-required": "Sign in to access the teacher workspace.",
    "backend-config": "The login service is not configured correctly. Please try again later; the site administrator needs to check Netlify environment variables.",
    "email-exists": "An account may already exist for this email. Try signing in or use the password recovery option if available.",
    "rate-limit": "Too many signup attempts or confirmation emails were requested. Wait a while and try again.",
    "signup-disabled": "New account registration is currently disabled in the authentication service.",
    "invalid-email": "Enter a valid email address.",
    "google-oauth": "Google sign-in could not start. Check that Google is enabled in Supabase Auth and the redirect URLs are configured.",
    "oauth-callback": "Google sign-in could not be completed. Please try again.",
    "admin-required": "This account does not have administrator access.",
  };
  const toastMessage = q.error ? (messages[q.error] || "Something went wrong. Please try again.") : q.message ? (messages[q.message] || "Request complete.") : null;
  const toastKind = q.error ? "error" : "success";

  return (
    <main id="main" className="container">
      <FeedbackToast message={toastMessage} kind={toastKind} />
      <section className="auth-card">
        <p className="eyebrow">Teacher access · Sketchboard sign-in</p>
        <h1>Welcome back.</h1>
        <p>Sign in to manage your classes and assignments. New teachers can create an account below.</p>
        <form action={signInWithGoogle}>
          <input type="hidden" name="next" value="/teacher" />
          <PendingSubmit className="provider-button" pendingLabel="Opening Google…">Continue with Google ↗</PendingSubmit>
        </form>
        <div className="auth-divider" aria-hidden="true"><span>or use email</span></div>
        <h2>Sign in</h2>
        <form action={signIn}>
          <label htmlFor="email">Email address</label>
          <input id="email" name="email" type="email" autoComplete="email" required />
          <label htmlFor="password">Password</label>
          <input id="password" name="password" type="password" autoComplete="current-password" required />
          <PendingSubmit pendingLabel="Signing in…">Sign in securely</PendingSubmit>
        </form>
        <hr style={{ margin: "28px 0", border: 0, borderTop: "1px dashed var(--line)" }} />
        <h2>Create a teacher account</h2>
        <form action={signUp}>
          <input type="hidden" name="return_to" value="/login" />
          <label htmlFor="full_name">Your name</label>
          <input id="full_name" name="full_name" autoComplete="name" required maxLength={100} />
          <label htmlFor="new_email">Email address</label>
          <input id="new_email" name="email" type="email" autoComplete="email" required />
          <label htmlFor="new_password">Password (10+ characters)</label>
          <input id="new_password" name="password" type="password" autoComplete="new-password" minLength={10} required aria-describedby="new-password-help" />
          <p id="new-password-help" className="small muted">Use at least 10 characters for a new account. Your existing password is not subject to this sign-in form check.</p>
          <PendingSubmit pendingLabel="Creating account…">Create account</PendingSubmit>
        </form>
        <p className="small muted">If email confirmation is enabled in Supabase, confirm your email before signing in.</p>
      </section>
    </main>
  );
}
