import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase } from 'lucide-react';
import { experiences } from '../data/experiences';

export function Experience() {
  return (
    <section id="experience" className="py-5">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-center gap-3 mb-12">
          <Briefcase className="text-blue-300" size={32} />
          <h2 className="text-3xl font-bold text-white">Experiência Profissional</h2>
        </div>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group bg-blue-900/30 p-6 rounded-lg backdrop-blur-sm border border-blue-800/50 hover:border-blue-600/50 transition-all duration-300"
            >
              <h3 className="text-xl font-bold text-blue-200 mb-2 group-hover:text-white transition-colors">
                {exp.title}
              </h3>
              <div className="flex flex-wrap gap-x-4 text-gray-300 mb-3">
                <span>{exp.company}</span>
                <span>•</span>
                <span>{exp.period}</span>
                <span>•</span>
                <span>{exp.location}</span>
              </div>
              <p className="text-gray-300 leading-relaxed group-hover:text-blue-100 transition-colors">
                {exp.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}