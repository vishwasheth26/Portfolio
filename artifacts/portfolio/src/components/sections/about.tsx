import React from "react";
import { motion } from "framer-motion";
import { profile } from "@/data/profile";

export function About() {
  return (
    <section id="about" className="py-32 relative">
      <div className="container px-6 mx-auto max-w-5xl">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="md:col-span-4"
          >
            <h2 className="text-3xl font-serif tracking-tight mb-4">About</h2>
            <div className="w-12 h-1 bg-primary" />
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="md:col-span-8"
          >
            <p className="text-xl md:text-2xl leading-relaxed text-muted-foreground font-light">
              {profile.about.narrative}
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
