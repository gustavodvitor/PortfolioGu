import React from 'react';
import { Header } from './components/Header';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Education } from './components/Education';
import { Experience } from './components/Experience';
import { Activities } from './components/Activities';
import { Projects } from './components/Projects';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-950 via-blue-900 to-blue-800">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80')] opacity-5 mix-blend-overlay" />
      
      <Header />
      <Navbar />
      
      <main className="relative">
        <Hero />
        <About />
        <Education />
        <Experience />
        <Activities />
        <Projects />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}