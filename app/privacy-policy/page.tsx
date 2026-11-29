import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema } from "@/lib/schema";
import { JsonLd } from "@/components/json-ld";
import { Container } from "@/components/ui/container";
import { siteConfig } from "@/lib/site-config";

export const metadata = buildMetadata({
  title: `Privacy Policy | ${siteConfig.name}`,
  description: `Learn how ${siteConfig.name} collects, uses, and protects personal information, including SMS consent practices.`,
  path: "/privacy-policy",
  keywords: [
    "MedSol privacy policy",
    "SMS privacy policy",
    "medical billing privacy",
  ],
});

const lastUpdated = "November 28, 2026";

export default function PrivacyPolicyPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", href: "/" },
          { name: "Privacy Policy", href: "/privacy-policy" },
        ])}
      />

      <section className="section-surface border-b pb-14 pt-[calc(var(--navbar-height)+var(--topbar-height)+2.5rem)] md:pb-16 md:pt-[calc(var(--navbar-height)+var(--topbar-height)+3rem)]">
        <Container className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-secondary">
            Legal
          </p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight text-foreground md:text-5xl">
            Privacy Policy
          </h1>
          <p className="mt-4 text-sm text-muted">Last updated: {lastUpdated}</p>
          <p className="mt-6 text-base leading-relaxed text-muted">
            This Privacy Policy explains how {siteConfig.name} (&quot;we,&quot;
            &quot;us,&quot; or &quot;our&quot;) collects, uses, shares, and
            protects personal information when you visit{" "}
            <a
              href="https://www.medsolmd.com"
              className="font-medium text-primary underline-offset-2 hover:underline"
            >
              www.medsolmd.com
            </a>
            , contact us, or communicate with us by phone, email, or SMS text
            message.
          </p>
        </Container>
      </section>

      <section className="pb-16 pt-12 md:pb-20 md:pt-14">
        <Container className="max-w-3xl space-y-10 text-base leading-relaxed text-muted">
          <PolicySection title="1. What personal information we collect">
            <p>Depending on how you interact with us, we may collect:</p>
            <ul className="mt-3 list-disc space-y-2 pl-5">
              <li>
                Contact details such as name, practice or business name, email
                address, phone number, and mailing address
              </li>
              <li>
                Inquiry details you submit through web forms, phone calls, or
                email (for example, services of interest and message content)
              </li>
              <li>
                Communication records related to appointment reminders, account
                notifications, support conversations, and other operational
                messages
              </li>
              <li>
                Technical information such as IP address, browser type, device
                information, and pages visited on our website
              </li>
            </ul>
          </PolicySection>

          <PolicySection title="2. How we use personal information">
            <p>We use personal information to:</p>
            <ul className="mt-3 list-disc space-y-2 pl-5">
              <li>Respond to inquiries and provide requested services</li>
              <li>
                Schedule consultations, send appointment reminders, and deliver
                account or service-related notifications
              </li>
              <li>
                Communicate with you by phone, email, or SMS when you have
                provided consent where required
              </li>
              <li>Improve our website, services, and customer experience</li>
              <li>Meet legal, regulatory, and security obligations</li>
            </ul>
          </PolicySection>

          <PolicySection title="3. Who personal information is shared with">
            <p>
              We may share personal information with trusted service providers
              who help us operate our business (for example, hosting, email
              delivery, phone/SMS communications platforms, and analytics), and
              only as needed to perform services on our behalf. We may also
              disclose information when required by law, to protect our rights,
              or in connection with a business transfer.
            </p>
            <p className="mt-4 font-medium text-foreground">
              SMS consent is not shared with third parties or affiliates.
            </p>
            <p className="mt-3">
              We do not sell personal information. Mobile information will not
              be shared with third parties or affiliates for marketing or
              promotional purposes.
            </p>
          </PolicySection>

          <PolicySection title="4. SMS text messaging">
            <p>
              If you opt in to receive SMS messages from {siteConfig.name}, you
              may receive messages related to conversations, appointment
              reminders, account notifications, order or service alerts, and
              similar operational communications. Message frequency may vary.
              Message and data rates may apply.
            </p>
            <p className="mt-3">
              Reply <strong className="text-foreground">STOP</strong> to opt out
              at any time. Reply{" "}
              <strong className="text-foreground">HELP</strong> for assistance,
              or visit{" "}
              <a
                href="https://www.medsolmd.com"
                className="font-medium text-primary underline-offset-2 hover:underline"
              >
                www.medsolmd.com
              </a>
              . See our{" "}
              <Link
                href="/terms"
                className="font-medium text-primary underline-offset-2 hover:underline"
              >
                Terms &amp; Conditions
              </Link>{" "}
              for additional SMS terms.
            </p>
          </PolicySection>

          <PolicySection title="5. How we protect information">
            <p>
              We use reasonable administrative, technical, and organizational
              safeguards designed to protect personal information. No method of
              transmission or storage is completely secure, and we cannot
              guarantee absolute security.
            </p>
          </PolicySection>

          <PolicySection title="6. Your choices">
            <p>
              You may request access to, correction of, or deletion of certain
              personal information by contacting us. You may also unsubscribe
              from marketing emails using the link in those messages, and opt
              out of SMS by replying STOP.
            </p>
          </PolicySection>

          <PolicySection title="7. Contact us">
            <p>
              For privacy questions or requests, contact {siteConfig.name} at:
            </p>
            <ul className="mt-3 space-y-1">
              <li>
                Email:{" "}
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="font-medium text-primary underline-offset-2 hover:underline"
                >
                  {siteConfig.email}
                </a>
              </li>
              <li>
                Phone:{" "}
                <a
                  href={`tel:${siteConfig.phoneTel}`}
                  className="font-medium text-primary underline-offset-2 hover:underline"
                >
                  {siteConfig.phone}
                </a>
              </li>
              <li>
                Address: {siteConfig.address.street}, {siteConfig.address.city},{" "}
                {siteConfig.address.state} {siteConfig.address.zip}
              </li>
            </ul>
          </PolicySection>
        </Container>
      </section>
    </>
  );
}

function PolicySection({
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
