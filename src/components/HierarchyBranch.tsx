import Link from "next/link";
import type { ReactNode } from "react";

type BranchProps = {
  label: string;
  href: string;
  current: boolean;
  expanded: boolean;
  nested?: boolean;
  children: ReactNode;
};

// The link and the disclosure have separate targets, including without JavaScript.
export default function HierarchyBranch({ label, href, current, expanded, nested, children }: BranchProps) {
  return (
    <div className="relative text-sm [overflow-wrap:anywhere]">
      <Link
        href={href}
        aria-current={current ? "page" : undefined}
        className={`mr-11 flex min-h-11 items-center py-2 pr-1 hover:text-accent ${nested ? "pl-6" : "pl-4 font-semibold"} ${current ? "font-semibold text-accent" : nested ? "text-muted" : ""}`}
      >
        {label}
      </Link>
      <details open={expanded}>
        <summary
          className="hierarchy-toggle absolute right-0 top-0 flex size-11 cursor-pointer list-none items-center justify-center rounded text-lg text-muted hover:bg-oil-800 marker:content-none"
          aria-label={`Subtopics for ${label}`}
        >
          <span aria-hidden="true">+</span>
          <span aria-hidden="true">−</span>
        </summary>
        {children}
      </details>
    </div>
  );
}
