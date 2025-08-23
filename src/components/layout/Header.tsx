"use client";

import Link from "next/link";
import ThemeToggle from "../theme/ThemeToggle";
import { Home, Code, Folder, FileText, BookOpen, Phone, Menu, X } from "lucide-react";
import { useTheme } from "next-themes";
import { useState } from "react";

export function Header() {
  const { theme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <header
        className="fixed top-0 left-0 w-full h-16 z-50 backdrop-blur-md"
        style={{
          background:
            theme === "dark" ? "rgba(0,0,0,0.7)" : "rgba(255,255,255,0.7)",
          WebkitBackdropFilter: "blur(12px)",
          borderBottom: theme === "dark" ? "1px solid #333" : "1px solid #ddd",
          boxShadow:
            theme === "dark"
              ? "0 2px 8px rgba(255,255,255,0.05)"
              : "0 2px 8px rgba(0,0,0,0.05)",
        }}
      >
        <div className="container mx-auto flex items-center justify-between px-4 sm:px-6 h-full">
          {/* Logo */}
          <Link
            href="/"
            className={`font-bold text-lg sm:text-xl ${
              theme === "dark" ? "text-white" : "text-black"
            }`}
          >
            NB.
          </Link>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden p-3 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-sky-500"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>

          {/* Desktop Navigation */}
          <nav
            className={`hidden md:flex items-center gap-3 px-4 py-1.5 rounded-full shadow-md transition-colors ${
              theme === "dark"
                ? "bg-black/40 shadow-white/10"
                : "bg-white/40 shadow-black/10"
            }`}
          >
            <Link
              href="/"
              className={`flex items-center px-3 py-1.5 rounded-full hover:bg-sky-300/30 transition-colors ${
                theme === "dark" ? "text-white" : "text-black"
              }`}
            >
              <Home className="w-4 h-4" />
            </Link>
            <Link
              href="#projects"
              className={`flex items-center gap-2 px-3 py-1.5 rounded-full hover:bg-sky-300/30 transition-colors ${
                theme === "dark" ? "text-white" : "text-black"
              }`}
            >
              <Folder className="w-4 h-4" /> Projects
            </Link>
            <Link
              href="#skills"
              className={`flex items-center gap-2 px-3 py-1.5 rounded-full hover:bg-sky-300/30 transition-colors ${
                theme === "dark" ? "text-white" : "text-black"
              }`}
            >
              <Code className="w-4 h-4" /> Skills
            </Link>
            <Link
              href="#resume"
              className={`flex items-center gap-2 px-3 py-1.5 rounded-full hover:bg-sky-300/30 transition-colors ${
                theme === "dark" ? "text-white" : "text-black"
              }`}
            >
              <FileText className="w-4 h-4" /> Resume
            </Link>
            <Link
              href="#contact"
              className={`flex items-center gap-2 px-3 py-1.5 rounded-full hover:bg-sky-300/30 transition-colors ${
                theme === "dark" ? "text-white" : "text-black"
              }`}
            >
              <Phone className="w-4 h-4" /> Contact
            </Link>
            <Link
              href="/blog"
              className={`flex items-center gap-2 px-3 py-1.5 rounded-full hover:bg-sky-300/30 transition-colors ${
                theme === "dark" ? "text-white" : "text-black"
              }`}
            >
              <BookOpen className="w-4 h-4" /> Blog
            </Link>
            <ThemeToggle />
          </nav>
        </div>

        {/* Mobile Navigation */}
        {menuOpen && (
          <div
            className={`md:hidden absolute top-16 left-0 w-full min-h-[calc(100vh-4rem)] flex flex-col gap-4 px-6 py-6 shadow-lg transition-all duration-300 ease-in-out ${
              theme === "dark" ? "bg-black/95 text-white" : "bg-white/95 text-black"
            }`}
          >
            <Link
              href="/"
              onClick={() => setMenuOpen(false)}
              className="flex items-center gap-3 py-3 text-lg hover:bg-sky-300/20 rounded-lg transition-colors"
            >
              <Home className="w-5 h-5" /> Home
            </Link>
            <Link
              href="#projects"
              onClick={() => setMenuOpen(false)}
              className="flex items-center gap-3 py-3 text-lg hover:bg-sky-300/20 rounded-lg transition-colors"
            >
              <Folder className="w-5 h-5" /> Projects
            </Link>
            <Link
              href="#skills"
              onClick={() => setMenuOpen(false)}
              className="flex items-center gap-3 py-3 text-lg hover:bg-sky-300/20 rounded-lg transition-colors"
            >
              <Code className="w-5 h-5" /> Skills
            </Link>
            <Link
              href="#resume"
              onClick={() => setMenuOpen(false)}
              className="flex items-center gap-3 py-3 text-lg hover:bg-sky-300/20 rounded-lg transition-colors"
            >
              <FileText className="w-5 h-5" /> Resume
            </Link>
            <Link
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="flex items-center gap-3 py-3 text-lg hover:bg-sky-300/20 rounded-lg transition-colors"
            >
              <Phone className="w-5 h-5" /> Contact
            </Link>
            <Link
              href="/blog"
              onClick={() => setMenuOpen(false)}
              className="flex items-center gap-3 py-3 text-lg hover:bg-sky-300/20 rounded-lg transition-colors"
            >
              <BookOpen className="w-5 h-5" /> Blog
            </Link>
            <div className="py-3">
              <ThemeToggle />
            </div>
          </div>
        )}
      </header>

      {/* Push content below header */}
      <div className="h-16" />
    </>
  );
}