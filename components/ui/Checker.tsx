/** Pixel checkerboard edge, the brand's signature block pattern. */
export default function Checker({ colors = ["var(--blue)", "transparent"], cols = 12, rows = 2, className = "" }: { colors?: string[]; cols?: number; rows?: number; className?: string }) {
  return (
    <div className={`grid ${className}`} style={{ gridTemplateColumns: `repeat(${cols}, 1fr)` }} aria-hidden="true">
      {Array.from({ length: cols * rows }).map((_, i) => {
        const r = Math.floor(i / cols);
        const c = i % cols;
        return <div key={i} className="aspect-square" style={{ background: colors[(r + c) % colors.length] }} />;
      })}
    </div>
  );
}
