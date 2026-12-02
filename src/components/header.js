
"use client";
import { motion } from "motion/react";
import Link from "next/link";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/skills", label: "Skills" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
];

const pop =
  "rounded-2xl px-[clamp(0.4rem,0.8vw,1rem)] py-1 cursor-pointer transition-all duration-300 ease-out select-none whitespace-nowrap " +
  "[-webkit-tap-highlight-color:transparent] " +
  

  "[&]:hover:-translate-y-1 [&]:hover:scale-105 " +
  "[&]:hover:shadow-[8px_8px_16px_#c4506a,-8px_-8px_16px_#ff9db0] " +
  "[&]:active:translate-y-0 [&]:active:scale-95 " +
  "[&]:active:shadow-[inset_5px_5px_10px_#c4506a,inset_-5px_-5px_10px_#ff9db0] " +

  "pointer-coarse:hover:translate-y-0 pointer-coarse:hover:scale-100 pointer-coarse:hover:shadow-none " +
  "pointer-coarse:active:translate-y-0.5 pointer-coarse:active:scale-95 " +
  "pointer-coarse:active:shadow-[inset_5px_5px_10px_#c4506a,inset_-5px_-5px_10px_#ff9db0]";

export default function Header() {
  return (
    <motion.header
      className="p-4 absolute top-3 w-screen text-white hidden md:flex justify-center"
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 120, damping: 20 }}
    >
      <nav className="bg-[#ff758f] rounded-4xl shadow-[0_10px_30px_rgba(255,117,143,0.35),-6px_-6px_16px_rgba(255,255,255,0.08)] w-full md:w-3/4 lg:w-2/3 xl:w-1/2 p-4 flex justify-between items-center gap-2 lg:gap-4">
        {/* logo pops on hover too */}
        <h1 className={`text-[clamp(1.25rem,2.2vw,2.5rem)] font-bold ${pop}`}>
          KVN
        </h1>

        {/* menu links on the right */}
        <div className="foSG flex gap-[clamp(0.25rem,0.6vw,1rem)] items-center text-[clamp(0.85rem,1.15vw,1.25rem)]">
          {links.map((item) => (
            <Link key={item.href} href={item.href} className={`font-bold ${pop}`}>
              {item.label}
            </Link>
          ))}
        </div>
      </nav>
    </motion.header>
  );
}