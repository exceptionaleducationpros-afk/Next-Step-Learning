import Link from "next/link";
import { signInWithGoogle, signUp } from "@/app/login/actions";
import { FeedbackToast } from "@/components/feedback-toast";
import { PendingSubmit } from "@/components/pending-submit";

type Props = { searchParams: Promise<{ error?: string; message?: string }> };

const messages: Record<string, string> = {
  signup: "We couldn't create your account. Check your details and try again.",
  missing: "Complete all required fields.",
  "password-length": "Use a password with at least 10 characters.",
  "weak-password": "Choose a longer password that is not commonly used.",
  "email-exists": "An account may already exist for this email. Try signing in instead.",
  "rate-limit": "Too many attempts were made. Wait a while and try again.",
  "signup-disabled": "New account registration is disabled in Supabase Auth.",
  "invalid-email": "Enter a valid email address.",
  "backend-config": "The login service is not configured. The site administrator needs to check Netlify environment variables.",
  "google-oauth": "Google sign-in could not start. Check the Supabase Google provider and redirect URLs.",
  "oauth-callback": "Google sign-in could not be completed. Please try again.",
};

export default async function TeacherSignupPage({ searchParams }: Props) {
  const query = await searchParams;
  const toastMessage = query.error
    ? messages[query.error] || "Something went wrong. Please try again."
    : query.message === "check-email"
      ? "Check your email for a confirmation link before signing in."
      : null;

  return (
    <main id="main" className="container">
      <FeedbackToast message={toastMessage} kind={query.error ? "error" : "success"} />
      <section className="auth-card">
        <p className="eyebrow">Teacher access · Open registration</p>
        <h1>Create your teacher account.</h1>
        <p>Join Next Step Learning to organize your classes and assignments. Anyone can register; no invitation or school code is required.</p>
        <form action={signInWithGoogle}>
          <input type="hidden" name="next" value="/teacher" />
          <PendingSubmit className="provider-button" pendingLabel="Opening Google…">Continue with Google ↗</PendingSubmit>
        </form>
        <div className="auth-divider" aria-hidden="true"><span>or create an account with email</span></div>
        <form action={signUp}>
          <input type="hidden" name="return_to" value="/signup" />
          <label htmlFor="full_name">Your name</label>
          <input id="full_name" name="full_name" autoComplete="name" required maxLength={100} />
          <label htmlFor="email">Email address</label>
          <input id="email" name="email" type="email" autoComplete="email" required />
          <label htmlFor="password">Create a password</label>
          <input id="password" name="password" type="password" autoComplete="new-password" minLength={10} required aria-describedby="password-help" />
          <p id="password-help" className="small muted">Use at least 10 characters. Never reuse a password from another account.</p>
          <PendingSubmit pendingLabel="Creating account…">Create teacher account</PendingSubmit>
        </form>
        <p className="small muted">By creating an account, you agree to use classroom information thoughtfully and follow your school's data policies.</p>
        <p>Already have an account? <Link href="/login">Sign in</Link>.</p>
      </section>
    </main>
  );
}
