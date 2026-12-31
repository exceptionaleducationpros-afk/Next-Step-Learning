import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main" className="container">
      <section className="system-page">
        <p className="system-mark" aria-hidden="true">404 · Oops!</p>
        <p className="eyebrow">Wrong side of the board</p>
        <h1>We couldn’t find that page.</h1>
        <p>The link may be old, or the page may have moved. Let’s get you back to a useful next step.</p>
        <div className="actions">
          <Link className="button" href="/">Back to the home board</Link>
          <Link className="button secondary" href="/learn">Browse lessons</Link>
        </div>
      </section>
    </main>
  );
}
