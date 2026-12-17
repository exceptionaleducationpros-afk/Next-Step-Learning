import Link from "next/link";
import { signUp } from "@/app/login/actions";

type Props = { searchParams: Promise<{ error?: string; message?: string }> };

export default async function TeacherSignupPage({ searchParams }: Props) {
  const query = await searchParams;
  const errorMessage = query.error === "signup"
    ? "We couldn't create your account. Check your details and try again. Use a valid email and a password with at least 10 characters."
    : query.error === "missing"
      ? "Complete all required fields."
      : null;

  return (
    <main id="main" className="container">
      <section className="auth-card">
        <p className="eyebrow">Teacher access · Open registration</p>
        <h1>Create your teacher account.</h1>
        <p>Join Next Step Learning to organize your classes and assignments. Anyone can register; no invitation or school code is required.</p>
        {errorMessage && <p className="error" role="alert">{errorMessage}</p>}
        {query.message === "check-email" && <p className="success" role="status">Check your email for a confirmation link before signing in.</p>}
        <form action={signUp}>
          <label htmlFor="full_name">Your name</label>
          <input id="full_name" name="full_name" autoComplete="name" required maxLength={100} />
          <label htmlFor="email">Email address</label>
          <input id="email" name="email" type="email" autoComplete="email" required />
          <label htmlFor="password">Create a password</label>
          <input id="password" name="password" type="password" autoComplete="new-password" minLength={10} required aria-describedby="password-help" />
          <p id="password-help" className="small muted">Use at least 10 characters. Never reuse a password from another account.</p>
          <button type="submit">Create teacher account</button>
        </form>
        <p className="small muted">By creating an account, you agree to use classroom information thoughtfully and follow your school's data policies.</p>
        <p>Already have an account? <Link href="/login">Sign in</Link>.</p>
      </section>
    </main>
  );
}
