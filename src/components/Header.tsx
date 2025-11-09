import { Menu, X, Github, Linkedin } from 'lucide-react';
import { useState } from 'react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
    setIsMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 bg-white shadow-md z-50">
      <nav className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="text-2xl font-bold text-green-700">SP</div>

          <div className="hidden md:flex items-center space-x-8">
            <button onClick={() => scrollToSection('home')} className="text-gray-700 hover:text-green-600 transition">
              Home
            </button>
            <button onClick={() => scrollToSection('about')} className="text-gray-700 hover:text-green-600 transition">
              About
            </button>
            <button onClick={() => scrollToSection('skills')} className="text-gray-700 hover:text-green-600 transition">
              Skills
            </button>
            <button onClick={() => scrollToSection('projects')} className="text-gray-700 hover:text-green-600 transition">
              Projects
            </button>
            <button onClick={() => scrollToSection('contact')} className="text-gray-700 hover:text-green-600 transition">
              Contact
            </button>
            <div className="flex items-center space-x-4 ml-4">
              <a href="https://github.com/shreyaspatil" target="_blank" rel="noopener noreferrer" className="text-gray-700 hover:text-green-600 transition">
                <Github size={20} />
              </a>
              <a href="https://linkedin.com/in/shreyaspatil" target="_blank" rel="noopener noreferrer" className="text-gray-700 hover:text-green-600 transition">
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden text-gray-700">
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden mt-4 pb-4 space-y-4">
            <button onClick={() => scrollToSection('home')} className="block text-gray-700 hover:text-green-600 transition">
              Home
            </button>
            <button onClick={() => scrollToSection('about')} className="block text-gray-700 hover:text-green-600 transition">
              About
            </button>
            <button onClick={() => scrollToSection('skills')} className="block text-gray-700 hover:text-green-600 transition">
              Skills
            </button>
            <button onClick={() => scrollToSection('projects')} className="block text-gray-700 hover:text-green-600 transition">
              Projects
            </button>
            <button onClick={() => scrollToSection('contact')} className="block text-gray-700 hover:text-green-600 transition">
              Contact
            </button>
            <div className="flex items-center space-x-4 pt-4">
              <a href="https://github.com/shreyaspatil" target="_blank" rel="noopener noreferrer" className="text-gray-700 hover:text-green-600 transition">
                <Github size={20} />
              </a>
              <a href="https://linkedin.com/in/shreyaspatil" target="_blank" rel="noopener noreferrer" className="text-gray-700 hover:text-green-600 transition">
                <Linkedin size={20} />
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
