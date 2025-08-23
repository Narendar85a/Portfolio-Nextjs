"use client";

import { motion, useAnimation } from "framer-motion";
import { useEffect } from "react";
import {
  FaPlane,
  FaGamepad,
  FaPenNib,
  FaBook,
  FaMusic,
  FaFilm,
  FaHiking,
  FaBicycle,
  FaCamera,
  FaGlobe,
} from "react-icons/fa";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { Card, CardContent } from "@/components/ui/card";

const hobbies = [
  {
    icon: <FaPlane size={22} className="text-sky-500 dark:text-sky-300" />,
    title: "Paragliding & Travel",
    color: "text-sky-500 dark:text-sky-300",
  },
  {
    icon: <FaGamepad size={22} className="text-indigo-500 dark:text-indigo-300" />,
    title: "Gaming & Tech Exploration",
    color: "text-indigo-500 dark:text-indigo-300",
  },
  {
    icon: <FaPenNib size={22} className="text-pink-500 dark:text-pink-300" />,
    title: "Blogging & Writing",
    color: "text-pink-500 dark:text-pink-300",
  },
  {
    icon: <FaBook size={22} className="text-yellow-600 dark:text-yellow-400" />,
    title: "Reading",
    color: "text-yellow-600 dark:text-yellow-400",
  },
  {
    icon: <FaMusic size={22} className="text-purple-500 dark:text-purple-300" />,
    title: "Listening to Music",
    color: "text-purple-500 dark:text-purple-300",
  },
  {
    icon: <FaFilm size={22} className="text-red-500 dark:text-red-300" />,
    title: "Movies & Series",
    color: "text-red-500 dark:text-red-300",
  },
  {
    icon: <FaHiking size={22} className="text-green-500 dark:text-green-300" />,
    title: "Hiking",
    color: "text-green-500 dark:text-green-300",
  },
  {
    icon: <FaBicycle size={22} className="text-blue-500 dark:text-blue-300" />,
    title: "Cycling",
    color: "text-blue-500 dark:text-blue-300",
  },
  {
    icon: <FaCamera size={22} className="text-pink-600 dark:text-pink-400" />,
    title: "Photography",
    color: "text-pink-600 dark:text-pink-400",
  },
  {
    icon: <FaGlobe size={22} className="text-orange-500 dark:text-orange-300" />,
    title: "Exploring Cultures",
    color: "text-orange-500 dark:text-orange-300",
  },
];

export default function Hobbies() {
  const controls = useAnimation();

  useEffect(() => {
    const loop = async () => {
      while (true) {
        await controls.start({
          x: ["0%", "-100%"],
          transition: { duration: 40, ease: "linear" }, // smooth scroll
        });
        await controls.set({ x: "0%" });
      }
    };
    loop();
  }, [controls]);

  return (
    <section id="hobbies" className="py-16 lg:py-24">
      <div className="container mx-auto px-4">
        <SectionHeader
          eyebrow="What I Love"
          title="Hobbies"
          description="Some things I enjoy doing when I'm not coding."
        />

        <div
          className="mt-12 lg:mt-20 overflow-hidden relative"
          style={{
            maskImage:
              "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
            WebkitMaskImage:
              "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
          }}
        >
          <motion.div
            className="flex gap-6 flex-none"
            animate={controls}
          >
            {[...new Array(2)].fill(0).map((_, index) => (
              <div key={index} className="flex gap-6 flex-none">
                {hobbies.map((item, i) => (
                  <Card
                    key={i}
                    className="w-[180px] sm:w-[200px] md:w-[220px] h-[110px] transition duration-300 relative overflow-hidden border border-gray-200 dark:border-gray-700 rounded-xl bg-white dark:bg-gray-800 hover:shadow-2xl hover:scale-105 flex-shrink-0"
                  >
                    <CardContent className="flex flex-row items-center justify-center h-full p-3">
                      <div
                        className={`size-12 bg-gray-100 dark:bg-white/10 rounded-lg shadow-md flex items-center justify-center ${item.color}`}
                      >
                        {item.icon}
                      </div>
                      <h3 className="font-semibold text-sm sm:text-base text-gray-900 dark:text-white text-left ml-3 leading-snug">
                        {item.title}
                      </h3>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

