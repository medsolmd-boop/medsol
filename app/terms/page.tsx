import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema } from "@/lib/schema";
import { JsonLd } from "@/components/json-ld";
import { Container } from "@/components/ui/container";
import { siteConfig } from "@/lib/site-config";

export const metadata = buildMetadata({
  title: `Terms & Conditions | ${siteConfig.name}`,
  description: `SMS Terms of Service and website terms for ${siteConfig.name}, including messaging frequency, rates, HELP, and STOP instructions.`,
  path: "/terms",
  keywords: [
    "MedSol terms and conditions",
    "SMS terms of service",
    "MedSol SMS consent",
  ],
});

const lastUpdated = "November 28, 2026";

export default function TermsPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", href: "/" },
          { name: "Terms & Conditions", href: "/terms" },
        ])}
      />

      <section className="section-surface border-b pb-14 pt-[calc(var(--navbar-height)+var(--topbar-height)+2.5rem)] md:pb-16 md:pt-[calc(var(--navbar-height)+var(--topbar-height)+3rem)]">
        <Container className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-secondary">
            Legal
          </p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight text-foreground md:text-5xl">
            Terms &amp; Conditions
          </h1>
          <p className="mt-4 text-sm text-muted">Last updated: {lastUpdated}</p>
          <p className="mt-6 text-base leading-relaxed text-muted">
            These Terms &amp; Conditions govern your use of the{" "}
            {siteConfig.name} website and describe our SMS Terms of Service for
            text messaging programs.
          </p>
        </Container>
      </section>

      <section className="pb-16 pt-12 md:pb-20 md:pt-14">
        <Container className="max-w-3xl space-y-10 text-base leading-relaxed text-muted">
          <TermsSection title="SMS Terms of Service">
            <p>
              By opting into SMS from a web form, phone conversation, or other
              medium, you are agreeing to receive SMS messages from{" "}
              {siteConfig.name}. This includes SMS messages for conversations,
              appointment reminders, order alerts, account notifications, and
              related service communications.
            </p>
            <ul className="mt-4 list-disc space-y-2 pl-5">
              <li>Messaging frequency may vary.</li>
              <li>Message and data rates may apply.</li>
              <li>
                To opt out at any time, text{" "}
                <strong className="text-foreground">STOP</strong>.
              </li>
              <li>
                For assistance, text{" "}
                <strong className="text-foreground">HELP</strong> or visit our
                website at{" "}
                <a
                  href="https://www.medsolmd.com"
                  className="font-medium text-primary underline-offset-2 hover:underline"
                >
                  www.medsolmd.com
                </a>
                .
              </li>
            </ul>
            <p className="mt-4">
              Visit our{" "}
              <Link
                href="/privacy-policy"
                className="font-medium text-primary underline-offset-2 hover:underline"
              >
                Privacy Policy
              </Link>{" "}
              for privacy information and this page for Terms of Service.
            </p>
            <p className="mt-4 font-medium text-foreground">
              SMS consent is not shared with third parties or affiliates.
            </p>
          </TermsSection>

          <TermsSection title="Website use">
            <p>
              Content on this website is provided for general informational
              purposes about {siteConfig.name} services. You agree not to misuse
              the site, attempt unauthorized access, or submit false or harmful
              information through our forms.
            </p>
          </TermsSection>

          <TermsSection title="Services and disclaimers">
            <p>
              {siteConfig.name} provides medical billing, credentialing, virtual
              front desk, and related support services. Website content does not
              create a professional engagement until confirmed in writing. We do
              not provide medical advice through this website.
            </p>
          </TermsSection>

          <TermsSection title="Contact">
            <p>
              Questions about these Terms &amp; Conditions may be sent to{" "}
              <a
                href={`mailto:${siteConfig.email}`}
                className="font-medium text-primary underline-offset-2 hover:underline"
              >
                {siteConfig.email}
              </a>{" "}
              or by calling{" "}
              <a
                href={`tel:${siteConfig.phoneTel}`}
                className="font-medium text-primary underline-offset-2 hover:underline"
              >
                {siteConfig.phone}
              </a>
              .
            </p>
          </TermsSection>
        </Container>
      </section>
    </>
  );
}

function TermsSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section>
      <h2 className="text-xl font-semibold tracking-tight text-foreground">
        {title}
      </h2>
      <div className="mt-3">{children}</div>
    </section>
  );
}
