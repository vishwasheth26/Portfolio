import React from "react";
import { motion } from "framer-motion";
import { profile } from "@/data/profile";
import { ArrowUpRight } from "lucide-react";

export function Projects() {
  return (
    <section id="projects" className="py-32">
      <div className="container px-6 mx-auto max-w-5xl">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mb-24"
        >
          <h2 className="text-3xl font-serif tracking-tight mb-4">Selected Work</h2>
          <div className="w-12 h-1 bg-primary" />
        </motion.div>

        <div className="space-y-32">
          {profile.projects.map((project, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="group grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
            >
              <div className={`lg:col-span-7 ${index % 2 === 1 ? 'lg:order-last' : ''}`}>
                <div className="relative overflow-hidden bg-muted aspect-[4/3]">
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                    className="w-full h-full"
                  >
                    <img 
                      src={project.image} 
                      alt={project.title}
                      className="w-full h-full object-cover"
                    />
                  </motion.div>
                  <div className="absolute inset-0 bg-background/10 mix-blend-overlay opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>
              </div>
              
              <div className="lg:col-span-5 flex flex-col justify-center">
                <div className="flex items-center gap-4 mb-6">
                  <span className="font-mono text-sm tracking-widest text-muted-foreground">{project.year}</span>
                  <span className="w-8 h-[1px] bg-border" />
                </div>
                
                <h3 className="text-3xl font-serif mb-6 group-hover:text-primary transition-colors duration-300">
                  {project.title}
                </h3>
                
                <p className="text-lg text-muted-foreground font-light leading-relaxed mb-8">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-3 mb-10">
                  {project.tags.map(tag => (
                    <span 
                      key={tag} 
                      className="text-xs font-mono tracking-wide px-3 py-1 bg-muted/50 border border-border text-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                
                <a 
                  href={project.link}
                  className="inline-flex items-center gap-2 font-mono text-sm uppercase tracking-wider text-foreground hover:text-primary transition-colors w-fit"
                >
                  View Project <ArrowUpRight size={16} />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
