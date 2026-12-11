"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { track } from "@vercel/analytics";
import { SITE } from "@/data/site";
import { services } from "@/data/services";

// Site-wide conversion layer, same pattern as the Reliable Solutions site:
//  - phones: a sticky Call / Free Estimate bar once the visitor scrolls
//  - desktop: a small floating estimate card once the visitor scrolls
//  - a quick estimate pop-up (name, phone, service) that any /estimate link
//    in the page body opens, so nobody has to leave the page they are on
//  - desktop exit intent: the same pop-up, once a week, never after a lead
// Leads go to the same /api/estimate endpoint as the full form, so they land
// in the CRM and fire the same text notifications.

const EXIT_KEY = "gl_exit_popup_seen";
const LEAD_KEY = "gl_lead_submitted";
const EXIT_COOLDOWN = 7 * 24 * 60 * 60 * 1000;
const LEAD_QUIET = 30 * 24 * 60 * 60 * 1000;

const CONSENT_TEXT =
  "Text me about my estimate at this number. Message and data rates may apply. Message frequency varies. Reply STOP to opt out or HELP for help.";

const readStore = (k: string) => {
  try {
    return Number(localStorage.getItem(k)) || 0;
  } catch {
    return 0;
  }
};
const writeStore = (k: string) => {
  try {
    localStorage.setItem(k, String(Date.now()));
  } catch {
    /* private mode: the pop-up just shows again next time */
  }
};

// Opens the pop-up from anywhere: openEstimate({ source: "Hero" })
export function openEstimate(detail: { source?: string } = {}) {
  if (typeof window !== "undefined") window.dispatchEvent(new CustomEvent("gl-open-estimate", { detail }));
}

const PhoneIcon = ({ className = "h-5 w-5" }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
  </svg>
);
const ClipboardIcon = ({ className = "h-5 w-5" }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
  </svg>
);

type Modal = { mode: "estimate" | "exit"; source: string } | null;

