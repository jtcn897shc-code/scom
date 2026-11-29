/** The repeated "SCOM SCOM SCOM" stacked type from the brand posts. */
export default function Stacked({ word = "SCOM", rows = 5, className = "", stroke = false }: { word?: string; rows?: number; className?: string; stroke?: boolean }) {
  return (
    <div className={`display pointer-events-none select-none leading-[0.8] ${className}`} aria-hidden="true">
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} style={stroke && i % 2 ? { WebkitTextStroke: "2px currentColor", color: "transparent" } : undefined}>
          {word}
        </div>
      ))}
    </div>
  );
}
