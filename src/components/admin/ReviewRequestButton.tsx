"use client";

import { useState, useTransition } from "react";
import { sendReviewRequest } from "@/app/admin/actions";

/**
 * One tap texts the customer the Google review link. Shows when the last
 * request went out, so nobody gets asked twice by accident, and swaps to
 * "Send Again" after the first one.
 */
export default function ReviewRequestButton({
  contactId,
  lastSentAt,
  blocked,
}: {
  contactId: string;
  lastSentAt: string | null;
  /** Why a text can't go out ("No Phone", "Opted Out"); null when it can. */
  blocked: string | null;
}) {
  const [sentAt, setSentAt] = useState<string | null>(lastSentAt);
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  if (blocked) {
    return <span className="gladmin-review-note muted">{blocked}</span>;
  }

  const send = () => {
    if (pending) return;
    setError(null);
    startTransition(async () => {
      try {
        const res = await sendReviewRequest(contactId);
        if (res.ok) setSentAt(res.sentAt ?? new Date().toISOString());
        else setError(res.message);
      } catch {
        setError("Something went wrong. Try again.");
      }
    });
  };

  return (
    <div className="gladmin-review">
      <button
        type="button"
        onClick={send}
        disabled={pending}
        className={`gladmin-chip${sentAt ? "" : " primary"}`}
        aria-busy={pending}
      >
        <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 3l2.6 5.6 6.1.7-4.5 4.2 1.2 6-5.4-3-5.4 3 1.2-6-4.5-4.2 6.1-.7z" />
        </svg>
        {pending ? "Sending…" : sentAt ? "Send Again" : "Send Review Request"}
      </button>
      {error ? (
        <span className="gladmin-review-note error">{error}</span>
      ) : sentAt ? (
        <span className="gladmin-review-note sent">Sent {sentLabel(sentAt)}</span>
      ) : null}
    </div>
  );
}

function sentLabel(iso: string): string {
  const tz = "America/Los_Angeles";
  const day = (d: Date) => d.toLocaleDateString("en-US", { timeZone: tz });
  const d = new Date(iso);
  if (day(d) === day(new Date())) return "Today";
  return d.toLocaleDateString("en-US", { timeZone: tz, month: "short", day: "numeric" });
}
