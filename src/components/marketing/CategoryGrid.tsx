import Link from "@/components/ui/Link";
import { categoryList, categoryPath } from "@/config/categories";
import type { ResolvedCertification } from "@/lib/certifications";
import { Icon } from "@/components/ui/Icon";

/** Ten areas as compact tiles (5 × 2 on desktop, so no tile is left alone in a row). */
export function CategoryGrid({ certs }: { certs: ResolvedCertification[] }) {
  const cats = categoryList
    .map((cat) => ({ cat, count: certs.filter((c) => c.categoryId === cat.id).length }))
    .filter((x) => x.count > 0);
  return (
    <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
      {cats.map(({ cat, count }) => (
        <li key={cat.id}>
          <Link
            href={categoryPath(cat.id)}
            className="group flex h-full flex-col rounded-2xl border border-line bg-white p-5 transition-[border-color,box-shadow] duration-200 hover:shadow-[var(--shadow-card)]"
          >
            <span className="flex items-start justify-between gap-3">
              <span className="font-display text-base font-semibold leading-snug text-ink">{cat.name}</span>
              <span
                aria-hidden="true"
                className="flex size-9 shrink-0 items-center justify-center rounded-lg"
                style={{ backgroundColor: `color-mix(in srgb, ${cat.accent} 12%, white)`, color: cat.accent }}
              >
                <Icon name={cat.icon} className="size-[1.125rem]" />
              </span>
            </span>
            <span className="mt-2 flex-1 text-sm leading-relaxed text-muted">{cat.description}</span>
            <span className="mt-4 flex items-center justify-between text-xs font-semibold uppercase tracking-[0.1em] text-muted">
              {count} {count === 1 ? "certification" : "certifications"}
              <Icon
                name="arrow-right"
                className="size-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-accent-600"
              />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
