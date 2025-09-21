import React from 'react';
import { navigationLinks } from '../data/navigation';

export function FooterNav() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav>
      <ul className="flex flex-wrap justify-center gap-6">
        {navigationLinks.map((link) => (
          <li key={link.id}>
            <button
              onClick={() => scrollToSection(link.id)}
              className="text-blue-300 hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-blue-950 rounded-md px-2 py-1"
            >
              {link.title}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}