import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { GeistMono } from "geist/font/mono";
import "./globals.css";
import Nav from "@/components/layout/Nav";
import Footer from "@/components/layout/Footer";
import CommandPalette from "@/components/layout/CommandPalette";
import SmoothScroll from "@/components/motion/SmoothScroll";

const general = localFont({
  src: "./fonts/GeneralSans-Variable.woff2",
  variable: "--font-general",
  weight: "200 700",
  display: "swap",
});

export const metadata: Metadata = {
  title: { default: "SCOM International · School Outreach Ministry", template: "%s · SCOM International" },
  description:
    "The living manual for starting and running a School Outreach Ministry (SCOM), from Jesus Is Lord Church Worldwide. Transforming lives. Transforming campuses. Transforming nations.",
};

export const viewport: Viewport = {
  themeColor: "#020202",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${general.variable} ${GeistMono.variable} antialiased`}>
      <body className="min-h-svh">
        <SmoothScroll />
        <Nav />
        <CommandPalette />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
