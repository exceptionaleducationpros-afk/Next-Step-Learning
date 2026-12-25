export default function Loading() {
  return (
    <main id="main" className="container" aria-busy="true" aria-live="polite">
      <p className="eyebrow">Getting the board ready</p>
      <div className="skeleton skeleton-title" aria-hidden="true" />
      <div className="skeleton skeleton-line" aria-hidden="true" />
      <div className="grid" aria-hidden="true">
        <div className="skeleton-card"><div className="skeleton skeleton-line" /><div className="skeleton skeleton-line" /><div className="skeleton skeleton-line" /></div>
        <div className="skeleton-card"><div className="skeleton skeleton-line" /><div className="skeleton skeleton-line" /><div className="skeleton skeleton-line" /></div>
        <div className="skeleton-card"><div className="skeleton skeleton-line" /><div className="skeleton skeleton-line" /><div className="skeleton skeleton-line" /></div>
      </div>
      <p className="muted">Loading your next step…</p>
    </main>
  );
}
