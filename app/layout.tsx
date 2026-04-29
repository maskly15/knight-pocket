import Link from "next/link";
import "./globals.css";
import type { ReactNode } from "react";
import { Cinzel, Inter, JetBrains_Mono } from "next/font/google";

const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-cinzel"
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-inter"
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains-mono"
});

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className={`${cinzel.variable} ${inter.variable} ${jetbrainsMono.variable}`}>
        <nav className="top-nav">
          <div className="container top-nav__inner">
            <Link href="/dashboard" className="brand">
              ⚔ Martin
            </Link>
            <div className="top-nav__links">
              <Link href="/dashboard">Dashboard</Link>
              <Link href="/transactions">Transactions</Link>
              <Link href="/transactions/new">New Transaction</Link>
              <Link href="/categories">Categories</Link>
            </div>
          </div>
        </nav>
        <main className="container">{children}</main>
      </body>
    </html>
  );
}
