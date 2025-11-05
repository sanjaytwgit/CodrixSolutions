"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";
import { SectionHeading, FormField, ContactInfoCard } from "@/components";
import { infoCards } from "@/constants";

export default function ContactSection() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setTimeout(() => setSent(true), 500);
  };

  return (
    <main>
      <section id="contact" className="section pt-12 pb-48">
        <div className="container">
          <SectionHeading
            eyebrow="Contact"
            title="Let’s start something"
            subtitle="Tell us a bit about your project. No backend is needed; this form just simulates a send."
          />

          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="grid gap-4 md:grid-cols-2 card p-6"
          >
            <FormField label="Name" placeholder="Your name" />
            <FormField
              label="Email"
              placeholder="you@company.com"
              type="email"
            />
            <FormField
              label="Project Type"
              placeholder="Web app / Landing page / Design system"
              className="md:col-span-2"
            />
            <FormField
              label="Message"
              placeholder="What are you looking to build?"
              textarea
              rows={5}
              className="md:col-span-2"
            />
            <div className="md:col-span-2 flex items-center justify-between gap-4">
              <button className="btn" type="submit">
                Send Message
              </button>
              {sent && (
                <span className="text-sm text-codrix-primary">
                  Thanks! We’ll get back to you shortly.
                </span>
              )}
            </div>
          </motion.form>
        </div>

        <div className="container grid md:grid-cols-2 gap-6 mt-10">
          {infoCards.map((card, i) => (
            <ContactInfoCard
              key={i}
              title={card.title}
              description={card.description}
            />
          ))}
        </div>
      </section>
    </main>
  );
}
