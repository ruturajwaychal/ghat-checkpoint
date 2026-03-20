import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Adventure & Code",
  description: "Exploring the world through topography and technology.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body suppressHydrationWarning className={`${inter.className} h-screen w-screen flex flex-col`}>
        <main className="flex-1 relative w-full h-full">
          {children}
        </main>
      </body>
    </html>
  );
}