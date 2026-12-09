/**
 * Shared layout for the plain-language legal pages (/privacy, /terms):
 * a title plate, then hairline-separated sections.
 */

export const inlineLink =
  "text-fg underline decoration-steel-deep underline-offset-4 hover:text-amber hover:decoration-amber transition-colors";

export function LegalHeader({
  eyebrow,
  title,
  summary,
  effective,
}: {
  eyebrow: string;
  title: string;
  summary: string;
  effective: string;
}) {
  return (
    <section className="relative border-b border-line overflow-hidden">
      <div className="absolute inset-0 aurora" aria-hidden />
      <div className="relative max-w-container mx-auto px-6 lg:px-10 py-14 md:py-20">
        <p className="font-mono text-tele-sm uppercase text-amber mb-4">
          {eyebrow}
        </p>
        <h1 className="font-display text-section text-fg max-w-[22ch]">
          {title}
        </h1>
        <p className="mt-5 font-mono text-tele text-mute max-w-[58ch] leading-[1.8]">
          {summary}
        </p>
        <p className="mt-4 font-mono text-tele-sm uppercase text-dim">
          Effective {effective}
        </p>
      </div>
    </section>
  );
}

export function LegalBody({ children }: { children: React.ReactNode }) {
  return (
    <div className="max-w-container mx-auto px-6 lg:px-10 py-6 md:py-10">
      {children}
    </div>
  );
}

export function LegalSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="py-8 border-b border-line last:border-b-0">
      <h2 className="font-display font-bold text-heading text-fg mb-4">
        {title}
      </h2>
      <div className="space-y-4 text-body text-mute max-w-[64ch]">
        {children}
      </div>
    </section>
  );
}

export function Items({ children }: { children: React.ReactNode }) {
  return <ul className="space-y-3">{children}</ul>;
}

export function Item({
  label,
  children,
}: {
  label?: string;
  children: React.ReactNode;
}) {
  return (
    <li className="flex gap-3">
      <span className="text-steel-deep font-mono" aria-hidden>
        &gt;
      </span>
      <span>
        {label && <span className="text-fg">{label} </span>}
        {children}
      </span>
    </li>
  );
}
