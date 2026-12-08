"use client";

import { useRef, useState, useTransition } from "react";
import { saveReviewTemplate } from "@/app/admin/actions";
import {
  DEFAULT_REVIEW_TEMPLATE,
  FIRST_NAME_TAG,
  REVIEW_LINK_TAG,
  REVIEW_TEMPLATE_MAX,
  renderReviewMessage,
  smsSegments,
  validateReviewTemplate,
} from "@/lib/review-template";

/**
 * Edit the text customers get from "Send Review Request". The preview below
 * runs the same fill-in logic the server uses, so what you see is what sends.
 */
export default function ReviewTemplateEditor({ initial, reviewUrl }: { initial: string; reviewUrl: string }) {
  const [text, setText] = useState(initial);
  const [saved, setSaved] = useState(initial);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [pending, startTransition] = useTransition();
  const ref = useRef<HTMLTextAreaElement>(null);

  const problem = validateReviewTemplate(text);
  const preview = renderReviewMessage(text || " ", "Maria", reviewUrl);
  const segments = smsSegments(preview);
  const dirty = text.trim() !== saved.trim();

  // Drops a tag in at the cursor so nobody has to type the braces.
  const insert = (tag: string) => {
    const el = ref.current;
    const start = el?.selectionStart ?? text.length;
    const end = el?.selectionEnd ?? text.length;
    const next = text.slice(0, start) + tag + text.slice(end);
    setText(next);
    setMsg(null);
    requestAnimationFrame(() => {
      el?.focus();
      el?.setSelectionRange(start + tag.length, start + tag.length);
    });
  };

  const save = () => {
    if (problem || pending) return;
    startTransition(async () => {
      const res = await saveReviewTemplate(text);
      setMsg({ ok: res.ok, text: res.message });
      if (res.ok) setSaved(text.trim());
    });
  };

  return (
    <div className="gladmin-review-editor">
      <label htmlFor="review-text" className="gladmin-field-label">Message</label>
      <textarea
        id="review-text"
        ref={ref}
        className="gladmin-textarea"
        rows={5}
        maxLength={REVIEW_TEMPLATE_MAX}
        value={text}
        onChange={(e) => { setText(e.target.value); setMsg(null); }}
      />

      <div className="gladmin-review-tags">
        <span>Insert:</span>
        <button type="button" className="gladmin-pill" onClick={() => insert(FIRST_NAME_TAG)}>First Name</button>
        <button type="button" className="gladmin-pill" onClick={() => insert(REVIEW_LINK_TAG)}>Review Link</button>
        <span className="gladmin-review-count">
          {preview.length} characters &middot; {segments} text{segments === 1 ? "" : "s"}
        </span>
      </div>

      <div className="gladmin-field-label" style={{ marginTop: 14 }}>Preview</div>
      <div className="gladmin-review-preview">{preview}</div>
      <p className="gladmin-review-help">
        Customers with no first name on file see &ldquo;there&rdquo; instead. &ldquo;Reply STOP to opt out.&rdquo; is
        added automatically if you remove it, since every customer text needs it.
      </p>

      {problem && <div className="gladmin-review-note error" style={{ marginTop: 10 }}>{problem}</div>}
      {msg && !problem && (
        <div className={`gladmin-review-note ${msg.ok ? "sent" : "error"}`} style={{ marginTop: 10 }}>{msg.text}</div>
      )}

      <div className="gladmin-actions" style={{ marginTop: 14 }}>
        <button type="button" className="gladmin-btn" onClick={save} disabled={!!problem || pending || !dirty}>
          {pending ? "Saving…" : dirty ? "Save Message" : "Saved"}
        </button>
        <button
          type="button"
          className="gladmin-btn-ghost"
          onClick={() => { setText(DEFAULT_REVIEW_TEMPLATE); setMsg(null); }}
          disabled={text.trim() === DEFAULT_REVIEW_TEMPLATE}
        >
          Reset To Default
        </button>
      </div>
    </div>
  );
}
