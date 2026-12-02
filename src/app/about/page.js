
import AboutAni from "@/components/aboutAnimi";
import React from "react";
import * as motion from "motion/react-client";

const page = () => {
  return (
    <main className="w-full min-h-dvh grid grid-cols-1 md:grid-cols-[35%_65%] lg:grid-cols-[30%_70%] pt-24 sm:pt-28 md:pt-32 pb-24 md:pb-12 px-[clamp(1rem,3vw,3rem)] overflow-x-hidden">
      {/* Visual / Title Section */}
      <motion.section
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: "spring", stiffness: 100, damping: 15 }}
        className="flex flex-col items-center justify-start md:justify-center p-2 md:p-6 md:sticky md:top-28 md:h-[calc(100vh-8rem)]"
      >
        <h1 className="text-[clamp(2.2rem,5vw,4.5rem)] font-bold text-center leading-tight tracking-tight mb-2">
          About Me
        </h1>
        <div className="w-full max-w-[280px] sm:max-w-[340px] md:max-w-full flex items-center justify-center">
          <AboutAni />
        </div>
      </motion.section>

      {/* Content Section */}
      <section className="flex flex-col items-center justify-start py-4 px-2 sm:px-6 md:px-8 gap-[clamp(1.5rem,3.5vh,2.5rem)] max-w-4xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ type: "spring", stiffness: 120, damping: 20, delay: 0.4 }}
          className="flex flex-col gap-2 w-full"
        >
          <h2 className="text-[clamp(1.35rem,2.5vw,2.25rem)] text-center font-bold tracking-tight">
            My Journey
          </h2>
          <p className="text-[clamp(0.95rem,1.4vw,1.35rem)] text-center leading-relaxed text-balance opacity-90">
            I began my career in electrical maintenance, where I developed a
            strong foundation in troubleshooting and reliability. Over time, I
            transitioned into automation engineering, working with PLCs
            (Siemens, Allen Bradley, Mitsubishi), Arduino, and Raspberry Pi to
            bring intelligence and control to machines.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ type: "spring", stiffness: 120, damping: 20, delay: 0.6 }}
          className="flex flex-col gap-2 w-full"
        >
          <h2 className="text-[clamp(1.35rem,2.5vw,2.25rem)] text-center font-bold tracking-tight">
            Expanding into Automation Tools
          </h2>
          <p className="text-[clamp(0.95rem,1.4vw,1.35rem)] text-center leading-relaxed text-balance opacity-90">
            My experience grew to include HMI design, AC drives, and servo
            systems, enabling me to design and implement efficient industrial
            solutions that improved process performance.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ type: "spring", stiffness: 120, damping: 20, delay: 0.8 }}
          className="flex flex-col gap-2 w-full"
        >
          <h2 className="text-[clamp(1.35rem,2.5vw,2.25rem)] text-center font-bold tracking-tight">
            Bridging to Software Development
          </h2>
          <p className="text-[clamp(0.95rem,1.4vw,1.35rem)] text-center leading-relaxed text-balance opacity-90">
            Later, I expanded into programming and application development,
            building dashboards (SCADA), web applications, and mobile
            applications. I also developed notification and alarm systems that
            integrate seamlessly with industrial processes, ensuring real‑time
            monitoring
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ type: "spring", stiffness: 120, damping: 20, delay: 1 }}
          className="flex flex-col gap-2 w-full"
        >
          <h2 className="text-[clamp(1.35rem,2.5vw,2.25rem)] font-bold text-center tracking-tight">
            Now
          </h2>
          <p className="text-[clamp(0.95rem,1.4vw,1.35rem)] text-center leading-relaxed text-balance opacity-90">
            I combine my engineering background with modern frameworks like
            React, Next.js, Node Red, Node.js, Flutter and IoT protocols to design
            solutions that connect machines, data, and people. My vision is to
            bridge industrial automation with digital innovation, creating
            systems that are both powerful and user‑friendly.
          </p>
        </motion.div>
      </section>
    </main>
  );
};

export default page;
