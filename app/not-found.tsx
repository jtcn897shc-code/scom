import Link from "next/link";

export default function NotFound() {
  return (
    <section className="wrap flex min-h-[80svh] flex-col justify-center pt-24">
      <p className="label text-pink">404</p>
      <h1 className="display mt-4 text-[clamp(4rem,14vw,12rem)]">Lost on campus</h1>
      <p className="mt-6 max-w-lg text-lg text-paper/80">That page doesn&apos;t exist. Try searching the manual with ⌘K, or head home.</p>
      <Link href="/" className="label mt-8 w-fit bg-green px-6 py-4 text-ink">Back home →</Link>
    </section>
  );
}
