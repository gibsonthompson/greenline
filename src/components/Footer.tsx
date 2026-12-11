"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { SITE } from "@/data/site";
import { services } from "@/data/services";
import { cityPages } from "@/data/city-pages";

export default function Footer() {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin")) return null;

  return (
    <footer className="bg-black text-paper">
      <div className="mx-auto grid max-w-[1340px] gap-8 px-[clamp(1.1rem,4.2vw,4rem)] py-[clamp(3rem,5vw,4.2rem)] sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr_1.1fr]">
        <div>
          <Image src="/brand/logo.png" alt="Green Line Lawn Care" width={644} height={366} className="h-[58px] w-auto" />
          <p className="mt-4 max-w-[36ch] text-[0.93rem] text-[#b6c4b2]">
            Lawn care, cleanups, gutters and gardening for homes and small commercial properties in
            Hayward and nearby East Bay cities.
          </p>
          <Link href="/reviews" className="mt-4 inline-block text-[0.88rem] text-[#b6c4b2] underline-offset-4 hover:text-white hover:underline">
            Read Our Google Reviews
          </Link>
        </div>

        <div>
          <h2 className="h4 mb-3 text-green">Services</h2>
          <ul className="flex flex-col gap-2">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className="text-[0.93rem] text-[#b6c4b2] hover:text-white">
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="h4 mb-3 text-green">Company</h2>
          <ul className="flex flex-col gap-2">
            {[
              ["Our Work", "/work"],
              ["Reviews", "/reviews"],
              ["About Us", "/about"],
              ["Blog", "/blog"],
              ["Free Estimate", "/estimate"],
            ].map(([label, href]) => (
              <li key={href}>
                <Link href={href} className="text-[0.93rem] text-[#b6c4b2] hover:text-white">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="h4 mb-3 text-green">Service Area</h2>
          <ul className="flex flex-col gap-2">
            {cityPages.map((c) => (
              <li key={c.slug}>
                <Link href={`/areas/${c.slug}`} className="text-[0.93rem] text-[#b6c4b2] hover:text-white">
                  {c.name}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/areas" className="text-[0.93rem] text-[#b6c4b2] hover:text-white">
                All Service Areas
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="h4 mb-3 text-green">Contact</h2>
          <ul className="flex flex-col gap-2">
            <li>
              <a
                href={`tel:${SITE.phoneE164}`}
                className="font-[family-name:var(--font-display)] text-[1.2rem] text-white hover:opacity-80"
                style={{ fontVariationSettings: '"wdth" 92, "wght" 750' }}
              >
                {SITE.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={`mailto:${SITE.email}`} className="text-[0.93rem] text-[#b6c4b2] hover:text-white">
                {SITE.email}
              </a>
            </li>
            <li className="text-[0.9rem] text-[#8fa08c]">
              Monday To Friday, {SITE.hours.open} To {SITE.hours.close}
            </li>
            <li className="text-[0.9rem] text-[#8fa08c]">Licensed And Insured</li>
            <li className="flex gap-4 pt-1">
              <a href={SITE.instagram} rel="noopener" className="text-[0.93rem] text-[#b6c4b2] hover:text-white">Instagram</a>
              <a href={SITE.facebook} rel="noopener" className="text-[0.93rem] text-[#b6c4b2] hover:text-white">Facebook</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/12">
        <div className="mx-auto flex max-w-[1340px] flex-wrap items-center justify-between gap-4 px-[clamp(1.1rem,4.2vw,4rem)] py-5 text-[0.85rem] text-[#8fa08c]">
          <p>&copy; {new Date().getFullYear()} {SITE.name}. All Rights Reserved.</p>
          <p className="flex gap-6">
            <Link href="/blog" className="hover:text-white">Blog</Link>
            <Link href="/privacy" className="hover:text-white">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white">Terms Of Service</Link>
            <Link href="/sms-terms" className="hover:text-white">SMS Terms</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
