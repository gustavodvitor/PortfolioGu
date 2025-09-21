import React from 'react';
import { User } from 'lucide-react';

export function About() {
  return (
    <section id="about" className="py-8">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-center gap-3 mb-8">
          <User className="text-blue-300" size={32} />
          <h2 className="text-3xl font-bold text-white">Sobre</h2>
        </div>
        
        <div className="bg-blue-900/30 p-8 rounded-lg backdrop-blur-sm border border-blue-800/50">
          <p className="text-lg text-blue-100 leading-relaxed">
            Encontro-me no 7º período de Sistemas de Informação na UNIFEI-Universidade Federal de
            Itajubá, com estágio atualmente em QA, incluindo cursos em Cypress, HTML, CSS,
            JavaScript e React Js. Buscando expandir minhas habilidades como programador e
            integrar uma equipe de desenvolvimento, visando contribuir de forma significativa e
            alcançar resultados notáveis.
          </p>
        </div>
      </div>
    </section>
  );
}