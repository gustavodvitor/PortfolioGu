import React from 'react';
import { motion } from 'framer-motion';
import { Code2 } from 'lucide-react';
import { projects } from '../data/projects';
import { ProjectCard } from './ProjectCard';

export function Projects() {
  return (
    <section id="projects" className="py-5">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-center gap-3 mb-8">
          <Code2 className="text-blue-300" size={32} />
          <h2 className="text-3xl font-bold text-white">Projetos</h2>
        </div>

        <div className="grid grid-cols-1 gap-6">
          {projects.map((project, index) => (
            <ProjectCard 
              key={index}
              project={project}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}