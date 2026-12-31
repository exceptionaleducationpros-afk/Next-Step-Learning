import Link from "next/link";

export default function HomePage() {
  return (
    <main id="main" className="container">
      <section className="hero">
        <div className="doodle" aria-hidden="true">✦ ◡ ✎ ✦</div>
        <div className="kidcore-sticker-row" aria-label="Explore, create, and grow">
          <span className="kidcore-sticker">THINK BIG ✦</span>
          <span className="kidcore-sticker">MAKE STUFF</span>
          <span className="kidcore-sticker">GROW MODE</span>
          <span className="kidcore-sticker">TRY AGAIN!</span>
        </div>
        <p className="eyebrow">A learning studio for grades 7–12</p>
        <h1>Find your next learning step.</h1>
        <p>Check what feels solid, discover a skill to strengthen, and get a simple plan for what to practice next. No labels. No pressure. Just a place to begin.</p>
        <div className="actions">
          <Link className="button" href="/student">Open the Student Dashboard</Link>
          <Link className="button secondary" href="/learn">Explore the Learning Library</Link>
          <Link className="button secondary" href="/login">Teacher sign in</Link>
        </div>
      </section>
      <section className="grid" aria-label="Ways to use Next Step Learning">
        <article className="card">
          <p className="eyebrow">For learners</p>
          <h2>Start with a skills check</h2>
          <p>Try a short diagnostic, see which sample skills feel strong, and get targeted lesson recommendations.</p>
          <Link href="/student">Check my starting point →</Link>
        </article>
        <article className="card">
          <p className="eyebrow">For educators</p>
          <h2>Plan with purpose</h2>
          <p>Teachers can sign in to manage their own classes, lesson assignments, and learning activity.</p>
          <Link href="/login">Teacher sign in →</Link>
        </article>
        <article className="card">
          <p className="eyebrow">A supportive space</p>
          <h2>Learn without labels</h2>
          <p>Your diagnostic is a practice snapshot, not a grade or a judgment. Take it at your pace and try again whenever you want.</p>
          <Link href="/privacy">Read about data use →</Link>
        </article>
      </section>
    </main>
  );
}
