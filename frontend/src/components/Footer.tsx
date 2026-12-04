import Link from "next/link";
import { LogoPrimary } from "./Logo";
import { Year } from "./Year";
import { whatsappHref } from "@/lib/config";
import { getSite } from "@/lib/cms";
import { href, navItems, type Dictionary, type Locale } from "@/lib/i18n";

type Props = { lang: Locale; dict: Dictionary };

export async function Footer({ lang, dict }: Props) {
  const siteConfig = await getSite();
  const { footer, nav } = dict;
  const links = [...navItems, { key: "journal", path: "/journal" } as const];

  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <LogoPrimary />
          <p>{footer.description}</p>
        </div>

        <div>
          <h2 className="footer__title">{footer.explore}</h2>
          <ul className="footer__list">
            {links.map((l) => (
              <li key={l.key}><Link href={href(lang, l.path)}>{nav[l.key]}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="footer__title">{footer.contact}</h2>
          <ul className="footer__list">
            <li>
              <a href={whatsappHref(dict.whatsappMessage, siteConfig.whatsappNumber)} target="_blank" rel="noopener noreferrer">
                {footer.whatsapp}{siteConfig.whatsappNumber ? ` · +${siteConfig.whatsappNumber}` : ""}
              </a>
            </li>
            <li>{siteConfig.email ? <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a> : <span className="muted">{footer.email} — {footer.notSet}</span>}</li>
            <li><address>Sanur, Bali, Indonesia</address></li>
          </ul>
        </div>

        <div>
          <h2 className="footer__title">{footer.follow}</h2>
          <ul className="footer__list">
            {siteConfig.socials.length
              ? siteConfig.socials.map((s) => (
                  <li key={s.name}><a href={s.url} target="_blank" rel="noopener noreferrer">{s.name}</a></li>
                ))
              : <li className="muted">{footer.socialSoon}</li>}
          </ul>
        </div>
      </div>
      <p className="footer__wordmark" aria-hidden="true">JUANJO VILLA</p>
      <div className="container footer__base">
        <span>© <Year /> Juanjo Villa. {footer.rights}</span>
        <span>Sanur · Bali · Indonesia</span>
      </div>
    </footer>
  );
}
