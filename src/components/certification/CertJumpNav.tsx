import type { ResolvedCertification } from "@/lib/certifications";
import { UdemyCta } from "./CertCta";

/**
 * Sticky "On this page" bar under the header. Plain anchor links, so it works on pages served
 * without the React runtime. Scrolls sideways on small screens; the Udemy button shows from lg up
 * (phones already have the sticky bottom CTA).
 */
export function CertJumpNav({
  cert,
  items,
  showUdemy,
}: {
  cert: ResolvedCertification;
  items: { href: string; label: string }[];
  showUdemy: boolean;
}) {
  return (
    <nav aria-label="On this page" className="sticky top-[4.25rem] z-40 border-b border-line bg-white/95 backdrop-blur-md">
      <div className="container-page flex h-14 items-center gap-6">
        <ul className="-mx-1 flex min-w-0 flex-1 items-center gap-1 overflow-x-auto whitespace-nowrap [scrollbar-width:none]">
          {items.map((i) => (
            <li key={i.href}>
              <a
                href={i.href}
                className="inline-flex h-9 items-center rounded-full px-3 text-sm font-medium text-muted transition-colors hover:bg-surface hover:text-ink"
              >
                {i.label}
              </a>
            </li>
          ))}
        </ul>
        {showUdemy && (
          <div className="hidden shrink-0 lg:block">
            <UdemyCta cert={cert} variant="primary" size="sm" location="jump_nav" label="View on Udemy" />
          </div>
        )}
      </div>
    </nav>
  );
}
