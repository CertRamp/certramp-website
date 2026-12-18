import Link from "@/components/ui/Link";
import { categoryList, categoryPath } from "@/config/categories";
import { getAllCertifications, isIndexable } from "@/lib/certifications";
import { getResources, guidesHubPath } from "@/lib/content";
import { Icon } from "@/components/ui/Icon";

/**
 * Compact A-Z directory of every indexable practice exam (plus its free guide, if any),
 * grouped by category. Server-rendered so every page is one crawlable link away from the homepage.
 */
export function CertDirectory({ collapsible = false }: { collapsible?: boolean } = {}) {
  const certs = getAllCertifications().filter(isIndexable);
  const groups = categoryList
    .map((cat) => ({
      cat,
      items: certs
        .filter((c) => c.categoryId === cat.id)
        .sort((a, b) => a.name.localeCompare(b.name, "en")),
    }))
    .filter((g) => g.items.length > 0);

  return (
    <div>
      {collapsible ? (
        /* Closed <details>: every link stays in the HTML (crawlable), but the page stays short. */
        <div className="grid border-t border-line sm:grid-cols-2 sm:gap-x-10 lg:grid-cols-3">
          {groups.map(({ cat, items }) => (
            <details key={cat.id} className="group border-b border-line">
              <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 py-3 font-display font-semibold text-ink marker:hidden [&::-webkit-details-marker]:hidden">
                {cat.name}
                <span className="flex items-center gap-1.5 font-sans text-sm font-normal text-muted">
                  {items.length}
                  <Icon name="chevron-down" className="size-4 transition-transform group-open:rotate-180" />
                </span>
              </summary>
              <ul className="space-y-1.5 pb-3 text-[0.9375rem]">
                {items.map((c) => {
                  const guide = getResources(c.slug).guide;
                  return (
                    <li key={c.slug} className="text-muted">
                      <Link href={c.path} className="text-ink/85 hover:text-accent-700 hover:underline">
                        {c.name}
                      </Link>
                      {guide && (
                        <>
                          <span aria-hidden="true"> · </span>
                          <Link href={guide.path} className="text-accent-600 hover:underline">
                            Guide
                          </Link>
                        </>
                      )}
                    </li>
                  );
                })}
              </ul>
              <Link href={categoryPath(cat.id)} className="mb-4 inline-block text-sm font-semibold text-accent-600 hover:underline">
                {cat.name} overview →
              </Link>
            </details>
          ))}
        </div>
      ) : (
      <div className="columns-1 gap-10 sm:columns-2 lg:columns-3">
        {groups.map(({ cat, items }) => (
          <div key={cat.id} className="mb-8 break-inside-avoid">
            <h3 className="font-display text-base font-semibold text-ink">
              <Link href={categoryPath(cat.id)} className="hover:text-accent-700">
                {cat.name}
              </Link>
            </h3>
            <ul className="mt-3 space-y-1.5 text-[0.9375rem]">
              {items.map((c) => {
                const guide = getResources(c.slug).guide;
                return (
                  <li key={c.slug} className="text-muted">
                    <Link href={c.path} className="text-ink/85 hover:text-accent-700 hover:underline">
                      {c.name}
                    </Link>
                    {guide && (
                      <>
                        <span aria-hidden="true"> · </span>
                        <Link href={guide.path} className="text-accent-600 hover:underline">
                          Guide
                        </Link>
                      </>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
      )}
      <p className="mt-6 text-[0.9375rem] text-muted">
        Prefer to start with the free material?{" "}
        <Link href={guidesHubPath} className="font-semibold text-accent-600 hover:underline">
          All free exam guides
        </Link>
      </p>
    </div>
  );
}
