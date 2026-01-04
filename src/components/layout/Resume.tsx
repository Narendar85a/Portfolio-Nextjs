"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Dialog, DialogContent, DialogTrigger, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Eye, Download } from "lucide-react";
import { SectionHeader } from "../sections/SectionHeader";
import { useTheme } from "next-themes";

export default function Resume() {
  const { theme } = useTheme();
  const resumeUrl = "/NarendarResume.pdf";

  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <section id="resume" className="py-16 lg:py-24">
      <div className="container mx-auto px-4 flex flex-col items-center">
        <SectionHeader eyebrow="My Resume" />

        <Card
          className="w-full max-w-3xl shadow-2xl rounded-3xl backdrop-blur-md transition-colors"
          style={{
            background:
              theme === "dark" ? "rgba(20,20,20,0.6)" : "rgba(255,255,255,0.6)",
            border: theme === "dark" ? "1px solid #333" : "1px solid #ddd",
          }}
        >
          <CardContent className="flex flex-col md:flex-row justify-center items-center gap-6 md:gap-8 py-12">
            <Dialog>
              <DialogTrigger asChild>
                <Button
                  className={`cursor-pointer flex items-center gap-2 px-8 sm:px-10 py-4 sm:py-5 text-base sm:text-lg font-semibold rounded-lg shadow-md transition 
                  ${theme === "dark" ? "bg-white/10 text-white hover:opacity-90" : "bg-gray-100 text-black hover:opacity-90"}`}
                >
                  View CV
                  <Eye className="w-5 sm:w-6 h-5 sm:h-6" />
                </Button>
              </DialogTrigger>

              <DialogContent className="sm:max-w-[768px] w-full p-4 border-none shadow-lg">
                <DialogHeader>
                  <DialogTitle>My Resume</DialogTitle>
                </DialogHeader>
                <embed
                  src={resumeUrl}
                  type="application/pdf"
                  className="w-full h-[800px] sm:h-[900px] rounded-md"
                />
              </DialogContent>
            </Dialog>

            <a
              href={resumeUrl}
              download="NarendarResume.pdf"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button
                className={`cursor-pointer flex items-center gap-2 px-8 sm:px-10 py-4 sm:py-5 text-base sm:text-lg font-semibold rounded-lg shadow-md transition 
                ${theme === "dark" ? "bg-white/10 text-white hover:opacity-90" : "bg-gray-100 text-black hover:opacity-90"}`}
              >
                Download CV
                <Download className="w-5 sm:w-6 h-5 sm:h-6" />
              </Button>
            </a>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
