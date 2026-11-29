import Link from "next/link";
import { Mail, MapPin, Phone, Printer } from "lucide-react";
import { navLinks, serviceLinks, siteConfig } from "@/lib/site-config";
import { Container } from "@/components/ui/container";
import { NewsletterForm } from "@/components/sections/newsletter-form";
import { BrandLogo, brandLogoSize } from "@/components/brand-logo";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="section-surface border-t">
      <Container className="py-10 md:py-14">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr_1fr_1.1fr]">
          <div className="text-center lg:text-left">
            <Link href="/" aria-label={siteConfig.name} className="inline-flex justify-center lg:justify-start">
              <span
                className="relative flex h-16 items-center"
                style={{
                  width: 64 * (brandLogoSize.width / brandLogoSize.height),
                }}
              >
                <BrandLogo alt="" />
              </span>
            </Link>
            <p className="mx-auto mt-4 max-w-sm text-sm leading-relaxed text-muted lg:mx-0">
              A trusted medical billing company and revenue cycle management
              partner helping healthcare providers increase collections, reduce
              denials, and run more efficient practices.
            </p>
            <div className="mt-6 space-y-3 text-sm text-muted">
              {siteConfig.phones.map((phone) => (
                <a
                  key={phone.tel}
                  href={`tel:${phone.tel}`}
                  className="flex items-center justify-center gap-2 transition-colors hover:text-primary lg:justify-start"
                >
                  <Phone className="h-4 w-4 text-secondary" aria-hidden="true" />
                  Phone: {phone.display}
                </a>
              ))}
              <p className="flex items-center justify-center gap-2 lg:justify-start">
                <Printer className="h-4 w-4 text-secondary" aria-hidden="true" />
                Fax: {siteConfig.fax.display}
              </p>
              <a
                href={`mailto:${siteConfig.email}`}
                className="flex items-center justify-center gap-2 transition-colors hover:text-primary lg:justify-start"
              >
                <Mail className="h-4 w-4 text-secondary" aria-hidden="true" />
                {siteConfig.email}
              </a>
              <a
                href={siteConfig.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start justify-center gap-2 text-left transition-colors hover:text-primary lg:justify-start"
              >
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-secondary"
                  aria-hidden="true"
                />
                <span>
                  {siteConfig.address.street}
                  <br />
                  {siteConfig.address.city}, {siteConfig.address.state}{" "}
                  {siteConfig.address.zip}
                </span>
              </a>
            </div>
          </div>

          <div className="text-center lg:text-left">
            <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-foreground">
              Company
            </h3>
            <ul className="mt-4 space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted transition-colors hover:text-primary"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="text-center lg:text-left">
            <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-foreground">
              Services
            </h3>
            <ul className="mt-4 space-y-2.5">
              {serviceLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted transition-colors hover:text-primary"
                  >
                    {link.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/tools/revenue-leakage-calculator"
                  className="text-sm text-muted transition-colors hover:text-primary"
                >
                  Revenue Leakage Calculator
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-sm text-muted transition-colors hover:text-primary"
                >
                  Free Revenue Cycle Assessment
                </Link>
              </li>
            </ul>
          </div>

          <div className="text-center lg:text-left">
            <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-foreground">
              Newsletter
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              Get practical insights on medical billing services, denial
              prevention, and practice operations.
            </p>
            <div className="mt-4">
              <NewsletterForm />
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center gap-3 border-t border-border pt-6 text-center text-sm text-muted md:flex-row md:items-center md:justify-between md:text-left">
          <p>
            © {year} {siteConfig.name}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs md:text-sm">
            <Link
              href="/privacy-policy"
              className="transition-colors hover:text-primary"
            >
              Privacy Policy
            </Link>
            <Link href="/terms" className="transition-colors hover:text-primary">
              Terms &amp; Conditions
            </Link>
            <p>
              Powered by{" "}
              <a
                href={siteConfig.credit.url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-primary transition-colors hover:text-secondary"
              >
                {siteConfig.credit.name}
              </a>
            </p>
          </div>
        </div>
      </Container>
    </footer>
  );
}
