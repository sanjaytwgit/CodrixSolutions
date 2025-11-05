"use client";
import React from "react";
import { motion } from "framer-motion";
import { SectionHeading } from "@/components";
import { services } from "@/constants";

function ServiceSection() {
  return (
    <main>
      <section id="services" className="section pt-12 pb-48">
        <div className="container">
          <SectionHeading
            eyebrow="Services"
            title="What we do"
            subtitle="A focused set of capabilities to plan, design, and ship performant products."
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((s, i) => (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: i * 0.06 }}
                whileHover={{ y: -6, scale: 1.02 }}
                className="card p-6 group hover:shadow-glow transition relative overflow-hidden"
              >
                <div
                  className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity"
                  style={{
                    background:
                      "radial-gradient(600px circle at var(--x,50%) var(--y,50%), rgba(34,211,238,0.08), transparent 40%)",
                  }}
                />
                <div className="flex items-start justify-between">
                  <motion.h3
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.6 }}
                    transition={{ duration: 0.45, delay: 0.02 }}
                    whileHover={{ y: -2 }}
                    className="text-lg font-semibold"
                  >
                    {s.title}
                  </motion.h3>
                  <div className="size-2 rounded-full bg-codrix-primary/60 group-hover:bg-codrix-accent/70 transition"></div>
                </div>
                <div className="mt-1 h-[2px] w-8 bg-gradient-to-r from-codrix-primary via-codrix-accent to-codrix-primary transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
                <p className="mt-3 text-codrix-muted">{s.desc}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {s.tags.map((t) => (
                    <span
                      key={t}
                      className="text-xs px-2 py-1 rounded-md bg-white/5 border border-white/10 text-codrix-muted"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

export default ServiceSection;
