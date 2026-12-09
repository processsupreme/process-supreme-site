import type { Metadata } from "next";
import Link from "next/link";
import {
  inlineLink,
  Item,
  Items,
  LegalBody,
  LegalHeader,
  LegalSection,
} from "@/components/sections/Legal";

const description =
  "What the Process Supreme website collects, what we do with it, and how to have it deleted.";

export const metadata: Metadata = {
  title: "Privacy",
  description,
  openGraph: {
    title: "Privacy | Process Supreme",
    description,
  },
};

const EFFECTIVE = "December 8, 2026";
const PRIVACY_EMAIL = "privacy@process-supreme.com";

/**
 * Site privacy policy. Covers this website only: the contact form and
 * standard hosting logs. Keep it in step with what the site actually does
 * (if analytics, cookies, or a booking embed are added, update this page).
 */
export default function PrivacyPage() {
  return (
    <>
      <LegalHeader
        eyebrow="Privacy"
        title="What this site collects, and what we do with it."
        summary="Short version: we get what you type into the contact form, and nothing else you would not expect. No cookies. No tracking. No selling."
        effective={EFFECTIVE}
      />

      <LegalBody>
        <LegalSection title="What this covers">
          <p>
            This policy is from Process Supreme LLC. It covers this website,
            process-supreme.com.
          </p>
          <p>
            Software we build and run for clients is covered by our agreement
            with each client, not by this page.
          </p>
        </LegalSection>

        <LegalSection title="What we collect">
          <Items>
            <Item label="What you send us.">
              The contact form asks for your name, email, company, and a
              message. If you ran the drag check first, the items you flagged
              are filled into the message for you. You can edit or remove them
              before you send.
            </Item>
            <Item label="Standard server logs.">
              Like every website, ours is served by a host that records basic
              request details: IP address, browser type, the page requested,
              and the time. They are used to run and secure the site.
            </Item>
          </Items>
          <p>
            That is all. The site sets no cookies and runs no analytics or
            advertising trackers. The drag check runs in your browser. Your
            answers stay there unless you send them to us in the contact form.
          </p>
        </LegalSection>

        <LegalSection title="How we use it">
          <p>
            To reply to you and work out whether we can help. We do not add
            you to a mailing list, and we do not sell or rent your information
            to anyone.
          </p>
        </LegalSection>

        <LegalSection title="Who else handles it">
          <Items>
            <Item label="Vercel">hosts the site and keeps the server logs.</Item>
            <Item label="Resend">
              delivers your contact form message to our inbox.
            </Item>
            <Item label="Our email provider">
              stores the message once it arrives.
            </Item>
          </Items>
          <p>
            Each one handles your information only to provide that service to
            us. We share it with no one else, unless the law requires it.
          </p>
        </LegalSection>

        <LegalSection title="How long we keep it">
          <p>
            Your message stays in our inbox for as long as the conversation or
            working relationship lasts. Ask us to delete it and we will,
            within 30 days.
          </p>
        </LegalSection>

        <LegalSection title="Your choices">
          <p>
            You can ask what we hold about you, ask us to correct it, or ask
            us to delete it. Email{" "}
            <a href={`mailto:${PRIVACY_EMAIL}`} className={inlineLink}>
              {PRIVACY_EMAIL}
            </a>{" "}
            or use the{" "}
            <Link href="/contact" className={inlineLink}>
              contact form
            </Link>
            .
          </p>
        </LegalSection>

        <LegalSection title="Changes">
          <p>
            If this policy changes, this page and its date change with it.
          </p>
        </LegalSection>
      </LegalBody>
    </>
  );
}
