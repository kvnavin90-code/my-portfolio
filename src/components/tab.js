/*
"use client";
import { motion } from "motion/react";
import Link from "next/link";
import { FaHome, FaPhoneAlt, FaProjectDiagram, FaTools, FaUser } from "react-icons/fa";

// neumorphic pop: flat at rest, raised on hover/tap, pressed on click
const pop =
  "rounded-2xl px-2 py-1 transition-all duration-300 ease-out " +
  "hover:-translate-y-1 hover:scale-105 " +
  "hover:shadow-[5px_5px_10px_#c4506a,-5px_-5px_10px_#ff9db0] " +
  "active:translate-y-0 active:scale-95 " +
  "active:shadow-[inset_4px_4px_8px_#c4506a,inset_-4px_-4px_8px_#ff9db0]";

export default function Tab() {
  return (
    <motion.div
      className="fixed bottom-5 md:hidden w-screen text-white flex justify-center items-center"
      initial={{ y: 100, opacity: 0 }}   // start below the viewport
      animate={{ y: 0, opacity: 1 }}     // slide up into place
      transition={{ type: "spring", stiffness: 120, damping: 20 }}
    >
      <nav className="bg-[#ff758f] rounded-4xl shadow-[0_-8px_24px_rgba(255,117,143,0.35),6px_6px_14px_rgba(0,0,0,0.25)] w-screen p-4 flex justify-around items-center px-6">
        <h1 className={`text-2xl font-bold ${pop}`}>KVN</h1>
        <div className="flex justify-around items-center text-2xl w-full">
          <Link className={`flex flex-col items-center gap-1 ${pop}`} href="/">
            <FaHome size={24} />
            <h5 className="font-bold text-base">Home</h5>
          </Link>
          <Link className={`flex flex-col items-center gap-1 ${pop}`} href="/about">
            <FaUser size={22} />
            <h5 className="font-bold text-base">About</h5>
          </Link>
          <Link className={`flex flex-col items-center gap-1 ${pop}`} href="/skills">
            <FaTools size={22} />
            <h5 className="font-bold text-base">Skills</h5>
          </Link>
          <Link className={`flex flex-col items-center gap-1 ${pop}`} href="/projects">
            <FaProjectDiagram size={22} />
            <h5 className="font-bold text-base">Projects</h5>
          </Link>
          <Link className={`flex flex-col items-center gap-1 ${pop}`} href="/contact">
            <FaPhoneAlt size={22} />
            <h5 className="font-bold text-base">Contact</h5>
          </Link>
        </div>
      </nav>
    </motion.div>
  );
}
*/


"use client";
import { motion } from "motion/react";
import Link from "next/link";
import { FaHome, FaPhoneAlt, FaProjectDiagram, FaTools, FaUser } from "react-icons/fa";

// Touch-first neumorphic pop: no sticky hover, instantaneous tactile press
const pop =
  "rounded-2xl transition-all duration-150 ease-out select-none " +
  "[-webkit-tap-highlight-color:transparent] cursor-pointer " +
  "active:scale-95 active:translate-y-0.5 " +
  "active:shadow-[inset_4px_4px_8px_#c4506a,inset_-4px_-4px_8px_#ff9db0]";

export default function Tab() {
  return (
    <motion.div
      className="fixed bottom-3 sm:bottom-5 md:hidden w-full px-3 sm:px-6 text-white flex justify-center items-center z-50 pointer-events-none"
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 120, damping: 20 }}
    >
      <nav className="pointer-events-auto bg-[#ff758f] rounded-3xl sm:rounded-4xl shadow-[0_-8px_24px_rgba(255,117,143,0.35),6px_6px_14px_rgba(0,0,0,0.25)] w-full max-w-lg sm:max-w-xl py-2 px-3 sm:px-5 flex items-center justify-between gap-1 sm:gap-2">
        {/* Logo */}
        <h1 className={`text-[clamp(1.1rem,3.2vw,1.75rem)] font-bold px-2 py-1 ${pop}`}>
          KVN
        </h1>

        {/* Navigation Items */}
        <div className="flex justify-around items-center w-full gap-1">
          <Link
            className={`flex flex-col items-center justify-center p-[clamp(0.2rem,1vw,0.5rem)] min-w-[clamp(44px,14vw,68px)] ${pop}`}
            href="/"
          >
            <FaHome className="text-[clamp(1.15rem,3.8vw,1.6rem)]" />
            <span className="font-semibold text-[clamp(0.65rem,2vw,0.85rem)] leading-tight tracking-tight mt-0.5">
              Home
            </span>
          </Link>

          <Link
            className={`flex flex-col items-center justify-center p-[clamp(0.2rem,1vw,0.5rem)] min-w-[clamp(44px,14vw,68px)] ${pop}`}
            href="/about"
          >
            <FaUser className="text-[clamp(1.05rem,3.5vw,1.5rem)]" />
            <span className="font-semibold text-[clamp(0.65rem,2vw,0.85rem)] leading-tight tracking-tight mt-0.5">
              About
            </span>
          </Link>

          <Link
            className={`flex flex-col items-center justify-center p-[clamp(0.2rem,1vw,0.5rem)] min-w-[clamp(44px,14vw,68px)] ${pop}`}
            href="/skills"
          >
            <FaTools className="text-[clamp(1.05rem,3.5vw,1.5rem)]" />
            <span className="font-semibold text-[clamp(0.65rem,2vw,0.85rem)] leading-tight tracking-tight mt-0.5">
              Skills
            </span>
          </Link>

          <Link
            className={`flex flex-col items-center justify-center p-[clamp(0.2rem,1vw,0.5rem)] min-w-[clamp(44px,14vw,68px)] ${pop}`}
            href="/projects"
          >
            <FaProjectDiagram className="text-[clamp(1.05rem,3.5vw,1.5rem)]" />
            <span className="font-semibold text-[clamp(0.65rem,2vw,0.85rem)] leading-tight tracking-tight mt-0.5">
              Projects
            </span>
          </Link>

          <Link
            className={`flex flex-col items-center justify-center p-[clamp(0.2rem,1vw,0.5rem)] min-w-[clamp(44px,14vw,68px)] ${pop}`}
            href="/contact"
          >
            <FaPhoneAlt className="text-[clamp(1.05rem,3.5vw,1.5rem)]" />
            <span className="font-semibold text-[clamp(0.65rem,2vw,0.85rem)] leading-tight tracking-tight mt-0.5">
              Contact
            </span>
          </Link>
        </div>
      </nav>
    </motion.div>
  );
}

