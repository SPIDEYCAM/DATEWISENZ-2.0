import type { Metadata } from "next";
import {
  Bricolage_Grotesque,
  Geist,
  Geist_Mono,
  Oswald,
  Playfair_Display,
} from "next/font/google";
import { AppShell, Navbar } from "@/components/layout";
import "./globals.css";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-sans",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
});

const oswald = Oswald({
  subsets: ["latin"],
  variable: "--font-oswald",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});

export const metadata: Metadata = {
  title: {
    default: "DateWiseNZ — NZ Contract & Working Day Calculator",
    template: "%s | DateWiseNZ",
  },
  description:
    "Professional New Zealand property and business sale agreement date calculator for legal, settlement, and condition planning.",
  icons: {
    icon: "/images/datewise-calendar-round-cream.svg",
    shortcut: "/images/datewise-calendar-round-cream.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-NZ"
      suppressHydrationWarning
      className={`${geist.variable} ${geistMono.variable} ${bricolage.variable} ${oswald.variable} ${playfair.variable}`}
    >
      <body className="flex min-h-screen flex-col bg-background text-foreground">
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{if(localStorage.getItem("datewise-theme")==="dark"){document.documentElement.classList.add("dark");}}catch(e){}})();`,
          }}
        />
        <Navbar />
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
