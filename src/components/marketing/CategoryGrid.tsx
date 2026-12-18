import Link from "@/components/ui/Link";
import { categoryList, categoryPath } from "@/config/categories";
import type { ResolvedCertification } from "@/lib/certifications";
import { Icon } from "@/components/ui/Icon";

/** Ten areas as compact tiles: 2 columns on phones (name and count only), 5 × 2 on desktop. */
export function CategoryGrid({ certs }: { certs: ResolvedCertification[] }) {
  const cats = categoryList
    .map((cat) => ({ cat, count: certs.filter((c) => c.categoryId === cat.id).length }))
    .filter((x) => x.count > 0);
  return (
    <ul className="grid grid-cols-2 gap-3 lg:grid-cols-5">
      {cats.map(({ cat, count }) => (
        <li key={cat.id}>
          <Link
            href={categoryPath(cat.id)}
            style={{ borderTopColor: cat.accent }}
            className="group flex h-full flex-col rounded-2xl border border-t-[3px] border-line bg-white p-4 transition-[border-color,box-shadow] duration-200 hover:shadow-[var(--shadow-card)] sm:p-5"
          >
            <span className="flex items-start justify-between gap-3">
              <span className="font-display text-base font-semibold leading-snug text-ink">{cat.name}</span>
              <Icon name={cat.icon} className="mt-0.5 hidden size-5 shrink-0 sm:block text-muted transition-colors group-hover:text-accent-600" />
            </span>
            <span className="mt-2 hidden flex-1 text-sm leading-relaxed text-muted sm:block">{cat.description}</span>
            <span className="mt-auto flex items-center justify-between pt-2 text-sm text-muted sm:pt-4 sm:text-xs sm:font-semibold sm:uppercase sm:tracking-[0.1em]">
              <span>
                {count} <span className="sm:hidden">{count === 1 ? "exam" : "exams"}</span>
                <span className="hidden sm:inline">{count === 1 ? "certification" : "certifications"}</span>
              </span>
              <Icon
                name="arrow-right"
                className="hidden size-4 shrink-0 transition-transform sm:block duration-200 group-hover:translate-x-0.5 group-hover:text-accent-600"
              />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
