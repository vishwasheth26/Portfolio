import React from "react";
import { profile } from "@/data/profile";
import { motion, useScroll, useTransform } from "framer-motion";
import heroBg from "@/assets/hero-bg.png";

export function Hero() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 1000], [0, 300]);
  const opacity = useTransform(scrollY, [0, 500], [1, 0]);

  return (
    <section 
      id="home" 
      className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden pt-20"
    >
      <motion.div 
        style={{ y, opacity }}
        className="absolute inset-0 z-0"
      >
        <img 
          src={heroBg} 
          alt="Abstract Background" 
          className="w-full h-full object-cover opacity-30 dark:opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/50 to-background" />
      </motion.div>

      <div className="container px-6 relative z-10 mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
        >
          <p className="font-mono text-sm tracking-widest text-primary mb-6 uppercase">
            {profile.role} based in {profile.location}
          </p>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-medium leading-[1.1] tracking-tight mb-8 text-foreground max-w-4xl">
            {profile.hero.title}
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl leading-relaxed font-sans font-light">
            {profile.hero.subtitle}
          </p>
          
          <div className="mt-12 flex gap-6 items-center">
            <a 
              href="#projects" 
              className="group flex items-center gap-3 font-mono text-sm uppercase tracking-wider text-foreground hover:text-primary transition-colors duration-300"
            >
              <span className="w-12 h-[1px] bg-border group-hover:bg-primary transition-colors duration-300" />
              View Work
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
