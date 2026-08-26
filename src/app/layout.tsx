import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

// Lokal eingebettet (statt next/font/google), damit Build & Entwicklung
// nicht von einer Verbindung zu Google Fonts abhängen.
const fredoka = localFont({
  variable: "--font-fredoka",
  src: [
    { path: "./fonts/fredoka-500.woff2", weight: "500", style: "normal" },
    { path: "./fonts/fredoka-600.woff2", weight: "600", style: "normal" },
    { path: "./fonts/fredoka-700.woff2", weight: "700", style: "normal" },
  ],
  display: "swap",
});

const nunito = localFont({
  variable: "--font-nunito",
  src: [
    { path: "./fonts/nunito-400.woff2", weight: "400", style: "normal" },
    { path: "./fonts/nunito-600.woff2", weight: "600", style: "normal" },
    { path: "./fonts/nunito-700.woff2", weight: "700", style: "normal" },
    { path: "./fonts/nunito-800.woff2", weight: "800", style: "normal" },
  ],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Kreationen – handgemachte Babykleidung",
  description:
    "Selbstgenähte Babysocken, Jäckchen, Hosen und Pullis zum Anschauen, Liken und Verlieben.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="de" className={`${fredoka.variable} ${nunito.variable} h-full`}>
      <body className="flex min-h-full flex-col bg-cream text-ink antialiased">
        <Nav />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
