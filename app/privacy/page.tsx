import Link from "next/link";

export default function PrivacyPage() {
  return (
    <main id="main" className="container narrow">
      <p className="eyebrow">Privacy &amp; data use</p>
      <h1>Use classroom data thoughtfully.</h1>
      <p>Teacher account records are intended for instructional planning. Supabase authentication and Row Level Security are designed to separate each teacher's records. The site owner still needs to test the configured project and review applicable school requirements before using real student records.</p>
      <section className="card">
        <h2>Good practices</h2>
        <ul>
          <li>Store only information needed for an instructional purpose.</li>
          <li>Prefer approved student IDs or minimal labels over full names.</li>
          <li>Do not enter sensitive details into optional notes.</li>
          <li>Follow district policies and applicable student privacy requirements.</li>
          <li>Review access, retention, and deletion processes with your school before using real student records.</li>
        </ul>
        <h2>Website analytics</h2>
        <p>Umami analytics is disabled unless the site owner configures its website ID and script URL. If tracking is enabled, update this disclosure to reflect the actual analytics configuration and any consent or organizational requirements.</p>
        <p><strong>Important:</strong> This starter does not claim FERPA compliance or replace district approval, a security review, or accessibility testing.</p>
        <Link href="/teacher">Teacher dashboard</Link>
      </section>
    </main>
  );
}
