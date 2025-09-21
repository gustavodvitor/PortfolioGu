import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Trophy } from 'lucide-react';
import { education } from '../data/experiences';

export function Education() {
  return (
    <section id="education" className="py-5">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-center gap-3 mb-12">
          <GraduationCap className="text-blue-300" size={32} />
          <h2 className="text-3xl font-bold text-white">Formação Acadêmica</h2>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="bg-blue-900/30 p-6 rounded-lg backdrop-blur-sm border border-blue-800/50 hover:border-blue-600/50 transition-all duration-300"
        >
          <h3 className="text-xl font-bold text-blue-200 mb-2">
            {education.institution}
          </h3>
          <p className="text-gray-300 mb-1">{education.course}</p>
          <p className="text-gray-400 mb-6">{education.period}</p>

          {education.awards && (
            <div className="flex items-start gap-3 bg-blue-800/30 p-4 rounded-lg">
              <Trophy className="text-yellow-400 mt-1" size={20} />
              <div>
                <h4 className="text-lg font-semibold text-blue-200 mb-2">Premiações</h4>
                <p className="text-gray-300">{education.awards}</p>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}