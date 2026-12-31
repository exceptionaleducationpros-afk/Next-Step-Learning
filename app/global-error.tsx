"use client";

import "./globals.css";

export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html lang="en">
      <body>
        <main className="container">
          <section className="system-page" role="alert">
            <p className="system-mark" aria-hidden="true">!</p>
            <p className="eyebrow">The board needs a reset</p>
            <h1>We hit an unexpected error.</h1>
            <p>Refresh this view and try again. If the issue continues, return later.</p>
            <button type="button" onClick={() => reset()}>Try again</button>
          </section>
        </main>
      </body>
    </html>
  );
}
