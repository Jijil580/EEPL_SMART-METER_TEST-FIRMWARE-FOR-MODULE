import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Interlock Management",
  description: "Dashboard for materials, purchases, sales, and stock",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased bg-gray-50 text-gray-900`}>
        <div className="min-h-screen grid grid-cols-1 md:grid-cols-[240px_1fr]">
          <aside className="border-b md:border-b-0 md:border-r bg-white">
            <div className="p-4 border-b">
              <span className="font-semibold">Interlock</span>
            </div>
            <nav className="p-2 space-y-1">
              <Link href="/" className="block px-3 py-2 rounded hover:bg-gray-100">Dashboard</Link>
              <Link href="/materials" className="block px-3 py-2 rounded hover:bg-gray-100">Materials</Link>
              <Link href="/suppliers" className="block px-3 py-2 rounded hover:bg-gray-100">Suppliers</Link>
              <Link href="/customers" className="block px-3 py-2 rounded hover:bg-gray-100">Customers</Link>
              <Link href="/purchases" className="block px-3 py-2 rounded hover:bg-gray-100">Purchases</Link>
              <Link href="/sales" className="block px-3 py-2 rounded hover:bg-gray-100">Sales</Link>
            </nav>
          </aside>
          <main className="p-4 md:p-6">{children}</main>
        </div>
      </body>
    </html>
  );
}
