"use client";
import { SectionHeading, AboutCard } from "@/components";
import { AboutData } from "@/constants";

export default function AboutSection() {
  return (
    <main>
      <section id="about" className="section pt-12 pb-48">
        <div className="container">
          <SectionHeading
            eyebrow="About Us"
            title="Our mission & vision"
            subtitle="We craft digital products that feel effortless. Our goal is to ship beautiful, accessible, and fast web experiences that move businesses forward."
          />
          <div className="grid md:grid-cols-2 gap-6">
            {AboutData.map((item, index) => (
              <AboutCard
                key={index}
                title={item.title}
                description={item.description}
                fromLeft={index % 2 === 0}
              />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
