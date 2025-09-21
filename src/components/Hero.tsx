import React from 'react';
import { motion } from 'framer-motion';
import { FileCode, FileType2, FileJson, Blocks } from 'lucide-react';

export function Hero() {
  return (
    <div className="relative overflow-hidden pt-32 pb-20 mb-16">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-700 via-blue-800 to-blue-900" />
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80')] opacity-10 mix-blend-overlay" />
      <div className="absolute inset-0" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%239C92AC' fill-opacity='0.05'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        backgroundSize: '60px 60px'
      }} />
      
      <div className="relative max-w-6xl mx-auto px-4">
        <div className="text-center">
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="mb-12"
          >
            <h1 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-200 via-blue-300 to-blue-400 font-['Montserrat'] mb-8">
              PORTFÓLIO - GUSTAVO DANIEL VITOR
            </h1>
            <img
              src="https://media.licdn.com/dms/image/v2/D4D03AQF0HR6upw6uhw/profile-displayphoto-shrink_200_200/profile-displayphoto-shrink_200_200/0/1714955125459?e=1739404800&v=beta&t=htkQfc0UWetPNVa62aDTN2Toa2tlRPNd-O9m0uH9O8Q"
              alt="Profile"
              className="w-48 h-48 rounded-full mx-auto border-4 border-blue-400 shadow-[0_0_30px_rgba(59,130,246,0.5)] object-cover transition-all duration-300 hover:shadow-[0_0_40px_rgba(59,130,246,0.7)]"
            />
          </motion.div>

          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 bg-gradient-to-r from-blue-200 via-blue-300 to-blue-400 bg-clip-text text-transparent inline-block">
            SISTEMAS DE INFORMAÇÃO PROGRAMADOR FRONT END
          </h2>

          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="text-xl text-blue-200 max-w-2xl mx-auto mb-8"
          >
            EM BUSCA DE EXPANDIR MINHAS HABILIDADES COMO PROGRAMADOR E ALCANÇAR ÓTIMOS RESULTADOS
          </motion.p>

          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.6 }}
            className="flex justify-center gap-8 mb-12"
          >
            <div className="flex flex-col items-center">
              <FileCode className="text-orange-400 mb-2" size={32} />
              <span className="text-white">HTML</span>
            </div>
            <div className="flex flex-col items-center">
              <FileType2 className="text-blue-400 mb-2" size={32} />
              <span className="text-white">CSS</span>
            </div>
            <div className="flex flex-col items-center">
              <FileJson className="text-yellow-400 mb-2" size={32} />
              <span className="text-white">JavaScript</span>
            </div>
            <div className="flex flex-col items-center">
              <Blocks className="text-cyan-400 mb-2" size={32} />
              <span className="text-white">React</span>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}