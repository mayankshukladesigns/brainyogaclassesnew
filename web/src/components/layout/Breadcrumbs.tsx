import Link from "next/link";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbLd } from "@/lib/seo";

/*
 * Breadcrumbs from the design (blocks.py crumbs): muted links, "/" separators,
 * the current page in plum. Also writes the matching BreadcrumbList JSON-LD
 * from the same `items`.
 */
export type Crumb = { label: string; href?: string };

export function Breadcrumbs({ items, className = "mb-9" }: { items: readonly Crumb[]; className?: string }) {
  return (
    <nav aria-label="Breadcrumb" className={`text-[15px] text-muted ${className}`}>
      <ol className="flex flex-wrap items-center">
        {items.map((item, i) => (
          <li key={item.label} className="flex items-center">
            {i > 0 && (
              <span aria-hidden="true" className="mx-2.5">
                /
              </span>
            )}
            {item.href ? (
              <Link href={item.href} className="text-muted hover:text-focus">
                {item.label}
              </Link>
            ) : (
              <span aria-current="page" className="font-semibold text-ink">
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
      <JsonLd data={breadcrumbLd(items)} />
    </nav>
  );
}
