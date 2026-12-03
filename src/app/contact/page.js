"use client";

import ConAni from "@/components/conAni";
import React, { useState } from "react";
import { CiLocationOn, CiLinkedin } from "react-icons/ci";
import { MdOutlineEmail, MdCheckCircleOutline, MdErrorOutline } from "react-icons/md";
import { FiSend, FiLoader, FiCopy, FiCheck } from "react-icons/fi";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  // Submission state: 'idle' | 'loading' | 'success' | 'error'
  const [status, setStatus] = useState("idle");
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("kv.navin90@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("loading");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to send message");
      }

      setStatus("success");
      setFormData({
        name: "",
        email: "",
        phone: "",
        message: "",
      });

      setTimeout(() => setStatus("idle"), 6000);
    } catch (err) {
      console.error(err);
      setStatus("error");
      setTimeout(() => setStatus("idle"), 5000);
    }
  };

  return (
   <main className="w-full min-h-dvh flex flex-col justify-start items-center pt-6 md:pt-[clamp(12rem,16vh,18rem)] pb-28 md:pb-[clamp(6rem,14vh,8rem)] px-[clamp(1rem,4vw,3.5rem)] overflow-x-hidden">
      <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-[45%_55%] gap-[clamp(2.5rem,5vw,5rem)] items-start">
        
        {/* Left Column: Recruiter Hook, Direct Info & Animation */}
        <section className="flex flex-col items-center lg:items-start justify-start gap-8 w-full">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: "spring", stiffness: 100, damping: 15 }}
            className="flex flex-col items-center lg:items-start w-full gap-3 text-center lg:text-left"
          >
            {/* Availability Status Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-semibold tracking-wide">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>Open to Automation &amp; IIoT Opportunities</span>
            </div>

            <h1 className="text-[clamp(2.2rem,5vw,3.8rem)] font-bold leading-tight tracking-tight">
              Contact Me.
            </h1>

            <p className="text-[clamp(0.9rem,1.3vw,1.1rem)] opacity-80 max-w-md leading-relaxed">
              Looking for a Senior Automation &amp; IIoT Engineer to bridge factory-floor controls with smart digital ecosystems? Reach out to discuss.
            </p>

            <div className="w-full max-w-[200px] sm:max-w-[240px] my-1">
              <ConAni />
            </div>
          </motion.div>

          <div className="flex flex-col gap-5 w-full">
            {/* Location */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ type: "spring", stiffness: 100, damping: 20, delay: 0.2 }}
              className="flex items-center gap-4"
            >
              <div className="p-3 rounded-2xl bg-[#ff758f]/10 text-[#ff758f] shrink-0">
                <CiLocationOn className="text-[clamp(1.5rem,2.5vw,2.2rem)]" />
              </div>
              <div className="flex flex-col">
                <h2 className="text-[clamp(1rem,1.5vw,1.25rem)] font-bold">Location</h2>
                <p className="text-[clamp(0.85rem,1.1vw,1rem)] opacity-85">
                  Thiruvallur, Tamil Nadu, India - 602001
                </p>
              </div>
            </motion.div>

            {/* E-Mail with One-Click Copy */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ type: "spring", stiffness: 100, damping: 20, delay: 0.35 }}
              className="flex items-center gap-4"
            >
              <div className="p-3 rounded-2xl bg-[#ff758f]/10 text-[#ff758f] shrink-0">
                <MdOutlineEmail className="text-[clamp(1.5rem,2.5vw,2.2rem)]" />
              </div>
              <div className="flex flex-col">
                <h2 className="text-[clamp(1rem,1.5vw,1.25rem)] font-bold">E-Mail</h2>
                <div className="flex items-center gap-2.5 flex-wrap">
                  <Link
                    href="mailto:kv.navin90@gmail.com"
                    className="text-[clamp(0.85rem,1.1vw,1rem)] opacity-85 hover:text-[#ff758f] transition-colors break-all"
                  >
                    kv.navin90@gmail.com
                  </Link>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    title="Copy email address"
                    className="p-1.5 rounded-lg bg-white/5 hover:bg-white/15 text-white/75 hover:text-white transition-colors cursor-pointer"
                  >
                    {copied ? (
                      <FiCheck className="text-emerald-400 text-sm" />
                    ) : (
                      <FiCopy className="text-sm" />
                    )}
                  </button>
                </div>
              </div>
            </motion.div>

            {/* LinkedIn */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ type: "spring", stiffness: 100, damping: 20, delay: 0.5 }}
              className="flex items-center gap-4"
            >
              <div className="p-3 rounded-2xl bg-[#ff758f]/10 text-[#ff758f] shrink-0">
                <CiLinkedin className="text-[clamp(1.5rem,2.5vw,2.2rem)]" />
              </div>
              <div className="flex flex-col">
                <h2 className="text-[clamp(1rem,1.5vw,1.25rem)] font-bold">LinkedIn</h2>
                <Link
                  href="https://www.linkedin.com/in/navin-k-v-9b6b71111"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[clamp(0.85rem,1.1vw,1rem)] opacity-85 hover:text-[#ff758f] transition-colors break-all"
                >
                  linkedin.com/in/navin-kv
                </Link>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Right Column: Recruiter-Ready Direct Message Form */}
        <motion.section
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 100, damping: 20, delay: 0.3 }}
          className="w-full bg-white/[0.03] border border-white/10 backdrop-blur-md rounded-3xl p-5 sm:p-8 shadow-xl"
        >
          <div className="mb-5">
            <h2 className="text-[clamp(1.4rem,2.2vw,2rem)] font-bold tracking-tight">
              Send a Direct Message
            </h2>
            <p className="text-[clamp(0.8rem,1vw,0.95rem)] opacity-75 mt-1">
              Recruiters and hiring managers—drop a note below to schedule a call or discuss a role. I respond within 24 hours.
            </p>
          </div>

          {/* Real-time Success & Error Notifications */}
          <AnimatePresence mode="wait">
            {status === "success" && (
              <motion.div
                key="success"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="mb-4 p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 flex items-center gap-3"
              >
                <MdCheckCircleOutline className="text-2xl shrink-0" />
                <p className="text-sm">
                  Thanks for reaching out! Your message was delivered successfully. I&apos;ll get back to you shortly.
                </p>
              </motion.div>
            )}

            {status === "error" && (
              <motion.div
                key="error"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="mb-4 p-4 rounded-2xl bg-rose-500/10 border border-rose-500/30 text-rose-300 flex items-center gap-3"
              >
                <MdErrorOutline className="text-2xl shrink-0" />
                <p className="text-sm">
                  Something went wrong sending your message. Please try again or email me directly.
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {/* Name & Email (Mandatory) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-xs uppercase tracking-wider font-semibold opacity-75">
                  Your Name <span className="text-[#ff758f]">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Ajay"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 focus:border-[#ff758f] focus:outline-none transition-all text-sm"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs uppercase tracking-wider font-semibold opacity-75">
                  Work / Personal Email <span className="text-[#ff758f]">*</span>
                </label>
                <input
                  type="email"
                  required
                  placeholder="Ajay@company.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 focus:border-[#ff758f] focus:outline-none transition-all text-sm"
                />
              </div>
            </div>

            {/* Phone Number (Optional) */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs uppercase tracking-wider font-semibold opacity-75">
                Phone Number <span className="opacity-50 lowercase font-normal">(optional)</span>
              </label>
              <input
                type="tel"
                placeholder="e.g. +91 98765 43210"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 focus:border-[#ff758f] focus:outline-none transition-all text-sm"
              />
            </div>

            {/* Message Area (Mandatory) */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs uppercase tracking-wider font-semibold opacity-75">
                Message / Role Details <span className="text-[#ff758f]">*</span>
              </label>
              <textarea
                required
                rows={4}
                placeholder="Hi Navin, I came across your portfolio and would like to connect regarding an Automation / IIoT opportunity..."
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-[#ff758f] focus:outline-none transition-all text-sm resize-none"
              />
            </div>

            {/* Submit Button */}
            <motion.button
              type="submit"
              disabled={status === "loading"}
              whileHover={{ scale: status === "loading" ? 1 : 1.02 }}
              whileTap={{ scale: status === "loading" ? 1 : 0.98 }}
              className="mt-2 w-full flex items-center justify-center gap-2 py-3 px-6 rounded-2xl bg-[#ff758f] text-white font-bold cursor-pointer shadow-[0_10px_25px_rgba(255,117,143,0.35)] transition-all disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {status === "loading" ? (
                <>
                  <FiLoader className="animate-spin text-lg" />
                  <span>Sending Message...</span>
                </>
              ) : (
                <>
                  <span>Send Message</span>
                  <FiSend size={16} />
                </>
              )}
            </motion.button>
          </form>
        </motion.section>
      </div>
    </main>
  );
}