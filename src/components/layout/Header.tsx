"use client";

import Link from "next/link";
import { useTheme } from "next-themes";
import { useState, useEffect } from "react";
import {
  Home,
  Code,
  Folder,
  FileText,
  BookOpen,
  Phone,
  Menu,
  X,
} from "lucide-react";
import ThemeToggle from "../theme/ThemeToggle";

const NAV_LINKS = [
  { href: "/", label: "Home", icon: Home },
  { href: "#projects", label: "Projects", icon: Folder },
  { href: "#skills", label: "Skills", icon: Code },
  { href: "#resume", label: "Resume", icon: FileText },
  { href: "#contact", label: "Contact", icon: Phone },
  { href: "/blog", label: "Blog", icon: BookOpen },
];

export function Header() {
  const { theme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");

  useEffect(() => {
    setMounted(true);

    const handleScroll = () => {
      let current = "";
      NAV_LINKS.forEach((link) => {
        if (link.href.startsWith("#")) {
          const el = document.querySelector(link.href);
          if (el) {
            const top = el.getBoundingClientRect().top;
            if (top <= 80) current = link.href;
          }
        }
      });
      setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); 

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!mounted) return null;

  const getLinkClasses = (href: string) => {
    const isActive =
      (href === "/" && activeSection === "") ||
      (href.startsWith("#") && activeSection === href) ||
      (href === "/blog" && window.location.pathname === "/blog");

    return `flex items-center gap-1 px-3 py-1.5 transition-all hover:text-sky-500
      ${
        isActive
          ? "text-sky-500 border-b-2 border-sky-500 pb-1"
          : theme === "dark"
          ? "text-gray-200"
          : "text-gray-800"
      }`;
  };

  return (
    <header
      className="fixed top-0 left-0 w-full z-50 backdrop-blur-md"
      style={{
        background:
          theme === "dark"
            ? "rgba(0,0,0,0.7)"
            : "rgba(255,255,255,0.7)",
        borderBottom:
          theme === "dark" ? "1px solid #333" : "1px solid #ddd",
      }}
    >
      <div className="flex items-center justify-around px-4 sm:px-6 h-16 max-w-7xl mx-auto">
        
        <Link
          href="/"
          className={`font-bold text-xl ${
            theme === "dark" ? "text-white" : "text-black"
          }`}
        >
          NB.
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-2">
          {NAV_LINKS.map(({ href, label, icon: Icon }) => (
            <Link key={href} href={href} className={getLinkClasses(href)}>
              <Icon className="w-4 h-4" /> {label}
            </Link>
          ))}
          <ThemeToggle />
        </nav>

        {/* Mobile Toggle */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden p-2 rounded-md hover:bg-gray-200 dark:hover:bg-gray-700"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${
          menuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div
          className={`flex flex-col gap-4 px-6 py-4 ${
            theme === "dark" ? "bg-black text-white" : "bg-white text-black"
          }`}
        >
          {NAV_LINKS.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              onClick={() => setMenuOpen(false)}
              className={getLinkClasses(href)}
            >
              <Icon className="w-5 h-5" /> {label}
            </Link>
          ))}
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
