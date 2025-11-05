"use client";

import React from "react";
import { motion } from "framer-motion";
import { JoinCardProps } from "@/types";

export default function JoinCard({
  heading,
  info,
  showButton = false,
}: JoinCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6 }}
      className="card p-8 flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden group mt-5"
    >
      <motion.div
        className="absolute -z-0 -right-20 -top-20 w-72 h-72 rounded-full bg-codrix-primary/20 blur-blob"
        initial={{ opacity: 0.5, x: 0, y: 0 }}
        animate={{ opacity: 0.6, x: 10, y: -6 }}
        transition={{
          repeat: Infinity,
          repeatType: "reverse",
          duration: 8,
        }}
      />
      <div>
        <motion.h3
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.45 }}
          className="text-xl font-semibold"
        >
          {heading}
        </motion.h3>
        <div className="mt-1 h-[2px] w-10 bg-gradient-to-r from-codrix-primary via-codrix-accent to-codrix-primary transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
        <div className="mt-2 text-codrix-muted max-w-xl">{info}</div>
      </div>

      {showButton && (
        <a
          href="/contact"
          target="_blank"
          rel="noreferrer"
          className="btn relative overflow-hidden"
        >
          <span className="relative z-10">Apply Now</span>
          <span className="pointer-events-none absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
        </a>
      )}
    </motion.div>
  );
}
