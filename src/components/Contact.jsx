import React from 'react';
import { motion } from 'framer-motion';

const Contact = () => {
  return (
    <section id="contact" className="py-24 px-6 md:px-12 w-full relative z-10">
      <div className="container mx-auto max-w-4xl relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4 tracking-tight">Get In Touch</h2>
          <div className="w-24 h-1 bg-accent mx-auto rounded-full mb-8 shadow-[0_0_10px_rgba(34,211,238,0.5)]"></div>
          <p className="text-slate-400 max-w-xl mx-auto text-lg leading-relaxed font-medium">
            Although I'm not currently looking for any new opportunities, my inbox is always open. Whether you have a question or just want to say hi, I'll try my best to get back to you!
          </p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-slate-900/60 backdrop-blur-md rounded-3xl p-8 md:p-12 border border-slate-800 max-w-2xl mx-auto relative overflow-hidden shadow-2xl"
        >
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-accent to-blue-600"></div>
          
          <form className="space-y-6 relative z-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="name" className="block text-sm font-semibold text-slate-400 mb-2">Your Name</label>
                <input 
                  type="text" 
                  id="name" 
                  className="w-full px-5 py-4 rounded-xl bg-slate-950/80 border border-slate-800 focus:border-accent focus:ring-1 focus:ring-accent text-white transition-all outline-none" 
                  placeholder="John Doe"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-slate-400 mb-2">Email Address</label>
                <input 
                  type="email" 
                  id="email" 
                  className="w-full px-5 py-4 rounded-xl bg-slate-950/80 border border-slate-800 focus:border-accent focus:ring-1 focus:ring-accent text-white transition-all outline-none" 
                  placeholder="john@example.com"
                />
              </div>
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-semibold text-slate-400 mb-2">Your Message</label>
              <textarea 
                id="message" 
                rows="5" 
                className="w-full px-5 py-4 rounded-xl bg-slate-950/80 border border-slate-800 focus:border-accent focus:ring-1 focus:ring-accent text-white transition-all outline-none resize-none" 
                placeholder="What do you want to say?"
              ></textarea>
            </div>
            <button 
              type="button" 
              className="w-full py-4 mt-2 bg-accent/10 hover:bg-accent/20 border border-accent/40 text-accent font-bold tracking-wide rounded-xl transition-all shadow-[0_0_15px_rgba(34,211,238,0.15)] hover:shadow-[0_0_25px_rgba(34,211,238,0.35)]"
            >
              Send message
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
