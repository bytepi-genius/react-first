import React from 'react';
import { motion } from 'framer-motion';

const Experience = () => {
  const experiences = [
    {
      title: "Senior Frontend Engineer",
      company: "Tech Solutions Inc.",
      duration: "2022 - Present",
      description: "Led a team of 4 developers to rebuild the core SaaS product using React and Tailwind CSS, resulting in a 40% improvement in performance scores.",
    },
    {
      title: "Web Developer",
      company: "Digital Agency Co.",
      duration: "2020 - 2022",
      description: "Developed and maintained 20+ responsive websites for clients ranging from startups to enterprise companies. Worked closely with designers.",
    },
    {
      title: "B.S. Computer Science",
      company: "University of Technology",
      duration: "2016 - 2020",
      description: "Graduated with Honors. Specialized in Human-Computer Interaction and web technologies.",
    }
  ];

  return (
    <section id="experience" className="py-24 px-6 md:px-12 w-full relative z-10">
      <div className="container mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4 tracking-tight">Experience & Education</h2>
          <div className="w-24 h-1 bg-accent mx-auto rounded-full shadow-[0_0_10px_rgba(34,211,238,0.5)]"></div>
        </motion.div>

        <div className="relative border-l-2 border-slate-800 ml-6 md:ml-0">
          {experiences.map((item, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="mb-12 ml-10 relative group"
            >
              {/* Glowing Timeline Dot */}
              <div className="absolute -left-[49px] top-1.5 h-6 w-6 rounded-full bg-slate-950 border-4 border-accent shadow-[0_0_15px_rgba(34,211,238,0.6)] z-10 transition-transform group-hover:scale-125 duration-300"></div>
              
              <div className="bg-slate-900/50 backdrop-blur-sm p-8 rounded-3xl border border-slate-800 group-hover:border-accent/40 group-hover:shadow-[0_4px_25px_rgba(34,211,238,0.1)] transition-all duration-300 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 rounded-full filter blur-3xl transform translate-x-1/2 -translate-y-1/2 transition-opacity group-hover:bg-accent/10"></div>
                <span className="text-sm font-bold text-accent mb-3 block tracking-widest uppercase">{item.duration}</span>
                <h3 className="text-2xl font-bold text-white mb-1 leading-tight">{item.title}</h3>
                <h4 className="text-lg font-semibold text-slate-500 mb-5">{item.company}</h4>
                <p className="text-slate-400 font-medium leading-relaxed">{item.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
