
import React from 'react';
import { Link } from 'react-router-dom';
import { Play, ArrowRight, Video, PenTool, Camera, GraduationCap, ChevronRight, Calendar } from 'lucide-react';
import { PROGRAMS, TESTIMONIALS, COLORS } from '../constants';
import { Language } from '../types';

interface Props { lang: Language; }

const Home: React.FC<Props> = ({ lang }) => {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[85vh] w-full overflow-hidden flex items-center justify-center">
        {/* Placeholder for video background */}
        <div className="absolute inset-0 bg-gray-900">
          <img 
            src="https://picsum.photos/seed/cinema/1920/1080" 
            className="w-full h-full object-cover opacity-40 mix-blend-overlay" 
            alt="Hero Background"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-purple-900/80 via-transparent to-black/40"></div>
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 text-center text-white">
          <span className="inline-block py-1 px-4 rounded-full bg-teal-500/20 border border-teal-400/30 text-teal-300 text-sm font-bold mb-6 tracking-widest animate-pulse uppercase">
            {lang === Language.FR ? 'Rentrée: 06 Octobre 2025' : 'New Intake: Oct 06, 2025'}
          </span>
          <h1 className="font-cinema text-6xl md:text-8xl lg:text-9xl mb-4 leading-tight tracking-tighter">
            FAÇONNEZ LE <span className="text-teal-400">FUTUR</span> DU CINÉMA
          </h1>
          <p className="text-lg md:text-2xl mb-10 max-w-3xl mx-auto font-light text-gray-200">
            {lang === Language.FR 
              ? 'Centre de formation d\'élite pour les métiers du numérique et de l\'audiovisuel à Douala.'
              : 'Elite training center for digital and audiovisual professions in Douala.'}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/admissions" className="bg-teal-500 hover:bg-teal-600 text-white px-8 py-4 rounded-full font-bold text-lg transition-all flex items-center justify-center gap-2 group shadow-xl">
              {lang === Language.FR ? 'S\'inscrire Maintenant' : 'Enroll Now'}
              <ArrowRight className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link to="/programs" className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/30 px-8 py-4 rounded-full font-bold text-lg transition-all flex items-center justify-center gap-2">
              <Play size={18} fill="currentColor" />
              {lang === Language.FR ? 'Découvrir les Programmes' : 'Discover Programs'}
            </Link>
          </div>
        </div>
      </section>

      {/* Key Stats / Programs Section */}
      <section className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="max-w-xl">
              <h2 className="text-teal-600 font-bold tracking-widest text-sm mb-4 uppercase">Nos Piliers</h2>
              <h3 className="text-4xl md:text-5xl font-cinema text-purple-900 leading-none">UNE FORMATION <br/>AXÉE SUR LA PRATIQUE</h3>
            </div>
            <Link to="/programs" className="text-purple-600 font-bold flex items-center gap-2 hover:gap-4 transition-all">
              {lang === Language.FR ? 'Voir tout le catalogue' : 'View all programs'} <ArrowRight size={20} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {PROGRAMS.map((prog) => (
              <div key={prog.id} className="group relative bg-gray-50 rounded-3xl overflow-hidden border border-gray-100 hover:shadow-2xl transition-all h-[450px]">
                <img src={prog.image} className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt={prog.title[lang]} />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent"></div>
                <div className="absolute bottom-0 p-8 w-full">
                  <span className="text-teal-400 text-xs font-bold tracking-widest uppercase mb-2 block">{prog.category}</span>
                  <h4 className="text-white text-2xl font-bold mb-4">{prog.title[lang]}</h4>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-300 text-sm flex items-center gap-1"><Calendar size={14}/> {prog.duration}</span>
                    <Link to={`/programs/${prog.id}`} className="w-10 h-10 bg-teal-500 rounded-full flex items-center justify-center text-white -translate-x-4 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all">
                      <ChevronRight />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action Bar */}
      <section className="gradient-purple-teal py-12 text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-6">
            <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center">
              <GraduationCap size={32} />
            </div>
            <div>
              <p className="text-xl font-bold">{lang === Language.FR ? 'Besoin d\'orientation ?' : 'Need guidance?'}</p>
              <p className="text-white/80">{lang === Language.FR ? 'Nos conseillers sont disponibles sur WhatsApp.' : 'Our advisors are available on WhatsApp.'}</p>
            </div>
          </div>
          <a href="https://wa.me/237655473760" target="_blank" className="bg-white text-purple-900 px-8 py-3 rounded-full font-bold hover:bg-gray-100 transition-colors shadow-lg">
            Chat on WhatsApp
          </a>
        </div>
      </section>

      {/* Featured Testimonial */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-cinema text-purple-900 mb-12">PAROLES D'EXPERT(E)S</h2>
          {TESTIMONIALS.map(t => (
            <div key={t.id} className="bg-white p-10 rounded-[40px] shadow-sm border border-gray-100">
              <p className="text-2xl italic text-gray-700 mb-8">"{t.text[lang]}"</p>
              <div className="flex items-center justify-center gap-4">
                <img src={t.avatar} className="w-16 h-16 rounded-full border-2 border-teal-500" alt={t.name} />
                <div className="text-left">
                  <p className="font-bold text-gray-900">{t.name}</p>
                  <p className="text-teal-600 text-sm font-semibold">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
