"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { LogoInline } from "./Logo";
import { href, localeLabels, locales, navItems, type Locale } from "@/lib/locales";
import type { Dictionary } from "@/lib/i18n";

/** Lets the proxy remember the chosen language for locale-less URLs. */
function rememberLocale(l: Locale) {
  document.cookie = `lang=${l}; path=/; max-age=31536000; samesite=lax`;
}

type Props = { lang: Locale; nav: Dictionary["nav"] };

export function Header({ lang, nav }: Props) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastY = useRef(0);
  const [open, setOpen] = useState(false);
  const [prevPath, setPrevPath] = useState(pathname);

  // Close the mobile menu on navigation (state reset during render, no effect needed).
  if (prevPath !== pathname) {
    setPrevPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    // Tuck the bar away while reading downwards; bring it back on any upward scroll.
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      setHidden(y > lastY.current && y > 600);
      lastY.current = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("no-scroll", open);
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const rest = pathname.split("/").slice(2).join("/");
  // Home opens on a full-bleed photo: light header text until the visitor scrolls.
  const overPhoto = !rest && !scrolled && !open;
  const switchHref = (l: Locale) => `/${l}${rest ? `/${rest}` : ""}`;
  const isActive = (path: string) => (path === "/" ? pathname === `/${lang}` : pathname.startsWith(href(lang, path)));

  return (
    <header className={`header ${overPhoto ? "is-over" : ""} ${scrolled || open ? "is-solid" : ""} ${open ? "is-open" : ""} ${hidden && !open ? "is-hidden" : ""}`}>
      <a href="#main" className="skip-link">{nav.skip}</a>
      <div className="header__inner">
        <Link href={href(lang)} className="header__logo" aria-label="Juanjo Villa — home">
          <LogoInline />
        </Link>

        <nav className="header__nav" aria-label="Main">
          {navItems.slice(1).map((item) => (
            <Link key={item.key} href={href(lang, item.path)} className={`nav-link ${isActive(item.path) ? "is-active" : ""}`} aria-current={isActive(item.path) ? "page" : undefined}>
              {nav[item.key]}
            </Link>
          ))}
        </nav>

        <div className="header__actions">
          <div className="lang-switch" role="group" aria-label={nav.language}>
            {locales.map((l) => (
              <Link key={l} href={switchHref(l)} hrefLang={localeLabels[l].htmlLang} lang={localeLabels[l].htmlLang} onClick={() => rememberLocale(l)} className={l === lang ? "is-active" : ""} aria-current={l === lang ? "true" : undefined} title={localeLabels[l].name}>
                {localeLabels[l].short}
              </Link>
            ))}
          </div>
          <Link href={`${href(lang, "/contact")}#inquiry`} className="btn btn--small header__book">{nav.book}</Link>
          <button type="button" className="menu-toggle" aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen((v) => !v)}>
            <span className="sr-only">{open ? nav.close : nav.menu}</span>
            <span className="menu-toggle__bar" />
            <span className="menu-toggle__bar" />
          </button>
        </div>
      </div>

      <div id="mobile-menu" className="mobile-menu" hidden={!open}>
        <nav aria-label="Mobile">
          <ol>
            {[...navItems, { key: "journal", path: "/journal" } as const].map((item, i) => (
              <li key={item.key} style={{ transitionDelay: `${80 + i * 40}ms` }}>
                <Link href={href(lang, item.path)} aria-current={isActive(item.path) ? "page" : undefined}>

                  {nav[item.key]}
                </Link>
              </li>
            ))}
          </ol>
        </nav>
        <div className="mobile-menu__foot">
          <div className="lang-switch lang-switch--large" role="group" aria-label={nav.language}>
            {locales.map((l) => (
              <Link key={l} href={switchHref(l)} hrefLang={localeLabels[l].htmlLang} onClick={() => rememberLocale(l)} className={l === lang ? "is-active" : ""}>
                {localeLabels[l].name}
              </Link>
            ))}
          </div>
          <Link href={`${href(lang, "/contact")}#inquiry`} className="btn btn--light">{nav.book}</Link>
        </div>
      </div>
    </header>
  );
}
