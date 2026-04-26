import React from "react";
import { motion } from "framer-motion";
import { profile } from "@/data/profile";

export function Skills() {
  return (
    <section id="skills" className="py-32 bg-background border-t border-border">
      <div className="container px-6 mx-auto max-w-5xl">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mb-20"
        >
          <h2 className="text-3xl font-serif tracking-tight mb-4">Capabilities</h2>
          <div className="w-12 h-1 bg-primary" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {profile.skills.map((skillGroup, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
            >
              <h3 className="font-mono text-sm tracking-widest text-primary uppercase mb-6">
                {skillGroup.category}
              </h3>
              <ul className="space-y-4">
                {skillGroup.items.map((item, i) => (
                  <li 
                    key={i}
                    className="text-lg text-muted-foreground font-light flex items-center gap-3"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-border" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
