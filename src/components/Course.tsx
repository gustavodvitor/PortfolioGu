import React from 'react';
import { motion } from 'framer-motion';

interface CourseProps {
  title: string;
  description: string;
  index: number;
}

export function Course({ title, description, index }: CourseProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group relative bg-blue-900/30 p-6 rounded-lg backdrop-blur-sm border border-blue-800/50 hover:border-blue-600/50 transition-all duration-300"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-blue-600/5 to-blue-900/5 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg" />
      <div className="relative">
        <h3 className="text-xl font-semibold text-blue-200 mb-3 group-hover:text-white transition-colors">
          {title}
        </h3>
        <p className="text-gray-300 leading-relaxed group-hover:text-blue-100 transition-colors">
          {description}
        </p>
      </div>
    </motion.div>
  );
}