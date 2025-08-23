// "use client";

import "./globals.css";
import type { Metadata } from "next";
import { Provider } from "@/components/theme/Provider";
import { Header } from "@/components/layout/Header";
import MagicalBackground from "@/components/background/MagicalBackground";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "My Portfolio",
  description: "A Next.js app with moonlight background and dark mode",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen bg-background text-foreground flex flex-col relative">
        <Provider>
          <MagicalBackground />
          <Header />
          <main className="flex-1 container mx-auto px-4 py-6 pt-20 relative z-10">
            {children}
          </main>
          <Footer
          linkedin="https://www.linkedin.com/in/narendar-banothu-897992260/"
          github="https://github.com/Narendar85a"
          instagram="https://www.instagram.com/narendar__banothu_/"
          naukari="https://www.naukri.com/mnjuser/profile"
          />  
        </Provider>
      </body>
    </html>
  );
}
