
import React from 'react';
import { Lock, LayoutDashboard, Book, Video, MessageCircle, Settings, LogOut } from 'lucide-react';

const Portal: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-100 flex">
      {/* Sidebar */}
      <div className="w-64 bg-purple-900 text-white hidden md:flex flex-col p-6">
        <div className="mb-10">
          <h2 className="font-cinema text-3xl">NABLA LMS</h2>
          <p className="text-[10px] text-teal-400 uppercase tracking-widest font-bold">Portal Étudiant</p>
        </div>

        <nav className="flex-1 space-y-2">
          <button className="w-full flex items-center gap-3 px-4 py-3 bg-white/10 rounded-xl font-medium">
            <LayoutDashboard size={18} /> Dashboard
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-3 hover:bg-white/5 rounded-xl font-medium transition-colors">
            <Book size={18} /> Mes Cours
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-3 hover:bg-white/5 rounded-xl font-medium transition-colors text-gray-400">
            <Video size={18} /> Directs / Live
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-3 hover:bg-white/5 rounded-xl font-medium transition-colors text-gray-400">
            <MessageCircle size={18} /> Discussions
          </button>
        </nav>

        <div className="pt-6 border-t border-white/10 space-y-2">
          <button className="w-full flex items-center gap-3 px-4 py-2 text-sm text-gray-400 hover:text-white"><Settings size={16}/> Paramètres</button>
          <button className="w-full flex items-center gap-3 px-4 py-2 text-sm text-red-400 hover:text-red-300"><LogOut size={16}/> Déconnexion</button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-8 overflow-y-auto">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white p-12 rounded-[40px] shadow-sm text-center border border-gray-200">
            <div className="w-20 h-20 bg-purple-100 rounded-full flex items-center justify-center text-purple-600 mx-auto mb-6">
              <Lock size={40} />
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-4">Espace Étudiant Sécurisé</h1>
            <p className="text-gray-500 mb-8 max-w-lg mx-auto leading-relaxed">
              Connectez-vous pour accéder à vos supports de cours, soumettre vos projets et suivre votre progression académique.
            </p>
            
            <div className="max-w-md mx-auto space-y-4">
              <div className="text-left space-y-1">
                <label className="text-xs font-bold text-gray-400 uppercase">Matricule / Email</label>
                <input type="text" className="w-full p-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-teal-500 outline-none" placeholder="NA-2025-..." />
              </div>
              <div className="text-left space-y-1">
                <label className="text-xs font-bold text-gray-400 uppercase">Mot de Passe</label>
                <input type="password" className="w-full p-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-teal-500 outline-none" placeholder="••••••••" />
              </div>
              <button className="w-full gradient-purple-teal text-white py-3 rounded-xl font-bold shadow-lg hover:shadow-xl transition-all">
                Se Connecter
              </button>
              <button className="text-sm text-teal-600 font-bold hover:underline">Mot de passe oublié ?</button>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
             <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex items-center gap-4">
               <div className="w-12 h-12 bg-teal-100 rounded-2xl flex items-center justify-center text-teal-600">
                  <Book size={24} />
               </div>
               <div>
                  <p className="text-2xl font-bold">12</p>
                  <p className="text-xs font-bold text-gray-400 uppercase">Cours Disponibles</p>
               </div>
             </div>
             <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex items-center gap-4">
               <div className="w-12 h-12 bg-purple-100 rounded-2xl flex items-center justify-center text-purple-600">
                  <Video size={24} />
               </div>
               <div>
                  <p className="text-2xl font-bold">45</p>
                  <p className="text-xs font-bold text-gray-400 uppercase">Vidéos HD</p>
               </div>
             </div>
             <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex items-center gap-4">
               <div className="w-12 h-12 bg-orange-100 rounded-2xl flex items-center justify-center text-orange-600">
                  <LayoutDashboard size={24} />
               </div>
               <div>
                  <p className="text-2xl font-bold">100%</p>
                  <p className="text-xs font-bold text-gray-400 uppercase">Accès Garanti</p>
               </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Portal;
