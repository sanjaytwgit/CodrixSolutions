"use client";

import React from "react";
import { motion } from "framer-motion";
import { ContactInfoCardProps } from "@/types";

export default function ContactInfoCard({
  title,
  description,
}: ContactInfoCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5 }}
      className="card p-6"
    >
      <motion.h3 className="text-lg font-semibold">{title}</motion.h3>
      <p className="mt-3 text-codrix-muted">{description}</p>
    </motion.div>
  );
}
