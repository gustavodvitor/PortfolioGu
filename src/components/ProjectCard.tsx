import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { Project } from '../types/project';

interface ProjectCardProps {
  project: Project;
  index: number;
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true }}
      className="group relative bg-blue-900/30 rounded-lg overflow-hidden backdrop-blur-sm border border-blue-800/50 hover:border-blue-600/50 transition-all duration-300"
    >
      <div className="relative h-64 overflow-hidden">
        <img 
          src={project.image} 
          alt={project.title}
          className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-blue-950 via-blue-950/50 to-transparent opacity-90" />
      </div>
      
      <div className="relative p-6">
        <h3 className="text-2xl font-bold text-blue-200 mb-3 group-hover:text-white transition-colors">
          {project.title}
        </h3>
        <p className="text-gray-300 leading-relaxed mb-4 group-hover:text-blue-100 transition-colors">
          {project.description}
        </p>
        <div className="flex flex-wrap gap-2 mb-4">
          {project.technologies.map((tech, i) => (
            <span 
              key={i}
              className="px-3 py-1 bg-blue-800/50 rounded-full text-blue-200 text-sm"
            >
              {tech}
            </span>
          ))}
        </div>
        <a 
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-blue-300 hover:text-white transition-colors"
        >
          Ver Projeto <ExternalLink size={16} />
        </a>
      </div>
    </motion.div>
  );
}