import React from 'react';
import { FiGithub, FiLinkedin, FiTwitter } from 'react-icons/fi';

const Footer = () => {
  return (
    <footer className="w-full bg-slate-950/40 border-t border-slate-800/80 py-12 relative z-10 backdrop-blur-md">
      <div className="container mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-center text-center md:text-left max-w-7xl">
        <div className="mb-6 md:mb-0">
          <a href="#home" className="text-2xl font-bold tracking-widest text-slate-100 uppercase hover:text-accent transition-colors">
            SAIF ALI
          </a>
          <p className="text-slate-500 mt-2 text-sm font-medium">
            Building digital experiences with passion.<br/>
            &copy; {new Date().getFullYear()} Saif Ali. All rights reserved.
          </p>
        </div>
        
        <div className="flex space-x-6">
          <a href="https://github.com" target="_blank" rel="noreferrer" className="text-slate-500 hover:text-accent transition-colors">
            <span className="sr-only">GitHub</span>
            <FiGithub size={24} />
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="text-slate-500 hover:text-accent transition-colors">
            <span className="sr-only">LinkedIn</span>
            <FiLinkedin size={24} />
          </a>
          <a href="https://twitter.com" target="_blank" rel="noreferrer" className="text-slate-500 hover:text-accent transition-colors">
            <span className="sr-only">Twitter</span>
            <FiTwitter size={24} />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
