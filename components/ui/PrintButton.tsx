"use client";

export default function PrintButton({ label = "Print checklist" }: { label?: string }) {
  return (
    <button type="button" onClick={() => window.print()} className="no-print label border-2 border-current px-4 py-2.5 transition-colors hover:bg-paper hover:text-ink">
      ⎙ {label}
    </button>
  );
}
