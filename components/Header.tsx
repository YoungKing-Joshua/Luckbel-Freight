"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav } from "@/content/site";
import { Logo } from "./Logo";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // Close the mobile menu on navigation and on Escape.
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header className="site-header">
      <div className="pill-nav" data-open={open || undefined}>
        <Link href="/" className="pill-nav__brand" aria-label="LuckBel home">
          <Logo />
        </Link>

        <nav aria-label="Main" className="pill-nav__nav">
          <ul id="main-menu" className="pill-nav__links">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="pill-nav__link"
                  aria-current={isActive(item.href) ? "page" : undefined}
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li className="pill-nav__mobile-cta">
              <Link href="/contact#quote" className="btn btn--accent btn--block">
                Request a quote
              </Link>
            </li>
          </ul>
        </nav>

        <Link href="/contact#quote" className="btn btn--accent btn--sm pill-nav__cta">
          Request a quote
        </Link>

        <button
          type="button"
          className="pill-nav__toggle"
          aria-expanded={open}
          aria-controls="main-menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="visually-hidden">{open ? "Close menu" : "Open menu"}</span>
          <span className="pill-nav__burger" aria-hidden="true" />
        </button>
      </div>
    </header>
  );
}
