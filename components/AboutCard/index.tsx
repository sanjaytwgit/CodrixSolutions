"use client";
import React from "react";
import { motion } from "framer-motion";
import { AboutCardProps } from "@/types";

interface AboutCardPropsExtended extends AboutCardProps {
  fromLeft?: boolean;
}

export default function AboutCard({
  title,
  description,
  fromLeft = true,
}: AboutCardPropsExtended) {
  return (
    <motion.div
      initial={{ opacity: 0, x: fromLeft ? -150 : 150 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6 }}
      className="card p-6 group text-codrix-muted hover:text-codrix-text transition relative overflow-hidden group hover:shadow-glow"
    >
      <motion.h3
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.45, delay: 0.1 }}
        className="text-xl font-semibold"
      >
        {title}
      </motion.h3>
      <div className="mt-1 h-[2px] w-10 bg-gradient-to-r from-codrix-primary via-codrix-accent to-codrix-primary transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
      <p className="mt-3 text-codrix-muted">{description}</p>
    </motion.div>
  );
}
