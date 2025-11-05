"use client";
import { motion } from "framer-motion";
import { Features } from "@/constants";

export default function HeroFeatures() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.15, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-3"
    >
      {Features.map((item, i) => (
        <motion.div
          key={item}
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4, delay: i * 0.04 }}
          whileHover={{ y: -4, scale: 1.02 }}
          className="card px-4 py-3 text-center text-sm text-codrix-muted hover:text-codrix-text transition relative overflow-hidden group hover:shadow-glow"
        >
          <div
            className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity"
            style={{
              background:
                "radial-gradient(400px circle at 50% 50%, rgba(34,211,238,0.08), transparent 40%)",
            }}
          />
          {item}
        </motion.div>
      ))}
    </motion.div>
  );
}
