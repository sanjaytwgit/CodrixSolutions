"use client";
import React from "react";
import { SectionHeading, JoinCard } from "@/components";

export default function JoinSection() {
  return (
    <main>
      <section
        id="join"
        className="section relative overflow-hidden pt-12 pb-48"
      >
        <div className="absolute inset-0 bg-grid bg-[size:24px_24px] opacity-30 pointer-events-none" />
        <div className="container relative">
          <SectionHeading
            eyebrow="Join the Team"
            title="Build with us"
            subtitle="We’re a distributed crew of engineers and designers. If you love craft and velocity, we’d love to meet you."
          />

          <JoinCard
            heading="Open to collaborators"
            info="Designers, frontend engineers, and generalists who care about product quality."
            showButton
          />

          <JoinCard
            heading="Open Roles"
            info={
              <ul className="mt-3 list-disc pl-5 text-codrix-muted space-y-1">
                <li>Frontend Engineer (Next.js + TypeScript)</li>
                <li>Product Designer (Design systems + Prototyping)</li>
                <li>Generalist (Client delivery & QA)</li>
              </ul>
            }
          />
        </div>
      </section>
    </main>
  );
}
