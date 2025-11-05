"use client";
import { AnimatedWordsProps } from "@/types";
import { motion } from "framer-motion";

const container = (delay = 0) => ({
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: { delay, staggerChildren: 0.06 },
  },
});

const child = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function AnimatedWords({
  text,
  className,
  delay = 0,
  once = true,
}: AnimatedWordsProps) {
  const words = text.split(/\s+/);
  return (
    <motion.span
      className={className}
      variants={container(delay)}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount: 0.6 }}
    >
      {words.map((w, i) => (
        <motion.span
          key={`${w}-${i}`}
          variants={child}
          className="inline-block mr-2"
        >
          {w}
        </motion.span>
      ))}
    </motion.span>
  );
}
