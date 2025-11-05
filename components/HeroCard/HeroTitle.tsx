"use client";
import { motion } from "framer-motion";
import { HeroHeading } from "@/constants";

export default function HeroTitle() {
  return (
    <motion.h1
      className="mt-6 text-4xl md:text-6xl font-bold tracking-tight text-gradient-animated sticky top-11 md:top-09 z-10"
      variants={{}}
      initial="hidden"
      animate="visible"
      whileHover={{ y: -2, scale: 1.01 }}
      transition={{ type: "ease-out", stiffness: 150, damping: 20 }}
    >
      {HeroHeading.map((word, i) => (
        <motion.span key={i} variants={{}} className="inline-block mr-2">
          {word}
        </motion.span>
      ))}
    </motion.h1>
  );
}
