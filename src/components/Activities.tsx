import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen } from 'lucide-react';
import { activities } from '../data/activities';

export function Activities() {
  return (
    <section id="activities" className="py-5">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-center gap-3 mb-8">
          <BookOpen className="text-blue-300" size={32} />
          <h2 className="text-3xl font-bold text-white">Atividades Extra Curriculares</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {activities.map((activity, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group bg-blue-900/30 p-5 rounded-lg backdrop-blur-sm border border-blue-800/50 hover:border-blue-600/50 transition-all duration-300"
            >
              <div className="flex flex-col h-full">
                <h3 className="text-xl font-bold text-blue-200 mb-2 group-hover:text-white transition-colors">
                  {activity.title}
                </h3>
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-gray-400">{activity.institution}</span>
                  {activity.duration && (
                    <>
                      <span className="text-gray-500">•</span>
                      <span className="text-gray-400">{activity.duration}</span>
                    </>
                  )}
                </div>
                <p className="text-gray-300 leading-relaxed group-hover:text-blue-100 transition-colors">
                  {activity.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}