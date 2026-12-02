// components/AnimatedLayout.js
"use client";
import { AnimatePresence, motion } from "motion/react";
import { usePathname } from "next/navigation";

export default function AnimatedLayout({ children }) {
  const pathname = usePathname();

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
      key={pathname}
      initial={{opacity:0,y:40}}
      animate={{opacity:1,y:0}}
      exit={{opacity:0,y:-40}}
      transition={{duration:0.5,ease:'easeInOut'}}
      >
        {children}
        </motion.div>   
    </AnimatePresence>
  );
}
