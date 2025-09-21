import React from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-blue-950/80 backdrop-blur-sm border-t border-blue-900/50 py-8 mt-16">
      <div className="max-w-6xl mx-auto px-4">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row justify-between items-center gap-6"
        >
          <p className="text-blue-200 font-medium">
            Desenvolvido por Gustavo Daniel
          </p>
          <div className="flex items-center gap-6">
            <a 
              href="https://github.com/gustavodvitor" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-blue-300 hover:text-white transition-colors p-2 hover:bg-blue-800/30 rounded-full"
            >
              <Github size={20} />
            </a>
            <a 
              href="https://www.linkedin.com/in/gustavo-daniel-vitor-46764623b/" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-blue-300 hover:text-white transition-colors p-2 hover:bg-blue-800/30 rounded-full"
            >
              <Linkedin size={20} />
            </a>
            <a 
              href="mailto:gustavodvitor17@gmail.com" 
              className="text-blue-300 hover:text-white transition-colors p-2 hover:bg-blue-800/30 rounded-full"
            >
              <Mail size={20} />
            </a>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}