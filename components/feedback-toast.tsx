"use client";

import { useEffect, useState } from "react";

type ToastKind = "error" | "success" | "info";

export function FeedbackToast({
  message,
  kind = "info",
}: {
  message?: string | null;
  kind?: ToastKind;
}) {
  const [visible, setVisible] = useState(Boolean(message));

  useEffect(() => {
    setVisible(Boolean(message));
    if (!message || kind === "error") return;
    const timeout = window.setTimeout(() => setVisible(false), 6000);
    return () => window.clearTimeout(timeout);
  }, [message, kind]);

  if (!message || !visible) return null;

  return (
    <div className={`toast toast-${kind}`} role={kind === "error" ? "alert" : "status"} aria-live={kind === "error" ? "assertive" : "polite"}>
      <strong>{kind === "error" ? "Something needs attention" : kind === "success" ? "All set" : "Notice"}</strong>
      <div>{message}</div>
      <button type="button" className="toast-dismiss" onClick={() => setVisible(false)} aria-label="Dismiss notification">×</button>
    </div>
  );
}
