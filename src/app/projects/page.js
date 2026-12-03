"use client";

import React, { useState } from "react";
import { motion } from "motion/react";
import {
  FiCpu,
  FiActivity,
  FiLayers,
  FiBell,
  FiPackage,
  FiCode,
  FiChevronDown,
  FiChevronUp,
  FiArrowRight,
  FiShield,
  FiServer,
} from "react-icons/fi";

const CATEGORIES = [
  "All Projects",
  "PLC & Servo Systems",
  "Real-Time IIoT & Alerts",
  "Operations & Apps",
];

const PROJECTS = [
  {
    id: "plc-servo-logic",
    title: "PLC & Multi-Axis Servo Logic Troubleshooting & Modifications",
    category: "PLC & Servo Systems",
    status: "Plant Commissioned",
    isInDev: false,
    icon: FiCpu,
    pipeline: [
      "Siemens / AB / Mitsubishi",
      "PROFINET / EtherNet/IP",
      "SINAMICS / Kinetix Servo",
      "Machine Optimization",
    ],
    challenge:
      "Production bottlenecks, machine cycle delays, and evolving process requirements in manufacturing equipment.",
    solution:
      "Diagnosed complex Ladder, STL, SCL, and S7-GRAPH routines and engineered custom PLC and multi-axis servo motion modifications tailored to management and process targets.",
    impact:
      "Improved machine cycle reliability, resolved recurring servo synchronization faults, and adapted legacy lines to new production specs without costly OEM retrofits.",
    specs: {
      platforms: "Siemens S7-1500/300, Allen-Bradley ControlLogix, Mitsubishi",
      drives: "SINAMICS S120/G120, Kinetix 6000/6500/5700",
      protocols: "PROFINET, PROFIBUS DP, EtherNet/IP CIP Motion, DeviceNet",
      safety: "Pilz PNOZ safety relays, Safe Torque Off (STO)",
    },
  },
  {
    id: "multi-machine-monitoring",
    title: "Multi-Machine PLC Real-Time Monitoring System",
    category: "Real-Time IIoT & Alerts",
    status: "Production Live",
    isInDev: false,
    icon: FiActivity,
    pipeline: [
      "Multi-Vendor PLCs",
      "Industrial Ethernet",
      "Node-RED Server",
      "Unified Live Dashboard",
    ],
    challenge:
      "Isolated machine controllers forced engineers to walk the shop floor and connect laptops individually to check running status and cycle parameters.",
    solution:
      "Built a unified real-time telemetry system polling multiple Siemens and Allen-Bradley PLCs simultaneously into a centralized Node-RED & web dashboard.",
    impact:
      "Consolidated multi-machine live status, production counts, and operating parameters onto a single screen without expensive proprietary SCADA seat licenses.",
    specs: {
      platforms: "Siemens S7-1500/300 & Allen-Bradley ControlLogix",
      drives: "Node-RED (S7 & CIP Ethernet/IP nodes), Node.js",
      protocols: "S7 Comm, EtherNet/IP, TCP/IP, WebSockets",
      safety: "Read-only non-intrusive tag polling with auto-reconnect recovery",
    },
  },
  {
    id: "operation-interlocks-monitoring",
    title: "Operation-Wise Interlocks Monitoring for Fast Troubleshooting",
    category: "PLC & Servo Systems",
    status: "Plant Deployed",
    isInDev: false,
    icon: FiLayers,
    pipeline: [
      "Sequence & Interlock Bits",
      "PLC Diagnostic Logic",
      "Operation-Step UI",
      "Root-Cause Isolation",
    ],
    challenge:
      "Machine sequence holds during auto-cycle caused prolonged downtime because operators and technicians couldn't quickly see which sensor or interlock blocked the step.",
    solution:
      "Designed an operation-wise interlock visualization system mapping every machine sequence step to its exact permissive sensors, valves, and safety conditions in real time.",
    impact:
      "Eliminated guesswork during line stoppages—technicians pinpoint the exact missing interlock within seconds instead of tracing PLC logic online.",
    specs: {
      platforms: "TIA Portal, Studio 5000, WinCC / Web HMI",
      drives: "Step-by-step permissive bit mapping & first-out fault capture",
      protocols: "PROFINET, EtherNet/IP, OPC / WebSocket bridge",
      safety: "Clear separation of safety-circuit trips vs. process permissives",
    },
  },
  {
    id: "critical-breakdown-alerts",
    title: "Critical Machine Breakdown Mobile Alert System",
    category: "Real-Time IIoT & Alerts",
    status: "Production Live",
    isInDev: false,
    icon: FiBell,
    pipeline: [
      "PLC Fault Registers",
      "Node-RED Event Engine",
      "Alert Routing",
      "Instant Mobile Push",
    ],
    challenge:
      "Delayed awareness of sudden critical machine breakdowns led to extended Mean Time to Respond (MTTR) across shifts.",
    solution:
      "Engineered an automated fault-detection pipeline in Node-RED that monitors critical PLC alarm bits and pushes instant breakdown alerts with fault descriptions to mobile devices.",
    impact:
      "Accelerated maintenance response times by alerting engineers the moment a critical fault triggers, complete with machine ID and fault code.",
    specs: {
      platforms: "Siemens & Allen-Bradley PLCs, Raspberry Pi / Edge Server",
      drives: "Node-RED rule engine, mobile notification & email APIs",
      protocols: "Industrial Ethernet, HTTPS / REST Webhooks, SMTP",
      safety: "Debounce filtering & priority routing to prevent alert fatigue",
    },
  },
  {
    id: "spare-parts-inventory",
    title: "Multi-Division Spare Parts & Inventory App",
    category: "Operations & Apps",
    status: "Production Live",
    isInDev: false,
    icon: FiPackage,
    pipeline: [
      "Mobile Barcode Scan",
      "AppSheet Logic",
      "Multi-Division DB",
      "Role-Based Access",
    ],
    challenge:
      "Manual logbooks for electrical and automation spares across divisions created stock discrepancies and slow part lookups during breakdowns.",
    solution:
      "Developed a mobile-first inventory app with integrated barcode scanning, multi-location stock tracking (Inward & Consumed), stock-limit validation, and PIN-based role access.",
    impact:
      "Digitized 100% of spare-parts movements across divisions, prevented over-issuing beyond available stock, and gave instant visibility into critical part locations.",
    specs: {
      platforms: "Android / iOS Mobile & Desktop Browser",
      drives: "AppSheet relational schema (Materials, Locations, Inward, Consumed)",
      protocols: "Cloud sync, QR / Barcode camera scanning",
      safety: "Numeric role-based permissions & form-level quantity validation",
    },
  },
  {
    id: "custom-industrial-apps",
    title: "Custom OT/IT Applications & Engineering Tools on Demand",
    category: "Operations & Apps",
    status: "In Development",
    isInDev: true,
    icon: FiCode,
    pipeline: [
      "Plant Requirement",
      "Node-RED / Next.js / Flutter",
      "PLC / DB Integration",
      "Tailored Solution",
    ],
    challenge:
      "Off-the-shelf software rarely fits specialized shop-floor workflows, predictive maintenance reporting needs, or rapid field engineering calculations.",
    solution:
      "Currently architecting modular web, mobile, and edge applications—expanding engineering utilities (allSolve) and customizable plant analytics tailored to evolving operational requirements.",
    impact:
      "Deliver lightweight, brand-independent digital tools that connect shop-floor PLCs and databases with clean, operator-friendly interfaces.",
    specs: {
      platforms: "Next.js, React, Flutter, Node.js, Raspberry Pi",
      drives: "Firebase, Supabase, SQL, REST & WebSocket APIs",
      protocols: "PROFINET, EtherNet/IP, MQTT, HTTP/JSON",
      safety: "Decoupled architecture keeping OT control networks isolated & safe",
    },
  },
];

