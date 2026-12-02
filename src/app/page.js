
"use client";

import Model3d from "@/components/model3d";
import { motion } from "motion/react";
import { Kaushan } from "./fonts";

export default function Home() {
  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }, // typing speed
    },
  };

  const letter = {
    hidden: { opacity: 0, x: 30 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { type: "spring", stiffness: 120, damping: 20 },
    },
  };

  const text = "I Am Engineer Cum Developer";

  return (
    <main className="min-h-dvh w-full grid grid-cols-1 md:grid-cols-2 items-center justify-center pt-[clamp(4.5rem,10vh,7rem)] pb-[clamp(5.5rem,12vh,3rem)] md:py-0 px-[clamp(1rem,4vw,3.5rem)] overflow-x-hidden">
      {/* Text Section */}
      <section className="flex flex-col justify-center gap-2 z-10 order-2 md:order-1">
        <motion.p
          className="text-[clamp(2.2rem,6vw,5.5rem)] leading-tight tracking-tight"
          initial={{ opacity: 0, x: -100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ type: "spring", stiffness: 120, damping: 20 }}
        >
          Hi There,
        </motion.p>

        <motion.p
          className="text-[clamp(2.2rem,6vw,5.5rem)] leading-tight tracking-tight"
          initial={{ opacity: 0, x: -100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{
            type: "spring",
            stiffness: 120,
            damping: 20,
            delay: 0.4,
          }}
        >
          I'm{" "}
          <span className={`${Kaushan.className} text-[#E5B80B] font-bold`}>
            Navin
          </span>
        </motion.p>

        <motion.p
          className="text-[clamp(1.1rem,3vw,2rem)] flex flex-wrap gap-x-2 gap-y-1 mt-1 leading-snug"
          variants={container}
          initial="hidden"
          animate="visible"
        >
          {text.split(" ").map((word, wi) => (
            <span
              key={wi}
              className={
                word === "Engineer" || word === "Developer"
                  ? "text-[#ff758f] font-bold"
                  : ""
              }
            >
              {word.split("").map((char, ci) => (
                <motion.span key={ci} variants={letter}>
                  {char}
                </motion.span>
              ))}
            </span>
          ))}
        </motion.p>
      </section>

      {/* 3D Model Section */}
      <section className="flex items-center justify-center order-1 md:order-2 w-full max-h-[42vh] md:max-h-full">
        <motion.div
          className="w-full max-w-[min(100%,480px)] md:max-w-none flex items-center justify-center aspect-square md:aspect-auto"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            type: "spring",
            stiffness: 100,
            damping: 15,
            delay: 0.6,
          }}
        >
          <Model3d />
        </motion.div>
      </section>
    </main>
  );
}

