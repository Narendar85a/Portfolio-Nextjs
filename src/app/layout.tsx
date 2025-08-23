// "use client";

import "./globals.css";
import type { Metadata } from "next";
import { Provider } from "@/components/theme/Provider";
import MagicalBackground from "@/components/background/MagicalBackground";

export const metadata: Metadata = {
  title: "My Portfolio",
  description: "A Next.js Portfolio with moonlight background and dark mode",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen bg-background text-foreground flex flex-col relative">
        <Provider>
          <MagicalBackground />

          {/* Main content */}
          <main className="flex-1 w-full max-w-7xl mx-auto px-4 py-6 pt-20 relative z-10">
            {children}
          </main>

          
        </Provider>
      </body>
    </html>
  );
}
