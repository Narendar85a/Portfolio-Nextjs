"use client";

import { useState, useEffect } from "react";
import { Github, Instagram, Linkedin, Globe } from "lucide-react";
import { useTheme } from "next-themes";

interface FooterProps {
  linkedin: string;
  github: string;
  instagram: string;
  naukari: string;
}

export default function Footer({ linkedin, github, instagram, naukari }: FooterProps) {
  const { theme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const background = theme === "dark" ? "bg-gray-900" : "bg-white";
  const textColor = theme === "dark" ? "text-gray-100" : "text-gray-800";
  const borderColor = theme === "dark" ? "border-gray-700" : "border-gray-200";

  return (
    <footer className={`${background} ${textColor} border-t ${borderColor} py-8 transition-colors duration-300`}>
      <div className="container mx-auto flex flex-col md:flex-row items-center justify-between px-6">
        <p className="text-sm md:text-base mb-4 md:mb-0">
          © {new Date().getFullYear()} Narendar Banothu All Rights Reserved.
        </p>

        <div className="flex gap-6">
          <a
            href={linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-blue-600 transition-colors"
            aria-label="LinkedIn"
          >
            <Linkedin size={24} />
          </a>

          <a
            href={github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-gray-800 dark:hover:text-gray-300 transition-colors"
            aria-label="GitHub"
          >
            <Github size={24} />
          </a>

          <a
            href={instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-pink-600 dark:hover:text-pink-400 transition-colors"
            aria-label="Instagram"
          >
            <Instagram size={24} />
          </a>

          <a
            href={naukari}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-green-600 dark:hover:text-green-400 transition-colors"
            aria-label="Naukri"
          >
            <Globe size={24} />
          </a>
        </div>
      </div>
    </footer>
  );
}
