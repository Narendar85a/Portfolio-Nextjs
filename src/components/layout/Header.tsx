"use client";

import Link from "next/link";
import ThemeToggle from "../theme/ThemeToggle";
import { Home, Code, Folder, FileText, BookOpen, Phone } from "lucide-react";
import { useTheme } from "next-themes";

export function Header() {
  const { theme } = useTheme();

  return (
    <>
      <header
        className="fixed top-0 left-0 w-full h-16 z-50 flex items-center backdrop-blur-md"
        style={{
          background: theme === "dark" ? "rgba(0,0,0,0.6)" : "rgba(255,255,255,0.6)",
          WebkitBackdropFilter: "blur(12px)",
          borderBottom: theme === "dark" ? "1px solid #333" : "1px solid #ddd",
          boxShadow: theme === "dark"
            ? "0 0 20px rgba(255,255,255,0.05)"
            : "0 0 20px rgba(0,0,0,0.05)",
        }}
      >
        <div className="container mx-auto flex items-center justify-between px-4 h-full">
          {/* Logo */}
          <Link
            href="/"
            className={`font-bold text-lg ${theme === "dark" ? "text-white" : "text-black"}`}
          >
            NB.
          </Link>

          {/* Navigation */}
          <nav className="flex items-center gap-3 border rounded-full px-4 py-1">
            <Link
              href="/"
              className={`flex items-center px-3 py-1 rounded-full hover:bg-sky-300/30 transition-colors ${
                theme === "dark" ? "text-white" : "text-black"
              }`}
            >
              <Home className="w-4 h-4" />
            </Link>

            <span className={`border-l h-6 ${theme === "dark" ? "border-gray-600" : "border-gray-300"}`} />

            <Link
              href="#projects"
              className={`flex items-center gap-2 px-3 py-1 rounded-full hover:bg-sky-300/30 transition-colors ${
                theme === "dark" ? "text-white" : "text-black"
              }`}
            >
              <Folder className="w-4 h-4" /> Projects
            </Link>

            <Link
              href="#skills"
              className={`flex items-center gap-2 px-3 py-1 rounded-full hover:bg-sky-300/30 transition-colors ${
                theme === "dark" ? "text-white" : "text-black"
              }`}
            >
              <Code className="w-4 h-4" /> Skills
            </Link>

            <Link
              href="#resume"
              className={`flex items-center gap-2 px-3 py-1 rounded-full hover:bg-sky-300/30 transition-colors ${
                theme === "dark" ? "text-white" : "text-black"
              }`}
            >
              <FileText className="w-4 h-4" /> Resume
            </Link>

            <Link
              href="#contact"
              className={`flex items-center gap-2 px-3 py-1 rounded-full hover:bg-sky-300/30 transition-colors ${
                theme === "dark" ? "text-white" : "text-black"
              }`}
            >
              <Phone className="w-4 h-4" /> Contact
            </Link>

            <Link
              href="/blog"
              className={`flex items-center gap-2 px-3 py-1 rounded-full hover:bg-sky-300/30 transition-colors ${
                theme === "dark" ? "text-white" : "text-black"
              }`}
            >
              <BookOpen className="w-4 h-4" /> Blog
            </Link>

            <span className={`border-l h-6 ${theme === "dark" ? "border-gray-600" : "border-gray-300"}`} />

            <ThemeToggle />
          </nav>
        </div>
      </header>

      {/* Push page content below header */}
      <div className="h-16" />
    </>
  );
}
