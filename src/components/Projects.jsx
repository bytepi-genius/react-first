import React from 'react';
import { motion } from 'framer-motion';
import { FiGithub, FiExternalLink } from 'react-icons/fi';

const Projects = () => {
  const projects = [
    {
      title: "E-Commerce Platform",
      description: "A full-stack e-commerce solution with a custom shopping cart, secure Stripe payments, and a beautiful UI. Built with scalability and performance in mind.",
      image: "https://images.unsplash.com/photo-1557821552-17105176677c?q=80&w=2000&auto=format&fit=crop",
      tags: ["React", "Node.js", "Express", "MongoDB", "Stripe"],
      github: "https://github.com",
      demo: "https://demo.com"
    },
    {
      title: "Task Management SaaS",
      description: "A comprehensive project management tool that helps remote teams organize tasks, track time, and collaborate in real-time.",
      image: "https://images.unsplash.com/photo-1517849845537-4d257902454a?q=80&w=2000&auto=format&fit=crop",
      tags: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase"],
      github: "https://github.com",
      demo: "https://demo.com"
    },
    {
      title: "AI Content Generator",
      description: "An AI-powered application that generates high-quality blog posts and social media content utilizing the OpenAI API.",
      image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=2000&auto=format&fit=crop",
      tags: ["React", "OpenAI", "Tailwind CSS", "Framer Motion"],
      github: "https://github.com",
      demo: "https://demo.com"
    },
    {
      title: "Crypto Dashboard",
      description: "A real-time cryptocurrency tracking dashboard featuring interactive charts, portfolio tracking, and market analysis tools.",
      image: "https://images.unsplash.com/photo-1605792657660-596af9009e82?q=80&w=2000&auto=format&fit=crop",
      tags: ["React", "Chart.js", "CoinGecko API", "CSS Modules"],
      github: "https://github.com",
      demo: "https://demo.com"
    }
  ];

  return (
    <section id="projects" className="py-24 px-6 md:px-12 w-full relative z-10">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4 tracking-tight">Featured Projects</h2>
          <div className="w-24 h-1 bg-accent mx-auto rounded-full shadow-[0_0_10px_rgba(34,211,238,0.5)]"></div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {projects.map((project, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-slate-900/60 backdrop-blur-md rounded-2xl overflow-hidden border border-slate-800 hover:border-accent/60 hover:shadow-[0_0_30px_rgba(34,211,238,0.15)] transition-all duration-500 group flex flex-col"
            >
              <div className="relative overflow-hidden h-64 w-full border-b border-slate-800 group-hover:border-accent/30 transition-colors">
                <div className="absolute inset-0 bg-accent/20 mix-blend-overlay group-hover:opacity-0 transition-opacity duration-500 z-10"></div>
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 grayscale-[40%] group-hover:grayscale-0"
                />
              </div>
              
              <div className="p-8 flex-grow flex flex-col">
                <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-accent transition-colors">{project.title}</h3>
                <p className="text-slate-400 mb-8 flex-grow leading-relaxed font-medium">{project.description}</p>
                
                <div className="flex flex-wrap gap-2 mb-8">
                  {project.tags.map((tag, i) => (
                    <span key={i} className="text-xs font-semibold px-3 py-1 bg-accent/10 border border-accent/20 text-accent rounded-full">
                      {tag}
                    </span>
                  ))}
                </div>
                
                <div className="flex space-x-6">
                  <a href={project.github} target="_blank" rel="noreferrer" className="flex items-center text-slate-300 hover:text-accent transition-colors font-medium">
                    <FiGithub className="mr-2" size={20} /> Code
                  </a>
                  <a href={project.demo} target="_blank" rel="noreferrer" className="flex items-center text-slate-300 hover:text-accent transition-colors font-medium">
                    <FiExternalLink className="mr-2" size={20} /> Live Demo
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
