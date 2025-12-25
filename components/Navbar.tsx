
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, PlayCircle, Globe } from 'lucide-react';
import { Language } from '../types';

interface Props {
  lang: Language;
  setLang: (l: Language) => void;
}

const Navbar: React.FC<Props> = ({ lang, setLang }) => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: { FR: 'Accueil', EN: 'Home' }, path: '/' },
    { name: { FR: 'Formations', EN: 'Programs' }, path: '/programs' },
    { name: { FR: 'Admissions', EN: 'Admissions' }, path: '/admissions' },
    { name: { FR: 'Projets', EN: 'Projects' }, path: '/gallery' },
    { name: { FR: 'Évènements', EN: 'Events' }, path: '/events' },
    { name: { FR: 'À Propos', EN: 'About' }, path: '/about' },
    { name: { FR: 'Contact', EN: 'Contact' }, path: '/contact' },
  ];

  return (
    <nav className="bg-white/90 backdrop-blur-md sticky top-0 z-40 border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 gradient-purple-teal rounded-lg flex items-center justify-center text-white group-hover:rotate-12 transition-transform">
              <PlayCircle size={24} />
            </div>
            <div className="flex flex-col">
              <span className="font-cinema text-2xl tracking-tighter text-purple-900 leading-none">NABLA ACADEMY</span>
              <span className="text-[10px] uppercase font-bold text-teal-600 tracking-widest leading-none">Douala - Cameroun</span>
            </div>
          </Link>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link 
                key={link.path} 
                to={link.path}
                className={`text-sm font-semibold tracking-wide transition-colors ${
                  location.pathname === link.path ? 'text-purple-600' : 'text-gray-600 hover:text-purple-600'
                }`}
              >
                {link.name[lang]}
              </Link>
            ))}
            
            <div className="flex items-center gap-4 pl-4 border-l border-gray-200">
              <button 
                onClick={() => setLang(lang === Language.FR ? Language.EN : Language.FR)}
                className="text-xs font-bold flex items-center gap-1 text-gray-500 hover:text-purple-600"
              >
                <Globe size={14} />
                {lang}
              </button>
              <Link to="/portal" className="bg-purple-900 text-white px-5 py-2 rounded-full text-sm font-bold hover:bg-purple-800 transition-colors">
                LMS Portal
              </Link>
            </div>
          </div>

          {/* Mobile Menu Toggle */}
          <button className="lg:hidden text-gray-700" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden bg-white border-b border-gray-100 animate-slide-down">
          <div className="px-4 pt-2 pb-6 space-y-1">
            {navLinks.map((link) => (
              <Link 
                key={link.path} 
                to={link.path} 
                onClick={() => setIsOpen(false)}
                className="block px-3 py-3 text-base font-semibold text-gray-700 border-b border-gray-50"
              >
                {link.name[lang]}
              </Link>
            ))}
            <div className="pt-4 flex justify-between items-center">
              <button onClick={() => setLang(lang === Language.FR ? Language.EN : Language.FR)} className="text-sm font-bold px-3 py-2 text-purple-600 border border-purple-100 rounded-lg">
                Langue: {lang}
              </button>
              <Link to="/portal" className="bg-purple-900 text-white px-6 py-2 rounded-lg font-bold">LMS Login</Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