export default function SiteConversion() {
  const pathname = usePathname() || "/";
  const hidden = pathname.startsWith("/admin") || pathname.startsWith("/thank-you");
  const onEstimatePage = pathname.startsWith("/estimate");

  const [modal, setModal] = useState<Modal>(null);
  const [scrolled, setScrolled] = useState(false);
  const [typing, setTyping] = useState(false);
  const [leadSent, setLeadSent] = useState(false);

  const pageService = services.find((s) => pathname.startsWith(`/services/${s.slug}`))?.slug ?? "";

  const open = useCallback((source = "Other", mode: "estimate" | "exit" = "estimate") => {
    setModal((m) => m ?? { mode, source });
    track("estimate_popup_open", { source, mode });
  }, []);

  useEffect(() => {
    if (hidden) return;
    setLeadSent(Date.now() - readStore(LEAD_KEY) < LEAD_QUIET);

    const onScroll = () => setScrolled(window.scrollY > 320);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const onOpen = (e: Event) => open((e as CustomEvent).detail?.source || "Button");
    window.addEventListener("gl-open-estimate", onOpen);

    // Hide the sticky bar while someone types so it never covers a field.
    const onFocusIn = (e: FocusEvent) => {
      const t = e.target as HTMLElement | null;
      if (t?.matches?.("input, textarea")) setTyping(true);
    };
    const onFocusOut = () => setTyping(false);
    document.addEventListener("focusin", onFocusIn);
    document.addEventListener("focusout", onFocusOut);

    // Estimate buttons in the page body open the pop-up instead of leaving the
    // page. The site header, mobile menu and footer still go to the full form,
    // and any link marked data-no-estimate-modal always navigates. (Page hero
    // banners are <header> elements too, so match the site header by class.)
    const onClick = (e: MouseEvent) => {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
      if (onEstimatePage) return;
      const a = (e.target as HTMLElement | null)?.closest?.("a");
      if (!a) return;
      const href = a.getAttribute("href") || "";
      if (!/^\/estimate\/?$/.test(href)) return;
      if (a.closest(".gl-header, footer, [data-no-estimate-modal]")) return;
      // Capture phase, so it runs before Next.js Link navigation.
      e.preventDefault();
      e.stopPropagation();
      open((a.textContent || "Estimate Button").trim().slice(0, 40));
    };
    document.addEventListener("click", onClick, true);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("gl-open-estimate", onOpen);
      document.removeEventListener("focusin", onFocusIn);
      document.removeEventListener("focusout", onFocusOut);
      document.removeEventListener("click", onClick, true);
    };
  }, [hidden, onEstimatePage, open]);

  // Exit intent: desktop only (Google penalizes full-screen pop-ups on
  // phones), at most once a week, never for someone who already sent a
  // request, never on the estimate page, and not in the first 8 seconds.
  useEffect(() => {
    if (hidden || onEstimatePage) return;
    if (!window.matchMedia("(min-width: 1024px) and (pointer: fine)").matches) return;
    const armedAt = Date.now();
    const onLeave = (e: MouseEvent) => {
      if (e.clientY > 0 || e.relatedTarget) return;
      if (Date.now() - armedAt < 8000) return;
      if (Date.now() - readStore(EXIT_KEY) < EXIT_COOLDOWN) return;
      if (Date.now() - readStore(LEAD_KEY) < LEAD_QUIET) return;
      writeStore(EXIT_KEY);
      open("Exit Intent", "exit");
    };
    document.addEventListener("mouseout", onLeave);
    return () => document.removeEventListener("mouseout", onLeave);
  }, [hidden, onEstimatePage, pathname, open]);

  // Lock page scroll behind the pop-up, close on Escape.
  useEffect(() => {
    if (!modal) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setModal(null);
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
    };
  }, [modal]);

  if (hidden) return null;

  const isExit = modal?.mode === "exit";
  const barShown = (scrolled || onEstimatePage) && !typing && !modal;

  return (
    <>
      {/* Room at the bottom of every page so the sticky bar never covers the footer. */}
      <div className="h-[76px] bg-black md:hidden" aria-hidden="true" />

      {/* Phones: sticky Call + Free Estimate bar, in the thumb zone. */}
      <div
        className={`fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white/95 px-3 pt-2.5 shadow-[0_-6px_20px_rgba(0,0,0,0.08)] backdrop-blur transition-transform duration-300 md:hidden ${
          barShown ? "translate-y-0" : "translate-y-full"
        }`}
        style={{ paddingBottom: "max(0.625rem, env(safe-area-inset-bottom))" }}
      >
        <div className="grid grid-cols-2 gap-2.5">
          <a
            href={`tel:${SITE.phoneE164}`}
            onClick={() => track("call_click", { source: "Sticky Bar" })}
            className="flex items-center justify-center gap-2 rounded-xl border border-lime bg-lime/15 py-3.5 font-bold text-forest active:scale-[0.98]"
          >
            <PhoneIcon /> Call Now
          </a>
          {onEstimatePage ? (
            <a
              href="#estimate-form"
              className="flex items-center justify-center gap-2 rounded-xl bg-green py-3.5 font-bold text-white active:scale-[0.98]"
            >
              <ClipboardIcon /> Free Estimate
            </a>
          ) : (
            <button
              type="button"
              onClick={() => open("Sticky Bar")}
              className="flex items-center justify-center gap-2 rounded-xl bg-green py-3.5 font-bold text-white active:scale-[0.98]"
            >
              <ClipboardIcon /> Free Estimate
            </button>
          )}
        </div>
      </div>

      {/* Desktop: floating estimate card once the visitor scrolls past the top. */}
      {!onEstimatePage && !leadSent && (
        <div
          className={`fixed bottom-5 right-5 z-40 hidden transition-all duration-300 md:block ${
            scrolled && !modal ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
          }`}
        >
          <div className="flex items-center gap-3 rounded-2xl border border-line bg-white p-3 shadow-2xl">
            <div className="px-1">
              <p className="text-sm font-bold leading-tight text-ink">Free Lawn Care Quote</p>
              <p className="mt-0.5 text-xs text-mute-l">Usually back the same day</p>
            </div>
            <a
              href={`tel:${SITE.phoneE164}`}
              onClick={() => track("call_click", { source: "Floating Card" })}
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-lime bg-lime/15 text-forest hover:bg-lime/30"
              aria-label={`Call ${SITE.phoneDisplay}`}
            >
              <PhoneIcon />
            </a>
            <button
              type="button"
              onClick={() => open("Floating Card")}
              className="h-11 rounded-xl bg-green px-4 font-bold text-white hover:bg-green-h"
            >
              Get My Quote
            </button>
          </div>
        </div>
      )}

      {/* Quick estimate pop-up (also used for exit intent). Bottom sheet on phones. */}
      {modal && (
        <div
          className="fixed inset-0 z-[200] flex items-end justify-center bg-black/60 backdrop-blur-sm sm:items-center sm:p-4"
          onClick={() => setModal(null)}
        >
          <div
            className="relative max-h-[92vh] w-full overflow-y-auto rounded-t-3xl bg-white shadow-2xl sm:max-w-lg sm:rounded-2xl"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="gl-estimate-title"
          >
            <div className="relative rounded-t-3xl bg-forest px-5 pb-5 pt-6 text-white sm:rounded-t-2xl sm:px-7">
              <button
                type="button"
                onClick={() => setModal(null)}
                className="absolute right-3.5 top-3.5 flex h-9 w-9 items-center justify-center rounded-full bg-white/15 hover:bg-white/25"
                aria-label="Close"
              >
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
              <h2 id="gl-estimate-title" className="h3 pr-10 text-white [text-wrap:balance]">
                {isExit ? "Before You Go, Get A Free Quote" : "Get Your Free Lawn Care Quote"}
              </h2>
              <p className="mt-1.5 text-sm text-white/85 [text-wrap:pretty]">
                {isExit
                  ? "Tell us what your yard needs and Jaydin will text you a price, usually the same day. No obligation."
                  : "Name, number and what you need. Jaydin will text or call with a price, usually the same day."}
              </p>
              <div className="mt-4 grid grid-cols-3 gap-2 text-center text-[11px] font-semibold">
                <span className="rounded-lg bg-white/10 px-2 py-1.5">Free Quote</span>
                <span className="rounded-lg bg-white/10 px-2 py-1.5">Licensed &amp; Insured</span>
                <span className="rounded-lg bg-white/10 px-2 py-1.5">Based In {SITE.baseCity}</span>
              </div>
            </div>
            <div className="px-5 py-5 sm:px-7">
              <QuickEstimateForm
                defaultService={pageService}
                source={modal.source}
                isExit={isExit}
                onSent={() => {
                  writeStore(LEAD_KEY);
                  setLeadSent(true);
                }}
              />
              <a
                href={`tel:${SITE.phoneE164}`}
                onClick={() => track("call_click", { source: "Pop-up" })}
                className="mt-4 flex items-center justify-center gap-2 text-sm font-semibold text-green hover:underline"
              >
                <PhoneIcon className="h-4 w-4" /> Rather Talk? Call Or Text {SITE.phoneDisplay}
              </a>
              <p className="mt-2 text-center text-xs text-mute-l">
                Want to send photos?{" "}
                <Link
                  href="/estimate"
                  data-no-estimate-modal
                  onClick={() => setModal(null)}
                  className="font-semibold text-green underline underline-offset-2"
                >
                  Use The Full Estimate Form
                </Link>
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

// The six most-requested services as one-tap chips, plus whatever service
// page the visitor is on if it is not one of them, plus "Something Else".
function chipServices(defaultService: string) {
  const base = services.filter((s) => s.homepage).map((s) => ({ slug: s.slug, name: s.name }));
  const page = services.find((s) => s.slug === defaultService);
  const list = page && !base.some((b) => b.slug === page.slug) ? [{ slug: page.slug, name: page.name }, ...base] : base;
  return [...list, { slug: "other", name: "Something Else" }];
}

function QuickEstimateForm({
  defaultService,
  source,
  isExit,
  onSent,
}: {
  defaultService: string;
  source: string;
  isExit: boolean;
  onSent: () => void;
}) {
  const router = useRouter();
  const [picked, setPicked] = useState<string[]>(defaultService ? [defaultService] : []);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [zip, setZip] = useState("");
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sending, setSending] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const startedAt = useRef(Date.now());
  const honeypot = useRef<HTMLInputElement>(null);
  const turnstileToken = useRef("");
  const turnstileDiv = useRef<HTMLDivElement>(null);
  const chips = chipServices(defaultService);

  // Cloudflare Turnstile (invisible), only when the site key is configured,
  // matching the full estimate form so the API accepts both.
  useEffect(() => {
    const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
    if (!siteKey || !turnstileDiv.current) return;
    const w = window as unknown as { turnstile?: { render: (el: Element, opts: object) => void } };
    const render = () =>
      w.turnstile?.render(turnstileDiv.current as Element, {
        sitekey: siteKey,
        size: "invisible",
        callback: (token: string) => {
          turnstileToken.current = token;
        },
      });
    if (w.turnstile) {
      render();
      return;
    }
    const s = document.createElement("script");
    s.src = "https://challenges.cloudflare.com/turnstile/v0/api.js";
    s.async = true;
    s.onload = render;
    document.head.appendChild(s);
  }, []);

  function toggle(slug: string) {
    setPicked((p) => (p.includes(slug) ? p.filter((x) => x !== slug) : [...p, slug]));
    setErrors((e) => ({ ...e, services: "" }));
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (picked.length === 0) errs.services = "Pick at least one so we know what to price.";
    if (!name.trim()) errs.name = "Enter your name.";
    if (phone.replace(/\D/g, "").length < 10) errs.phone = "Enter a ten-digit phone number.";
    if (!/^\d{5}$/.test(zip.trim())) errs.zip = "Enter your five-digit ZIP code.";
    setErrors(errs);
    if (Object.values(errs).some(Boolean)) return;

    // The API rejects anything sent in under 3 seconds as a bot. A real
    // person filling this out quickly can hit that, so wait out the gap.
    const wait = 3200 - (Date.now() - startedAt.current);
    setSending(true);
    setSubmitError("");
    if (wait > 0) await new Promise((r) => setTimeout(r, wait));

    try {
      const res = await fetch("/api/estimate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          services: picked,
          name: name.trim(),
          phone,
          zip: zip.trim(),
          address: "",
          city: "",
          email: "",
          notes: `Sent from the quick quote pop-up (${isExit ? "exit pop-up" : source}) on ${window.location.pathname}.`,
          smsConsent: consent,
          consentText: consent ? CONSENT_TEXT : null,
          photoPaths: [],
          turnstileToken: turnstileToken.current,
          honeypot: honeypot.current?.value ?? "",
          elapsedMs: Date.now() - startedAt.current,
          utm: Object.fromEntries(
            ["utm_source", "utm_medium", "utm_campaign"]
              .map((k) => [k, new URLSearchParams(window.location.search).get(k)])
              .filter(([, v]) => v)
          ),
        }),
      });
      if (!res.ok) {
        const j = await res.json().catch(() => null);
        throw new Error(j?.error ?? "");
      }
      track("estimate_popup_submit", { source: isExit ? "Exit Intent" : source });
      onSent();
      router.push("/thank-you");
    } catch (err) {
      setSubmitError(
        err instanceof Error && err.message
          ? err.message
          : `Something went wrong sending your request. Call or text us instead: ${SITE.phoneDisplay}.`
      );
      setSending(false);
    }
  }

  const field =
    "w-full rounded-lg border-[1.5px] border-line bg-white px-3.5 py-3 text-[16px] text-ink outline-none focus:border-green";

  return (
    <form onSubmit={submit} noValidate>
      <div className="hp" aria-hidden="true">
        <label>
          Company website
          <input ref={honeypot} type="text" name="company_website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <fieldset>
        <legend className="text-sm font-bold text-ink">What Do You Need?</legend>
        <div className="mt-2 grid grid-cols-2 gap-2">
          {chips.map((s, i) => {
            const on = picked.includes(s.slug);
            // An odd count leaves the last chip alone on its row, so it spans the full width.
            const fullRow = chips.length % 2 === 1 && i === chips.length - 1;
            return (
              <button
                key={s.slug}
                type="button"
                aria-pressed={on}
                onClick={() => toggle(s.slug)}
                className={`${fullRow ? "col-span-2 text-center" : "text-left"} min-h-[44px] rounded-lg border-[1.5px] px-3 py-2 text-[0.88rem] font-semibold leading-tight transition-colors ${
                  on ? "border-green bg-green text-white" : "border-line bg-paper text-ink hover:border-green"
                }`}
              >
                {s.name}
              </button>
            );
          })}
        </div>
        {errors.services && <p className="mt-1.5 text-xs font-semibold text-red-700">{errors.services}</p>}
      </fieldset>

      <div className="mt-4 grid grid-cols-2 gap-3">
        <label className="col-span-2 block">
          <span className="text-sm font-bold text-ink">Your Name</span>
          <input className={`${field} mt-1`} value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" />
          {errors.name && <span className="mt-1 block text-xs font-semibold text-red-700">{errors.name}</span>}
        </label>
        <label className="block">
          <span className="text-sm font-bold text-ink">Phone</span>
          <input
            className={`${field} mt-1`}
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            type="tel"
            inputMode="tel"
            autoComplete="tel"
          />
          {errors.phone && <span className="mt-1 block text-xs font-semibold text-red-700">{errors.phone}</span>}
        </label>
        <label className="block">
          <span className="text-sm font-bold text-ink">ZIP Code</span>
          <input
            className={`${field} mt-1`}
            value={zip}
            onChange={(e) => setZip(e.target.value.replace(/\D/g, "").slice(0, 5))}
            inputMode="numeric"
            autoComplete="postal-code"
          />
          {errors.zip && <span className="mt-1 block text-xs font-semibold text-red-700">{errors.zip}</span>}
        </label>
      </div>

      <label className="mt-4 flex items-start gap-2.5 text-xs leading-snug text-mute-l">
        <input
          type="checkbox"
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          className="mt-0.5 h-4 w-4 flex-none accent-green"
        />
        <span>
          {CONSENT_TEXT}{" "}
          <Link href="/sms-terms" data-no-estimate-modal className="underline">
            SMS Terms
          </Link>
        </span>
      </label>

      <div ref={turnstileDiv} />

      {submitError && <p className="mt-3 text-sm font-semibold text-red-700">{submitError}</p>}

      <button
        type="submit"
        disabled={sending}
        className="mt-4 w-full rounded-lg bg-green py-3.5 text-[1.02rem] font-bold text-white hover:bg-green-h disabled:opacity-70"
      >
        {sending ? "Sending..." : "Get My Free Quote"}
      </button>
    </form>
  );
}
