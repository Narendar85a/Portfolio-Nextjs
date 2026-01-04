"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import { CheckCircle } from "lucide-react";
import { useTheme } from "next-themes";
import image1 from "@/assets/image1.png";
import image2 from "@/assets/image2.png";
import image3 from "@/assets/image3.png";
import image4 from "@/assets/image4.jpg";
import { Card } from "@/components/sections/Card";
import { SectionHeader } from "@/components/sections/SectionHeader";

const technologies = [
  {
    img: image4,
    alt: "Lego Verse Module Pvt. Ltd. Logo",
    title: "Ai Avatara",
    tagline: "Lego Verse Module Pvt. Ltd.",
    dates: "Aug 2023 – Present",
    focusArea: "Frontend ",
    results: [
      { title: "Developed features for AI Avatara chatbot" },
      { title: "Designed UI/UX components" },
      { title: "Optimized codebase for performance" },
    ],
  },
  {
    img: image2,
    alt: "Iolar Technologies Pvt. Ltd. Logo",
    title: "Mechanic in your Area",
    tagline: "Iolar Technologies Pvt. Ltd.",
    dates: "Dec 2022 – May 2023",
    focusArea: "Frontend",
    results: [
      { title: "Refined front-end features with senior devs" },
      { title: "Implemented UI/UX based on user research" },
      { title: "Built reusable React components" },
    ],
  },
  {
    img: image1,
    alt: "Flipkart Clone image",
    title: "Flipkart Clone",
    tagline: "E-Commerce Platform",
    dates: "2023",
    focusArea: "Frontend",
    results: [
      { title: "Role-based Buyer, Seller, Delivery portals" },
      { title: "MongoDB for centralized data & real-time sync" },
      { title: "Material UI for clean, responsive UI" },
    ],
  },
  {
    img: image3,
    alt: "Portfolio Website image",
    title: "Portfolio Website",
    tagline: "Showcasing Projects & Blogs",
    dates: "2025",
    focusArea: "Frontend",
    results: [
      { title: "Built with Next.js and Tailwind CSS" },
      { title: "Fully responsive with clean navigation" },
      { title: "Dynamic blog section and contact form" },
    ],
  },
];

export default function Projects() {
  const { theme } = useTheme();
  const [mounted, setMounted] = useState(false);

useEffect(() => {
  setMounted(true);
}, []);

if (!mounted) return null;

  return (
    <section id="journey" className="pb-16 lg:py-24 flex justify-center">
      <div className="container">
        <SectionHeader
          eyebrow="My Journey"
          title="Experience & Projects"
          description="Explore my professional experience and key projects."
        />
        <div className="mt-10 md:mt-20 flex flex-col gap-20">
          {technologies.map((tech, index) => (
            <Card
              key={`${tech.title}-${index}`}
              className="px-8 pt-8 pb-0 md:pt-12 md:px-10 lg:pt-16 lg:px-20 sticky "
              style={{
                top: `calc(64px + ${index * 40}px)`,
                background:
                  theme === "dark"
                    ? "rgba(0, 0, 0, 0.6)"
                    : "rgba(255, 255, 255, 0.8)",
                backdropFilter: "blur(12px)",
                WebkitBackdropFilter: "blur(12px)",
                border:
                  theme === "dark"
                    ? "1px solid rgba(255, 255, 255, 0.1)"
                    : "1px solid rgba(0, 0, 0, 0.1)",
                boxShadow:
                  theme === "dark"
                    ? "0 0 20px rgba(255, 255, 255, 0.05)"
                    : "0 0 20px rgba(0, 0, 0, 0.05)",
                borderRadius: "1rem",
              }}
            >
              <div className="lg:grid lg:grid-cols-2 lg:gap-16">
                <div className="lg:pb-16 flex flex-col justify-between">
                  <div>
                    <div className="bg-gradient-to-r from-emerald-300 to-sky-400 inline-flex gap-2 font-bold uppercase tracking-widest text-sm text-transparent bg-clip-text">
                      <span>{tech.title}</span>
                      <span>•</span>
                      <span>{tech.focusArea}</span>
                    </div>
                    <h3
                      className={`font-serif text-2xl mt-2 md:mt-5 md:text-4xl ${
                        theme === "dark" ? "text-white" : "text-gray-900"
                      }`}
                    >
                      {tech.tagline}
                    </h3>
                    {tech.dates && (
                      <p
                        className={`mt-1 text-sm md:text-base ${
                          theme === "dark" ? "text-white/40" : "text-gray-500"
                        }`}
                      >
                        {tech.dates}
                      </p>
                    )}
                  </div>

                  <hr
                    className={`border-t-2 mt-4 md:mt-5 ${
                      theme === "dark" ? "border-white/5" : "border-gray-300/20"
                    }`}
                  />

                  <ul className="flex flex-col gap-4 mt-4 md:mt-5">
                    {tech.results.map((result, i) => (
                      <li
                        key={i}
                        className={`flex gap-2 text-sm md:text-base ${
                          theme === "dark" ? "text-white/50" : "text-gray-600"
                        }`}
                      >
                        <CheckCircle
                          className={`size-5 md:size-6 ${
                            theme === "dark" ? "text-emerald-300" : "text-emerald-500"
                          }`}
                        />
                        <span>{result.title}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div
                  className={`relative mt-8 md:mt-0 lg:mt-0 ${
                    theme === "dark" ? "shadow-lg shadow-white/10 rounded-lg" : "shadow-lg shadow-black/10 rounded-lg"
                  }`}
                >
                  <Image
                    src={tech.img}
                    alt={tech.alt}
                    className="lg:absolute lg:h-full lg:w-auto lg:max-w-none rounded-lg"
                  />
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
