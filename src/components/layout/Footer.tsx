import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/data";
import { withVersion } from "@/lib/utils";

export function Footer() {
  const year = 2026;

  return (
    <footer className="bg-bg-elevated border-t border-[var(--color-border)]">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-3">
          <div>
            <div className="flex items-center gap-3">
              <Image
                src={withVersion("/images/logo.png")}
                alt=""
                width={44}
                height={44}
                className="h-11 w-11"
              />
              <p className="font-display text-fg text-xl">{site.name}</p>
            </div>
            <p className="text-fg-muted mt-3 max-w-xs text-sm">{site.description}</p>
            <a
              href={site.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="focus-ring text-fg-muted hover:text-fg mt-4 inline-flex items-center gap-2 text-sm font-medium"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <rect
                  x="3"
                  y="3"
                  width="18"
                  height="18"
                  rx="5"
                  stroke="currentColor"
                  strokeWidth="1.6"
                />
                <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.6" />
                <circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" />
              </svg>
              @cafe_folha
            </a>
          </div>

          <div>
            <p className="text-fg-muted text-sm font-semibold tracking-[0.14em] uppercase">
              Quick Links
            </p>
            <ul className="mt-4 space-y-2">
              {site.nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="focus-ring text-fg-muted hover:text-fg text-sm">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-fg-muted text-sm font-semibold tracking-[0.14em] uppercase">
              Contact
            </p>
            <ul className="text-fg-muted mt-4 space-y-2 text-sm">
              <li>{site.address.line1}</li>
              <li>{site.address.line2}</li>
              <li>
                <a
                  href={`tel:${site.phone.replace(/\s+/g, "")}`}
                  className="focus-ring hover:text-fg"
                >
                  {site.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${site.email}`} className="focus-ring hover:text-fg">
                  {site.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="text-fg-muted mt-12 flex flex-col items-center justify-between gap-3 border-t border-[var(--color-border)] pt-6 text-xs sm:flex-row">
          <p>
            &copy; {year} {site.name}. All rights reserved.
          </p>
          <p>Built with Next.js &amp; Tailwind CSS.</p>
        </div>
      </div>
    </footer>
  );
}
