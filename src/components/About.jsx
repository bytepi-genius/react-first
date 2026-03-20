import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  const skills = [
    "JavaScript", "TypeScript", "React", "Next.js", 
    "Tailwind CSS", "Node.js", "Express", "MongoDB", 
    "PostgreSQL", "Framer Motion", "Git", "Figma"
  ];

  return (
    <section id="about" className="py-24 px-6 md:px-12 w-full relative z-10">
      <div className="container mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4 tracking-tight">About Me</h2>
          <div className="w-24 h-1 bg-accent mx-auto rounded-full shadow-[0_0_10px_rgba(34,211,238,0.5)]"></div>
        </motion.div>

        <div className="flex flex-col md:flex-row gap-12 bg-slate-900/40 backdrop-blur-md border border-slate-800 rounded-3xl p-8 md:p-12 shadow-2xl">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="w-full md:w-1/2"
          >
            <h3 className="text-2xl font-semibold mb-6 text-white flex items-center">
              <span className="text-accent mr-2">/</span> Get to know me
            </h3>
            <div className="space-y-4 text-slate-400 leading-relaxed text-lg font-medium">
              <p>
                I'm a Frontend Web Developer building the Front-end of Websites and Web Applications that leads to the success of the overall product. Check out some of my work in the Projects section.
              </p>
              <p>
                I also like sharing content related to the stuff that I have learned over the years in Web Development so it can help other people of the Dev Community.
              </p>
              <p>
                I'm open to Job opportunities where I can contribute, learn and grow. If you have a good opportunity that matches my skills and experience then don't hesitate to contact me.
              </p>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="w-full md:w-1/2"
          >
            <h3 className="text-2xl font-semibold mb-6 text-white flex items-center">
              <span className="text-accent mr-2">/</span> My Skills
            </h3>
            <div className="flex flex-wrap gap-3">
              {skills.map((skill, index) => (
                <div 
                  key={index} 
                  className="px-5 py-2.5 bg-slate-800/80 text-slate-300 rounded-lg font-medium text-sm border border-slate-700 hover:border-accent hover:text-accent transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_4px_20px_rgba(34,211,238,0.15)] cursor-default"
                >
                  {skill}
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
