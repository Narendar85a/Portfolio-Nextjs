"use client";

import { motion } from "framer-motion";
import { Typewriter } from "react-simple-typewriter";
import Image from "next/image";
import ImageAi from "@/assets/images/memoji-computer.png";
import { SectionHeader } from "../sections/SectionHeader";

export default function Hero() {
  return (
    <main className="flex flex-col items-center justify-center bg-background">
      <section className="flex flex-col items-center justify-center min-h-screen w-full px-4 sm:px-6 md:px-8 pt-8 md:pt-12">
        {/* Main Hero Row */}
        <div className="container mx-auto flex flex-col md:flex-row items-center justify-center md:gap-4 gap-8">
          {/* Left Content */}
          <div>
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center md:text-left flex flex-col items-center md:items-start"
          >
            <h1 className="text-[1.8rem] sm:text-4xl md:text-5xl font-extrabold flex items-center gap-2 justify-center md:justify-start text-foreground dark:text-foreground">
              HI THERE!{" "}
              <motion.span
                className="inline-block"
                animate={{ rotate: [0, 20, -10, 20, 0] }}
                transition={{ repeat: Infinity, duration: 2 }}
              >
                👋
              </motion.span>
            </h1>

            <p className="mt-1 text-[1.2rem] sm:text-2xl md:text-3xl lg:text-4xl font-extrabold text-primary dark:text-primary leading-tight">
              <Typewriter
                words={["I'M NARENDAR BANOTHU", "FRONTEND DEVELOPER"]}
                loop={true}
                typeSpeed={80}
                deleteSpeed={100}
                delaySpeed={2000}
                cursor
                cursorStyle="|"
              />
            </p>
          </motion.div>
          </div>
          {/* Right Image */}
          <div className="flex justify-center md:justify-start">
            <Image
              src={ImageAi}
              alt="Profile"
              width={200}
              height={200}
              className="object-contain sm:w-[220px] md:w-[240px] lg:w-[260px]"
              priority
            />
          </div>
        </div>

        {/* Introduction & What I Do */}
        <div className="max-w-4xl mx-auto text-center md:text-left space-y-5 mt-8 md:mt-12 px-4 sm:px-0">
          <SectionHeader eyebrow="let me introduce my self" />
          <p className="text-base sm:text-lg leading-relaxed">
            I fell in love with programming and I have at least learnt something, I think… 🤷‍♂️
          </p>
          <p className="text-base sm:text-lg leading-relaxed">
            {`My field of Interest's are building new Web Technologies and Products and`}{" "}
            <br className="hidden sm:inline" />
            also in areas related to <strong>ReactJs, JavaScript, NextJs.</strong>
          </p>
          <p className="text-base sm:text-lg leading-relaxed">
            Whenever possible, I also apply my passion for developing products with Modern{" "}
            <br className="hidden sm:inline" />
            <strong>Javascript Library and Frameworks</strong> like <strong>React.js and Next.js</strong>
          </p>

          <div className="border-t border-gray-300 dark:border-gray-700 my-5 md:my-7"></div>

          <SectionHeader eyebrow="What I Do" />
          <ul className="list-disc list-inside space-y-2 sm:space-y-3 text-base sm:text-lg text-foreground dark:text-foreground">
            <li>Building modern, responsive, and scalable web applications</li>
            <li>Frontend engineering with React.js & Next.js</li>
            <li>Designing smooth and interactive user interfaces</li>
            <li>Exploring AI-powered applications and integrations</li>
          </ul>
        </div>
      </section>
    </main>
  );
}
