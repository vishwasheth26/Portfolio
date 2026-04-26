export const profile = {
  name: "Alex Morgan",
  role: "Senior Full-Stack Engineer",
  location: "San Francisco, CA",
  email: "alex.morgan@example.com",
  socials: {
    github: "https://github.com/alexmorgan",
    linkedin: "https://linkedin.com/in/alexmorgan",
    twitter: "https://twitter.com/alexmorgan",
  },
  hero: {
    title: "Engineering elegance at scale.",
    subtitle: "I build robust, high-performance systems and intuitive interfaces. Currently focusing on distributed architectures and real-time collaboration tools.",
  },
  about: {
    narrative: "I've spent the last decade working across the stack, from fine-tuning database queries to crafting pixel-perfect user interfaces. I believe the best software feels invisible to the user but requires deep, rigorous engineering beneath the surface. My approach marries strict technical discipline with a deep appreciation for design. When I'm not writing code, I'm usually reading about system architecture, mentoring junior engineers, or exploring the Pacific Northwest.",
  },
  experience: [
    {
      company: "Vercel",
      role: "Staff Software Engineer",
      period: "2021 - Present",
      description: "Led the architectural redesign of the core deployment engine, improving build times by 40%. Mentored a team of 6 engineers and established new standards for frontend performance.",
    },
    {
      company: "Stripe",
      role: "Senior Frontend Engineer",
      period: "2018 - 2021",
      description: "Architected and built the next-generation dashboard components used by millions of merchants. Championed the adoption of strict accessibility standards across the component library.",
    },
    {
      company: "Airbnb",
      role: "Software Engineer",
      period: "2015 - 2018",
      description: "Developed core features for the host experience platform. Migrated legacy monolithic services to a modern microservices architecture using Node.js and React.",
    },
  ],
  projects: [
    {
      title: "Real-Time Collaboration Engine",
      description: "A high-performance CRDT-based collaboration engine enabling sub-50ms latency for document editing. Built with Rust, WebSockets, and React.",
      year: "2023",
      link: "#",
      image: "/src/assets/project-1.png",
      tags: ["Rust", "React", "WebSockets", "CRDT"],
    },
    {
      title: "AI Analytics Dashboard",
      description: "An immersive, hardware-accelerated data visualization platform processing millions of events per second. Leverages WebGL and Web Workers for smooth 60fps rendering.",
      year: "2022",
      link: "#",
      image: "/src/assets/project-2.png",
      tags: ["TypeScript", "WebGL", "Python", "ClickHouse"],
    },
    {
      title: "Modern E-Commerce Architecture",
      description: "A headless e-commerce infrastructure supporting high-volume flash sales. Designed to scale horizontally and handle massive traffic spikes gracefully.",
      year: "2021",
      link: "#",
      image: "/src/assets/project-3.png",
      tags: ["Next.js", "GraphQL", "AWS", "PostgreSQL"],
    },
  ],
  skills: [
    {
      category: "Languages",
      items: ["TypeScript", "JavaScript", "Python", "Rust", "Go", "SQL"],
    },
    {
      category: "Frontend",
      items: ["React", "Next.js", "Tailwind CSS", "Framer Motion", "WebGL", "Accessibility"],
    },
    {
      category: "Backend",
      items: ["Node.js", "Express", "PostgreSQL", "Redis", "ClickHouse", "GraphQL"],
    },
    {
      category: "Infrastructure",
      items: ["AWS", "Docker", "Kubernetes", "Terraform", "CI/CD", "System Design"],
    },
  ],
  speaking: [
    {
      event: "React Conf 2023",
      title: "Scaling Frontend Architectures",
      year: "2023",
    },
    {
      event: "QCon San Francisco",
      title: "The Future of Web Rendering",
      year: "2022",
    },
    {
      event: "JSWorld Conference",
      title: "State Management in Complex Apps",
      year: "2020",
    },
  ],
};
