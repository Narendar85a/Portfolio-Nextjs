"use client";
import React from "react";
import { FaReact, FaGithub, FaHtml5, FaCss3Alt, FaGitAlt } from "react-icons/fa";
import { SiNextdotjs, SiRedux, SiTailwindcss, SiBootstrap, SiAntdesign, SiTypescript, SiJavascript, SiMui } from "react-icons/si";

import { Card, CardContent } from "@/components/ui/card";
import { SectionHeader } from "@/components/sections/SectionHeader";

const skills = [
  { icon: <FaReact className="w-7 h-7 sm:w-8 sm:h-8 text-sky-500" />, title: "React.js" },
  { icon: <SiNextdotjs className="w-7 h-7 sm:w-8 sm:h-8 text-gray-800 dark:text-gray-200" />, title: "Next.js" }, 
  { icon: <SiRedux className="w-7 h-7 sm:w-8 sm:h-8 text-purple-500" />, title: "Redux" },
  { icon: <SiTailwindcss className="w-7 h-7 sm:w-8 sm:h-8 text-cyan-500" />, title: "Tailwind CSS" },
  { icon: <SiBootstrap className="w-7 h-7 sm:w-8 sm:h-8 text-indigo-600" />, title: "Bootstrap" },
  { icon: <SiAntdesign className="w-7 h-7 sm:w-8 sm:h-8 text-red-500" />, title: "Ant Design" },
  { icon: <FaCss3Alt className="w-7 h-7 sm:w-8 sm:h-8 text-blue-500" />, title: "CSS" },
  { icon: <FaHtml5 className="w-7 h-7 sm:w-8 sm:h-8 text-orange-500" />, title: "HTML" },
  { icon: <SiJavascript className="w-7 h-7 sm:w-8 sm:h-8 text-yellow-500" />, title: "JavaScript" },
  { icon: <SiTypescript className="w-7 h-7 sm:w-8 sm:h-8 text-blue-600" />, title: "TypeScript" },
  { icon: <FaGitAlt className="w-7 h-7 sm:w-8 sm:h-8 text-orange-600" />, title: "Git" },
  { icon: <FaGithub className="w-7 h-7 sm:w-8 sm:h-8 text-black dark:text-white" />, title: "GitHub" },
  { icon: <SiMui className="w-7 h-7 sm:w-8 sm:h-8 text-blue-600" />, title: "MaterialUI"}
];

export default function Skills() {
  return (
    <section id="skills" className="py-16 lg:py-24">
      <div className="container mx-auto px-4">
        <SectionHeader
          eyebrow="Technical Proficiency"
          title="Skills"
          description="Technologies and tools I work with"
        />

        <div className="mt-12 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 sm:gap-8 justify-items-center">
          {skills.map((item, index) => (
            <Card
              key={index}
              className="w-full max-w-[180px] sm:max-w-[200px] h-[100px] sm:h-[110px] hover:-rotate-3 transition duration-300 relative overflow-hidden bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-lg rounded-lg"
            >
              <CardContent className="flex flex-col sm:flex-row items-center justify-center h-full space-y-2 sm:space-y-0 sm:space-x-3">
                <div className="bg-gray-100 dark:bg-white/10 rounded-lg shadow-md p-2 flex items-center justify-center">
                  {item.icon}
                </div>
                <h3 className="font-semibold text-sm sm:text-base text-gray-900 dark:text-white text-center">
                  {item.title}
                </h3>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
