
import React, { useState } from 'react';
import { CheckCircle2, FileText, User, Mail, Phone, BookOpen, Send, CreditCard } from 'lucide-react';
import { Language } from '../types';

interface Props { lang: Language; }

const Admissions: React.FC<Props> = ({ lang }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    program: '',
    motivation: '',
    paymentMode: 'MTN Mobile Money'
  });

  const steps = [
    { title: { FR: 'Choix du Programme', EN: 'Select Program' }, desc: { FR: 'Explorez nos cursus et choisissez celui qui vous passionne.', EN: 'Explore our courses and choose the one you are passionate about.' } },
    { title: { FR: 'Dossier en Ligne', EN: 'Online Application' }, desc: { FR: 'Remplissez le formulaire et téléchargez vos justificatifs.', EN: 'Fill out the form and upload your credentials.' } },
    { title: { FR: 'Entretien', EN: 'Interview' }, desc: { FR: 'Échangez avec l\'équipe pédagogique sur vos objectifs.', EN: 'Talk with the pedagogical team about your goals.' } },
    { title: { FR: 'Paiement & Inscription', EN: 'Payment & Enrollment' }, desc: { FR: 'Validez votre place par le premier versement.', EN: 'Confirm your spot with the first installment.' } },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Candidature soumise avec succès ! L'équipe Nabla vous contactera bientôt.");
  };

  return (
    <div className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h1 className="font-cinema text-5xl md:text-7xl text-purple-900 mb-4">REJOINDRE L'ACADÉMIE</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            {lang === Language.FR 
              ? 'Lancez votre carrière créative. Notre processus d\'admission est simple et entièrement digitalisé.'
              : 'Launch your creative career. Our admission process is simple and fully digitalized.'}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Steps */}
          <div>
            <h2 className="text-2xl font-bold mb-8 text-purple-900">{lang === Language.FR ? 'Processus d\'Inscription' : 'Enrollment Process'}</h2>
            <div className="space-y-8">
              {steps.map((step, i) => (
                <div key={i} className="flex gap-6">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full gradient-purple-teal flex items-center justify-center text-white font-bold text-xl">
                    {i + 1}
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1">{step.title[lang]}</h3>
                    <p className="text-gray-500 text-sm leading-relaxed">{step.desc[lang]}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-12 p-8 bg-purple-50 rounded-3xl border border-purple-100">
              <h3 className="font-bold text-purple-900 mb-4 flex items-center gap-2">
                <CreditCard size={20} /> {lang === Language.FR ? 'Modes de Paiement' : 'Payment Methods'}
              </h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-teal-500" /> MTN Mobile Money</li>
                <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-teal-500" /> Orange Money</li>
                <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-teal-500" /> Virement Bancaire</li>
                <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-teal-500" /> Paiement en 3 ou 5 tranches</li>
              </ul>
            </div>
          </div>

          {/* Form */}
          <div className="bg-gray-50 p-8 md:p-12 rounded-[40px] shadow-sm border border-gray-100">
            <h2 className="text-2xl font-bold mb-8">{lang === Language.FR ? 'Formulaire de Candidature' : 'Application Form'}</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-gray-500">Nom Complet</label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                  <input required type="text" className="w-full bg-white border border-gray-200 rounded-2xl py-3 pl-12 pr-4 focus:ring-2 focus:ring-teal-500 outline-none" placeholder="John Doe" />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-gray-500">E-mail</label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                    <input required type="email" className="w-full bg-white border border-gray-200 rounded-2xl py-3 pl-12 pr-4 focus:ring-2 focus:ring-teal-500 outline-none" placeholder="contact@email.com" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-gray-500">Téléphone (WhatsApp)</label>
                  <div className="relative">
                    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                    <input required type="tel" className="w-full bg-white border border-gray-200 rounded-2xl py-3 pl-12 pr-4 focus:ring-2 focus:ring-teal-500 outline-none" placeholder="+237 ..." />
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-gray-500">Programme Souhaité</label>
                <div className="relative">
                  <BookOpen className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                  <select required className="w-full bg-white border border-gray-200 rounded-2xl py-3 pl-12 pr-4 focus:ring-2 focus:ring-teal-500 outline-none appearance-none">
                    <option value="">Sélectionnez un programme</option>
                    <option>Design Graphique & Création Digitale</option>
                    <option>Montage Vidéo & Réalisation</option>
                    <option>Photographie Pro</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-gray-500">Ma Motivation (Bref)</label>
                <textarea rows={3} className="w-full bg-white border border-gray-200 rounded-2xl p-4 focus:ring-2 focus:ring-teal-500 outline-none" placeholder="Pourquoi voulez-vous nous rejoindre ?"></textarea>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-gray-500">Document (CV ou Lettre)</label>
                <div className="border-2 border-dashed border-gray-200 rounded-2xl p-4 text-center hover:border-teal-400 transition-colors cursor-pointer">
                  <FileText className="mx-auto mb-2 text-gray-400" />
                  <span className="text-xs text-gray-500">Cliquez pour uploader (PDF, max 5MB)</span>
                  <input type="file" className="hidden" />
                </div>
              </div>

              <button type="submit" className="w-full gradient-purple-teal text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:shadow-lg transition-shadow">
                <Send size={18} /> {lang === Language.FR ? 'Soumettre ma Candidature' : 'Submit Application'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Admissions;
