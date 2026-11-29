import type { ReactNode } from "react";

/** Marks copy written for this draft that the page owner still needs to review. */
export default function Draft({ owner, children, inline = false }: { owner: string; children?: ReactNode; inline?: boolean }) {
  const tag = (
    <span className="label inline-flex items-center gap-1.5 bg-yellow px-1.5 py-0.5 text-[0.65rem] text-ink" title={`Draft copy. Review by ${owner}.`}>
      <span aria-hidden="true">✎</span> Draft · review: {owner}
    </span>
  );
  if (inline || !children) return tag;
  return (
    <div className="relative">
      <div className="mb-3">{tag}</div>
      {children}
    </div>
  );
}
