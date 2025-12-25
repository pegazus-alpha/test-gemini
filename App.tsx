
import React, { useState } from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import ChatBot from './components/ChatBot';
import Home from './pages/Home';
import Admissions from './pages/Admissions';
import Portal from './pages/Portal';
import { Language } from './types';
import { Facebook, Linkedin, Instagram, Youtube, MapPin, Phone, Mail, PlayCircle } from 'lucide-react';

const Footer: React.FC<{ lang: Language }> = ({ lang }) => (
  <footer className="bg-purple-900 text-white pt-20 pb-10">
    <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12 border-b border-white/10 pb-12">
      <div className="space-y-6">
        <div className="flex items-center gap-2">
          <PlayCircle size={32} className="text-teal-400" />
          <h2 className="font-cinema text-3xl tracking-tighter">NABLA ACADEMY</h2>
        </div>
        <p className="text-gray-400 text-sm leading-relaxed">
          {lang === Language.FR 
            ? "L'école de référence à Douala pour se former aux métiers du cinéma, de l'audiovisuel et du digital." 
            : "The leading school in Douala for training in cinema, audiovisual and digital professions."}
        </p>
        <div className="flex gap-4">
          <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-teal-500 transition-colors"><Facebook size={18}/></a>
          <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-teal-500 transition-colors"><Instagram size={18}/></a>
          <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-teal-500 transition-colors"><Linkedin size={18}/></a>
          <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-teal-500 transition-colors"><Youtube size={18}/></a>
        </div>
      </div>

      <div>
        <h4 className="font-bold text-lg mb-6">{lang === Language.FR ? 'Programmes' : 'Programs'}</h4>
        <ul className="space-y-4 text-sm text-gray-400">
          <li><a href="#" className="hover:text-teal-400">Design Graphique</a></li>
          <li><a href="#" className="hover:text-teal-400">Montage Vidéo</a></li>
          <li><a href="#" className="hover:text-teal-400">Réalisation Cinéma</a></li>
          <li><a href="#" className="hover:text-teal-400">Photographie Pro</a></li>
          <li><a href="#" className="hover:text-teal-400">Social Media Management</a></li>
        </ul>
      </div>

      <div>
        <h4 className="font-bold text-lg mb-6">Academy</h4>
        <ul className="space-y-4 text-sm text-gray-400">
          <li><a href="#" className="hover:text-teal-400">À propos de nous</a></li>
          <li><a href="#" className="hover:text-teal-400">Processus d'admission</a></li>
          <li><a href="#" className="hover:text-teal-400">Espace Étudiant</a></li>
          <li><a href="#" className="hover:text-teal-400">Blog & Actus</a></li>
          <li><a href="#" className="hover:text-teal-400">F.A.Q</a></li>
        </ul>
      </div>

      <div>
        <h4 className="font-bold text-lg mb-6">Contact</h4>
        <ul className="space-y-4 text-sm text-gray-400">
          <li className="flex items-start gap-3"><MapPin size={18} className="text-teal-400 flex-shrink-0" /> Douala, Cameroun (Cité des Palmiers)</li>
          <li className="flex items-center gap-3"><Phone size={18} className="text-teal-400" /> +237 655 47 37 60</li>
          <li className="flex items-center gap-3"><Mail size={18} className="text-teal-400" /> contact@nabla-academy.com</li>
        </ul>
      </div>
    </div>
    <div className="max-w-7xl mx-auto px-4 pt-8 text-center text-xs text-gray-500 font-medium">
      © {new Date().getFullYear()} Nabla Academy. Tous droits réservés. Design by Antoine Chatué.
    </div>
  </footer>
);

const App: React.FC = () => {
  const [lang, setLang] = useState<Language>(Language.FR);

  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Navbar lang={lang} setLang={setLang} />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home lang={lang} />} />
            <Route path="/admissions" element={<Admissions lang={lang} />} />
            <Route path="/portal" element={<Portal />} />
            {/* Fallback to Home for other routes in this demo */}
            <Route path="*" element={<Home lang={lang} />} />
          </Routes>
        </main>
        <Footer lang={lang} />
        <ChatBot />
      </div>
    </Router>
  );
};

export default App;
