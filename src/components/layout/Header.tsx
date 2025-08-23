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
    <header
      className="fixed top-0 left-0 w-full z-50 backdrop-blur-md"
      style={{
        background:
          theme === "dark" ? "rgba(0,0,0,0.7)" : "rgba(255,255,255,0.7)",
        borderBottom: theme === "dark" ? "1px solid #333" : "1px solid #ddd",
      }}
    >
      <div className="flex items-center justify-between px-4 sm:px-6 h-16 max-w-7xl mx-auto">
        {/* Logo */}
        <Link
          href="/"
          className={`font-bold text-lg sm:text-xl ${
            theme === "dark" ? "text-white" : "text-black"
          }`}
        >
          NB.
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-3 px-4 py-1.5 rounded-full shadow-md">
          <Link href="/" className="flex items-center gap-1 px-3 py-1.5 hover:text-sky-500">
            <Home className="w-4 h-4" /> Home
          </Link>
          <Link href="#projects" className="flex items-center gap-1 px-3 py-1.5 hover:text-sky-500">
            <Folder className="w-4 h-4" /> Projects
          </Link>
          <Link href="#skills" className="flex items-center gap-1 px-3 py-1.5 hover:text-sky-500">
            <Code className="w-4 h-4" /> Skills
          </Link>
          <Link href="#resume" className="flex items-center gap-1 px-3 py-1.5 hover:text-sky-500">
            <FileText className="w-4 h-4" /> Resume
          </Link>
          <Link href="#contact" className="flex items-center gap-1 px-3 py-1.5 hover:text-sky-500">
            <Phone className="w-4 h-4" /> Contact
          </Link>
          <Link href="/blog" className="flex items-center gap-1 px-3 py-1.5 hover:text-sky-500">
            <BookOpen className="w-4 h-4" /> Blog
          </Link>
          <ThemeToggle />
        </nav>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden p-2 rounded-md hover:bg-gray-200 dark:hover:bg-gray-700"
        >
          {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      <div
        className={`md:hidden transition-all duration-300 overflow-hidden ${
          menuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div
          className={`flex flex-col px-6 py-4 gap-4 ${
            theme === "dark" ? "bg-black text-white" : "bg-white text-black"
          }`}
        >
          <Link href="/" onClick={() => setMenuOpen(false)} className="flex items-center gap-2">
            <Home className="w-5 h-5" /> Home
          </Link>
          <Link href="#projects" onClick={() => setMenuOpen(false)} className="flex items-center gap-2">
            <Folder className="w-5 h-5" /> Projects
          </Link>
          <Link href="#skills" onClick={() => setMenuOpen(false)} className="flex items-center gap-2">
            <Code className="w-5 h-5" /> Skills
          </Link>
          <Link href="#resume" onClick={() => setMenuOpen(false)} className="flex items-center gap-2">
            <FileText className="w-5 h-5" /> Resume
          </Link>
          <Link href="#contact" onClick={() => setMenuOpen(false)} className="flex items-center gap-2">
            <Phone className="w-5 h-5" /> Contact
          </Link>
          <Link href="/blog" onClick={() => setMenuOpen(false)} className="flex items-center gap-2">
            <BookOpen className="w-5 h-5" /> Blog
          </Link>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
