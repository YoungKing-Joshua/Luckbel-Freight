import Link from "next/link";
import { nav, services, site } from "@/content/site";
import { Logo } from "./Logo";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="container site-footer__grid">
        <div className="site-footer__brand">
          <Logo inverted />
          <p>{site.tagline}</p>
        </div>

        <nav aria-label="Footer">
          <h2 className="site-footer__heading">Pages</h2>
          <ul>
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="site-footer__heading">Services</h2>
          <ul>
            {services.map((s) => (
              <li key={s.id}>
                <Link href={`/services#${s.id}`}>{s.name}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="site-footer__heading">Contact</h2>
          <address>
            {site.contact.addressLines.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </address>
          <p>
            <a href={`tel:${site.contact.phoneHref}`}>{site.contact.phone}</a>
            <br />
            <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>
          </p>
        </div>
      </div>

      <div className="container site-footer__base">
        <p>
          © {year} {site.legalName}. Company no. {site.registration}.
        </p>
        <p>
          <Link href="/privacy">Privacy notice</Link>
        </p>
      </div>
    </footer>
  );
}
