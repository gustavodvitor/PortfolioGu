import React from 'react';
import { Code2, GitBranch, Globe, Layout } from 'lucide-react';

export function Skills() {
  const skills = [
    {
      icon: <Layout className="w-6 h-6" />,
      title: 'HTML & CSS',
      description: 'Desenvolvimento de interfaces responsivas e modernas com foco em experiência do usuário.'
    },
    {
      icon: <Code2 className="w-6 h-6" />,
      title: 'JavaScript & React',
      description: 'Criação de aplicações web interativas e dinâmicas utilizando as melhores práticas.'
    },
    {
      icon: <GitBranch className="w-6 h-6" />,
      title: 'Git & GitHub',
      description: 'Versionamento de código e colaboração em projetos usando Git e GitHub.'
    },
    {
      icon: <Globe className="w-6 h-6" />,
      title: 'Web Development',
      description: 'Desenvolvimento full-stack com foco em tecnologias modernas e performance.'
    }
  ];

  return (
    <section id="skills" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-12">Habilidades</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skills.map((skill, index) => (
            <div key={index} className="p-6 border rounded-lg hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600 mb-4">
                {skill.icon}
              </div>
              <h3 className="text-xl font-semibold mb-2">{skill.title}</h3>
              <p className="text-gray-600">{skill.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}