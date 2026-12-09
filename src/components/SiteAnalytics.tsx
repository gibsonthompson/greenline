"use client";

import { Analytics } from "@vercel/analytics/next";

/** Vercel Web Analytics for the public site. Admin pages are left out so
 *  Jaydin checking leads never shows up as website traffic. */
export default function SiteAnalytics() {
  return (
    <Analytics
      beforeSend={(event) => (new URL(event.url).pathname.startsWith("/admin") ? null : event)}
    />
  );
}
