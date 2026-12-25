"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    // Keep client logs limited to the framework error; never log user form data.
    console.error("Next Step Learning route error", { digest: error.digest });
  }, [error]);

  return (
    <main id="main" className="container">
      <section className="system-page" role="alert">
        <p className="system-mark" aria-hidden="true">!</p>
        <p className="eyebrow">A pause in the lesson</p>
        <h1>That didn’t go as planned.</h1>
        <p>Your work may still be safe. You can try loading the page again or return to the learning library.</p>
        <div className="actions">
          <button type="button" onClick={() => reset()}>Try again</button>
          <Link className="button secondary" href="/learn">Learning Library</Link>
        </div>
      </section>
    </main>
  );
}
