import React from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, Phone } from 'lucide-react';

export function Contact() {
  return (
    <section id="contact" className="py-16">
      <div className="max-w-6xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="bg-gradient-to-br from-blue-800/30 via-blue-900/30 to-blue-950/30 p-8 rounded-lg backdrop-blur-sm border border-blue-800/50"
        >
          <h2 className="text-3xl font-bold text-white mb-8 text-center">Contatos</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <a
              href="https://github.com/gustavodvitor"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 p-4 bg-blue-900/30 rounded-lg hover:bg-blue-800/40 transition-all group"
            >
              <Github className="text-blue-300 group-hover:text-white transition-colors" size={24} />
              <div>
                <h3 className="text-blue-200 font-semibold group-hover:text-white">GitHub</h3>
                <p className="text-gray-400">github.com/gustavodvitor</p>
              </div>
            </a>

            <a
              href="https://www.linkedin.com/in/gustavo-daniel-vitor-46764623b/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 p-4 bg-blue-900/30 rounded-lg hover:bg-blue-800/40 transition-all group"
            >
              <Linkedin className="text-blue-300 group-hover:text-white transition-colors" size={24} />
              <div>
                <h3 className="text-blue-200 font-semibold group-hover:text-white">LinkedIn</h3>
                <p className="text-gray-400">Gustavo Daniel Vitor</p>
              </div>
            </a>

            <a
              href="mailto:gustavodvitor17@gmail.com"
              className="flex items-center gap-4 p-4 bg-blue-900/30 rounded-lg hover:bg-blue-800/40 transition-all group"
            >
              <Mail className="text-blue-300 group-hover:text-white transition-colors" size={24} />
              <div>
                <h3 className="text-blue-200 font-semibold group-hover:text-white">Email</h3>
                <p className="text-gray-400">gustavodvitor17@gmail.com</p>
              </div>
            </a>

            <a
              href="https://wa.me/5535991901531"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 p-4 bg-blue-900/30 rounded-lg hover:bg-blue-800/40 transition-all group"
            >
              <Phone className="text-blue-300 group-hover:text-white transition-colors" size={24} />
              <div>
                <h3 className="text-blue-200 font-semibold group-hover:text-white">WhatsApp</h3>
                <p className="text-gray-400">+55 (35) 99190-1531</p>
              </div>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}