"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { HeroFeatures, HeroTitle, HeroBackground } from ".";

export default function Hero() {
  const [mouseBg, setMouseBg] = useState<string>(
    "radial-gradient(600px circle at 50% 50%, rgba(34,211,238,0.06), transparent 40%)"
  );

  const handleMpuseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setMouseBg(
      `radial-gradient(600px circle at ${x}% ${y}%, rgba(34,211,238,0.06), transparent 40%)`
    );
  };

  return (
    <section
      id="home"
      style={{ paddingTop: "9rem", paddingBottom: "9rem" }}
      className="section relative overflow-hidden"
      onMouseMove={handleMpuseMove}
    >
      <HeroBackground mouseBg={mouseBg} />

      <div className="container relative">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-lg text-codrix-muted">
            Building for speed, beauty, and impact
          </span>

          <HeroTitle />

          <p className="mt-5 text-codrix-muted text-lg md:text-xl max-w-2xl mx-auto">
            From high-converting landing pages to robust web apps. Crafted with
            care, optimized for performance.
          </p>

          <div className="mt-8 flex items-center justify-center gap-4">
            <Link href="/contact" className="btn">
              Start a Project
            </Link>
            <Link href="/services" className="btn-outline">
              Explore Services
            </Link>
          </div>
        </motion.div>

        <HeroFeatures />
      </div>
    </section>
  );
}
