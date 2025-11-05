"use client";
import { motion } from "framer-motion";

export default function HeroBackground({ mouseBg }: { mouseBg: string }) {
  return (
    <div className="absolute inset-0 -z-10 overflow-hidden">
      <video
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        poster="/og.png"
        className="w-full h-full object-cover brightness-75 saturate-125"
      >
        <source src="/animations.mp4" type="video/mp4" />
      </video>

      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: mouseBg }}
      />
      <div className="absolute inset-0 bg-[radial-gradient(1000px_600px_at_120%_-10%,rgba(37,99,235,0.20),transparent_60%),radial-gradient(800px_500px_at_-20%_10%,rgba(34,211,238,0.16),transparent_60%),linear-gradient(to_bottom,rgba(11,18,32,0.35),rgba(11,18,32,0.75))]" />
      <motion.div
        initial={{ y: -8, opacity: 0.9 }}
        animate={{ y: 8, opacity: 0.9 }}
        transition={{
          repeat: Infinity,
          repeatType: "reverse",
          duration: 6,
          ease: "easeInOut",
        }}
        className="absolute -top-20 -right-20 w-80 h-80 rounded-full bg-codrix-primary/30 blur-blob"
      />
      <motion.div
        initial={{ y: 10, opacity: 0.8 }}
        animate={{ y: -10, opacity: 0.8 }}
        transition={{
          repeat: Infinity,
          repeatType: "reverse",
          duration: 7.5,
          ease: "easeInOut",
        }}
        className="absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-codrix-accent/30 blur-blob"
      />
    </div>
  );
}
