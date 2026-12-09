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
  "The terms for using the Process Supreme website: what the figures and demos are, what they are not, and the law that applies.";

export const metadata: Metadata = {
  title: "Terms",
  description,
  openGraph: {
    title: "Terms | Process Supreme",
    description,
  },
};

const EFFECTIVE = "December 8, 2026";

/**
 * Site terms of use. Covers this website only. Client work is governed by
 * the signed agreement with each client.
 */
export default function TermsPage() {
  return (
    <>
      <LegalHeader
        eyebrow="Terms"
        title="The terms for using this site."
        summary="Short version: the demos use example data, the figures are estimates, and real work starts with a signed agreement."
        effective={EFFECTIVE}
      />

      <LegalBody>
        <LegalSection title="What these terms cover">
          <p>
            These terms are from Process Supreme LLC. They cover this website,
            process-supreme.com. By using the site you agree to them.
          </p>
          <p>
            Work we do for clients is governed by the signed agreement with
            each client. Nothing here adds to or changes one.
          </p>
        </LegalSection>

        <LegalSection title="Figures and demos">
          <Items>
            <Item label="Demos use example data.">
              They show how our software works. They are not a record of any
              real business.
            </Item>
            <Item label="The drag check gives estimates.">
              It prices recovered time at $35 an hour, using typical figures
              from real builds. It is a starting point for a conversation, not
              a quote.
            </Item>
            <Item label="Our own numbers are our own.">
              Figures labeled as coming from our operation or a live
              deployment describe that operation. They are not a promise of
              your results.
            </Item>
          </Items>
        </LegalSection>

        <LegalSection title="Not professional advice">
          <p>
            Nothing on this site is accounting, tax, legal, or compliance
            advice. Check decisions like those with someone qualified to give
            it.
          </p>
        </LegalSection>

        <LegalSection title="Getting in touch">
          <p>
            Sending us a message or taking a call does not make you a client,
            and it does not commit either of us to anything. That starts with
            a signed agreement.
          </p>
          <p>
            We handle what you send as our{" "}
            <Link href="/privacy" className={inlineLink}>
              privacy policy
            </Link>{" "}
            describes. Until an agreement is signed, send only what you are
            comfortable sharing.
          </p>
        </LegalSection>

        <LegalSection title="Our content">
          <p>
            The site, its copy, design, and demos, and the Process Supreme
            name and marks belong to Process Supreme LLC. Link to it and share
            it freely. Do not copy it or present it as your own.
          </p>
          <p>
            Other companies&apos; product names belong to them. Naming a
            product does not mean its maker endorses us.
          </p>
        </LegalSection>

        <LegalSection title="Fair use of the site">
          <p>
            Do not try to break the site, get around its security, overload
            it, or send spam through the contact form.
          </p>
        </LegalSection>

        <LegalSection title="No warranties, limited liability">
          <p>
            The site is provided as is. We work to keep it accurate and
            running, but we do not guarantee that it is error free or always
            available, and we may change it at any time.
          </p>
          <p>
            To the extent the law allows, Process Supreme LLC is not liable
            for losses that come from using this site or relying on what is
            on it.
          </p>
        </LegalSection>

        <LegalSection title="Governing law">
          <p>
            These terms are governed by the laws of the State of Nevada. Any
            dispute about them belongs in the state or federal courts located
            in Nevada.
          </p>
        </LegalSection>

        <LegalSection title="Changes and contact">
          <p>
            If these terms change, this page and its date change with them.
            Questions go through the{" "}
            <Link href="/contact" className={inlineLink}>
              contact form
            </Link>
            .
          </p>
        </LegalSection>
      </LegalBody>
    </>
  );
}
