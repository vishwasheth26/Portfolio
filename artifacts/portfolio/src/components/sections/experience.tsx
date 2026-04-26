import React from "react";
import { motion } from "framer-motion";
import { profile } from "@/data/profile";

export function Experience() {
  return (
    <section id="experience" className="py-32 bg-muted/30">
      <div className="container px-6 mx-auto max-w-5xl">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mb-20"
        >
          <h2 className="text-3xl font-serif tracking-tight mb-4">Experience</h2>
          <div className="w-12 h-1 bg-primary" />
        </motion.div>

        <div className="space-y-24">
          {profile.experience.map((job, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12"
            >
              <div className="md:col-span-3">
                <span className="font-mono text-sm tracking-widest text-muted-foreground uppercase">
                  {job.period}
                </span>
              </div>
              <div className="md:col-span-9">
                <h3 className="text-2xl font-serif mb-2">{job.role}</h3>
                <p className="text-primary font-mono text-sm tracking-wide mb-6 uppercase">
                  {job.company}
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed font-light max-w-2xl">
                  {job.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
