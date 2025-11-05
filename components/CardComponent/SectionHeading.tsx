"use client";
import { ReactNode } from "react";
import { motion } from "framer-motion";
import AnimatedWords from "./AnimatedWords";

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow?: ReactNode;
  title: ReactNode;
  subtitle?: ReactNode;
}) {
  return (
    <div className="text-center mb-12 group">
      {eyebrow ? (
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.8 }}
          transition={{ duration: 0.4 }}
          className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-lg text-codrix-muted"
        >
          {eyebrow}
        </motion.div>
      ) : null}
      <motion.h2
        whileHover={{ y: -2, scale: 1.01 }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        className="mt-4 text-3xl md:text-4xl font-semibold flow-root"
      >
        <AnimatedWords
          text={String(title)}
          className="text-gradient-animated"
        />
        <span className="block mt-2 mx-auto h-[2px] w-16 bg-gradient-to-r from-codrix-primary via-codrix-accent to-codrix-primary transform origin-center scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
      </motion.h2>
      {subtitle ? (
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.8 }}
          transition={{ duration: 0.45, delay: 0.1 }}
          className="mt-3 text-codrix-muted max-w-2xl mx-auto"
        >
          {subtitle}
        </motion.p>
      ) : null}
    </div>
  );
}