export default function ProjectsPage() {
  const [selectedCategory, setSelectedCategory] = useState("All Projects");
  const [expandedId, setExpandedId] = useState(null);

  const filteredProjects =
    selectedCategory === "All Projects"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === selectedCategory);

  const toggleSpecs = (id) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <main className="w-full min-h-dvh flex flex-col justify-start items-center pt-6 md:pt-40 pb-28 md:pb-14 px-[clamp(1rem,4vw,3.5rem)] overflow-x-hidden">
      <div className="w-full max-w-6xl flex flex-col items-center">
        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 100, damping: 18 }}
          className="flex flex-col items-center text-center max-w-3xl gap-3"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-semibold tracking-wide">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>11+ Years Shop-Floor Automation &amp; IIoT Execution</span>
          </div>

          <h1 className="text-[clamp(2rem,4.5vw,3.5rem)] font-bold leading-tight tracking-tight">
            Projects &amp; <span className="text-[#ff758f]">Industrial Solutions.</span>
          </h1>

          <p className="text-[clamp(0.9rem,1.2vw,1.05rem)] opacity-80 leading-relaxed">
            Real-world PLC &amp; servo modifications, multi-machine monitoring systems, interlock diagnostics, and custom OT/IT applications built for manufacturing reliability.
          </p>
        </motion.div>

        {/* Category Filter Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.15 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-2"
        >
          {CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            const count =
              category === "All Projects"
                ? PROJECTS.length
                : PROJECTS.filter((p) => p.category === category).length;

            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`relative px-4 py-2 rounded-2xl text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                  isActive
                    ? "text-white"
                    : "text-white/65 hover:text-white bg-white/[0.03] border border-white/10"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeProjectTab"
                    transition={{ type: "spring", stiffness: 350, damping: 28 }}
                    className="absolute inset-0 rounded-2xl bg-[#ff758f] shadow-[0_6px_20px_rgba(255,117,143,0.35)]"
                  />
                )}
                <span className="relative z-10">
                  {category} ({count})
                </span>
              </button>
            );
          })}
        </motion.div>

        {/* Projects Grid */}
        <div className="mt-10 w-full grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
          {filteredProjects.map((project, index) => {
            const IconComponent = project.icon;
            const isExpanded = expandedId === project.id;

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  type: "spring",
                  stiffness: 110,
                  damping: 20,
                  delay: index * 0.05,
                }}
                className="w-full bg-white/[0.03] border border-white/10 hover:border-[#ff758f]/45 backdrop-blur-md rounded-3xl p-5 sm:p-7 shadow-xl transition-colors flex flex-col justify-between"
              >
                <div>
                  {/* Top Row: Icon + Category & Status Badge */}
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <div className="flex items-center gap-2.5">
                      <div className="p-2.5 rounded-2xl bg-[#ff758f]/10 text-[#ff758f] shrink-0">
                        <IconComponent className="text-lg sm:text-xl" />
                      </div>
                      <span className="text-xs font-semibold tracking-wide uppercase opacity-75">
                        {project.category}
                      </span>
                    </div>

                    {project.isInDev ? (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-[11px] font-semibold">
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
                        {project.status}
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-[11px] font-semibold">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                        {project.status}
                      </span>
                    )}
                  </div>

                  {/* Project Title */}
                  <h2 className="text-[clamp(1.15rem,1.8vw,1.45rem)] font-bold leading-snug tracking-tight">
                    {project.title}
                  </h2>

                  {/* Signal / Architecture Pipeline */}
                  <div className="mt-4 flex flex-wrap items-center gap-1.5 p-3 rounded-2xl bg-black/25 border border-white/10 text-[11px] sm:text-xs font-mono">
                    {project.pipeline.map((step, i) => (
                      <React.Fragment key={step}>
                        <span className="px-2 py-0.5 rounded-lg bg-white/[0.06] text-white/90">
                          {step}
                        </span>
                        {i < project.pipeline.length - 1 && (
                          <FiArrowRight className="text-[#ff758f] shrink-0" />
                        )}
                      </React.Fragment>
                    ))}
                  </div>

                  {/* Challenge -> Solution -> Impact */}
                  <div className="mt-5 flex flex-col gap-3 text-[clamp(0.85rem,1.05vw,0.95rem)] leading-relaxed">
                    <p className="opacity-85">
                      <span className="font-bold text-[#ff758f]">Challenge: </span>
                      {project.challenge}
                    </p>
                    <p className="opacity-85">
                      <span className="font-bold text-sky-300">Solution: </span>
                      {project.solution}
                    </p>
                    <p className="opacity-95">
                      <span
                        className={`font-bold ${
                          project.isInDev ? "text-amber-300" : "text-emerald-300"
                        }`}
                      >
                        {project.isInDev ? "Goal: " : "Impact: "}
                      </span>
                      {project.impact}
                    </p>
                  </div>
                </div>

                {/* Expandable System Architecture & Specs */}
                <div className="mt-6 pt-4 border-t border-white/10">
                  <button
                    type="button"
                    onClick={() => toggleSpecs(project.id)}
                    className="w-full flex items-center justify-between py-2.5 px-4 rounded-2xl bg-[#ff758f]/10 hover:bg-[#ff758f]/20 border border-[#ff758f]/30 text-[#ff758f] text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
                  >
                    <span>
                      {isExpanded
                        ? "Hide Technical Architecture"
                        : "View Technical Architecture"}
                    </span>
                    {isExpanded ? <FiChevronUp size={16} /> : <FiChevronDown size={16} />}
                  </button>

                  {isExpanded && (
                    <motion.div
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.2 }}
                      className="mt-3 p-4 rounded-2xl bg-black/30 border border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs"
                    >
                      <div className="flex items-start gap-2">
                        <FiCpu className="text-[#ff758f] mt-0.5 shrink-0" />
                        <div>
                          <p className="font-semibold opacity-60">Platforms</p>
                          <p className="mt-0.5 opacity-95">{project.specs.platforms}</p>
                        </div>
                      </div>

                      <div className="flex items-start gap-2">
                        <FiServer className="text-sky-300 mt-0.5 shrink-0" />
                        <div>
                          <p className="font-semibold opacity-60">Systems &amp; Stack</p>
                          <p className="mt-0.5 opacity-95">{project.specs.drives}</p>
                        </div>
                      </div>

                      <div className="flex items-start gap-2">
                        <FiActivity className="text-emerald-300 mt-0.5 shrink-0" />
                        <div>
                          <p className="font-semibold opacity-60">Protocols</p>
                          <p className="mt-0.5 opacity-95">{project.specs.protocols}</p>
                        </div>
                      </div>

                      <div className="flex items-start gap-2">
                        <FiShield className="text-[#ff758f] mt-0.5 shrink-0" />
                        <div>
                          <p className="font-semibold opacity-60">Reliability &amp; Safety</p>
                          <p className="mt-0.5 opacity-95">{project.specs.safety}</p>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </main>
  );
}