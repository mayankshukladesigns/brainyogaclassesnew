import type { MDXComponents } from "mdx/types";
import { isValidElement, type ReactNode } from "react";
import { headingId } from "@/lib/heading-id";

/*
 * How blog MDX renders (BlogMemory.dc.html … article body). Required by @next/mdx
 * with the App Router. Also used by /privacy. MDX comes only from repo files in
 * src/content/, compiled at build time, with no remark/rehype plugins (SECURITY-PROMPT §1.6).
 */
function textOf(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(textOf).join("");
  if (isValidElement<{ children?: ReactNode }>(node)) return textOf(node.props.children);
  return "";
}

/** The centre's address and phone, on a soft lavender box. */
function ContactLine({ children }: { children: ReactNode }) {
  return <div className="mb-2.5 rounded-[14px] bg-lavender-50 px-[18px] py-3.5 [&_p]:m-0">{children}</div>;
}

const components: MDXComponents = {
  h2: ({ children }) => (
    <h2
      id={headingId(textOf(children))}
      className="mt-11 mb-3.5 scroll-mt-6 text-[32px] leading-[1.15] font-extrabold tracking-[-0.8px] text-balance text-ink max-sm:text-[26px] max-sm:tracking-[-0.5px]"
    >
      {children}
    </h2>
  ),
  p: ({ children }) => <p className="mt-0 mb-[18px]">{children}</p>,
  ul: ({ children }) => (
    <ul className="mt-0 mb-[22px] grid list-none gap-2.5 p-0">
      {children}
    </ul>
  ),
  li: ({ children }) => (
    <li className="grid grid-cols-[22px_1fr] items-start gap-3">
      <span aria-hidden="true" className="mt-[9px] size-3 rounded-pill bg-coral" />
      <span>{children}</span>
    </li>
  ),
  strong: ({ children }) => <strong className="font-bold text-ink">{children}</strong>,
  a: ({ href = "", children }) => (
    <a href={href} className="font-semibold text-ink">
      {children}
    </a>
  ),
  ContactLine,
};

export function useMDXComponents(): MDXComponents {
  return components;
}
