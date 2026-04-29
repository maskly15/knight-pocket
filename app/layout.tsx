import Link from "next/link";
import "./globals.css";
import type { ReactNode } from "react";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <nav className="container" style={{ display: "flex", gap: 12 }}>
          <Link href="/dashboard">Dashboard</Link>
          <Link href="/transactions">Transactions</Link>
          <Link href="/transactions/new">New Transaction</Link>
          <Link href="/categories">Categories</Link>
        </nav>
        <main className="container">{children}</main>
      </body>
    </html>
  );
}
