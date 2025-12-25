
import { Program, Event, StudentProject, Testimony, Language } from './types';

export const COLORS = {
  purple: '#7e22ce',
  teal: '#14b8a6',
  orange: '#f97316'
};

export const PROGRAMS: Program[] = [
  {
    id: 'graphics-design',
    title: { FR: 'Design Graphique & Création Digitale', EN: 'Graphic Design & Digital Creation' },
    category: 'digital',
    duration: '12 Months',
    price: '450,000 FCFA',
    description: {
      FR: 'Maîtrisez les outils de création visuelle et devenez un expert en communication digitale.',
      EN: 'Master visual creation tools and become an expert in digital communication.'
    },
    outcomes: {
      FR: ['Graphic Designer', 'UI/UX Designer', 'Brand Manager'],
      EN: ['Graphic Designer', 'UI/UX Designer', 'Brand Manager']
    },
    image: 'https://picsum.photos/seed/design/800/600',
    format: 'Hybrid'
  },
  {
    id: 'editing-directing',
    title: { FR: 'Montage Vidéo & Réalisation', EN: 'Video Editing & Directing' },
    category: 'cinema',
    duration: '12 Months',
    price: '550,000 FCFA',
    description: {
      FR: 'Apprenez l\'art du storytelling visuel, du tournage au montage final.',
      EN: 'Learn the art of visual storytelling, from shooting to final editing.'
    },
    outcomes: {
      FR: ['Video Editor', 'Film Director', 'Content Creator'],
      EN: ['Video Editor', 'Film Director', 'Content Creator']
    },
    image: 'https://picsum.photos/seed/video/800/600',
    format: 'In-person'
  },
  {
    id: 'photography-pro',
    title: { FR: 'Photographie Professionnelle', EN: 'Professional Photography' },
    category: 'cinema',
    duration: '6 Months',
    price: '300,000 FCFA',
    description: {
      FR: 'Capturez l\'instant avec technique et créativité.',
      EN: 'Capture the moment with technique and creativity.'
    },
    outcomes: {
      FR: ['Fashion Photographer', 'Studio Manager', 'Photo Journalist'],
      EN: ['Fashion Photographer', 'Studio Manager', 'Photo Journalist']
    },
    image: 'https://picsum.photos/seed/photo/800/600',
    format: 'In-person'
  }
];

export const EVENTS: Event[] = [
  {
    id: 'masterclass-1',
    title: { FR: 'Masterclass : Éclairage Cinématographique', EN: 'Masterclass: Cinematic Lighting' },
    date: '2025-11-15',
    location: 'Campus Nabla, Douala',
    type: 'Masterclass',
    description: { FR: 'Apprenez les secrets de l\'éclairage avec des experts du milieu.', EN: 'Learn lighting secrets with industry experts.' },
    image: 'https://picsum.photos/seed/event1/800/600'
  },
  {
    id: 'networking-1',
    title: { FR: 'Digital Creator Meetup', EN: 'Digital Creator Meetup' },
    date: '2025-12-05',
    location: 'Hôtel Falaise, Douala',
    type: 'Networking',
    description: { FR: 'Rencontrez les entrepreneurs du numérique au Cameroun.', EN: 'Meet digital entrepreneurs in Cameroon.' },
    image: 'https://picsum.photos/seed/event2/800/600'
  }
];

export const GALLERY: StudentProject[] = [
  { id: '1', title: 'Urban Shadows', student: 'Jean Kouam', program: 'Directing', year: '2024', thumbnail: 'https://picsum.photos/seed/p1/400/300', type: 'video' },
  { id: '2', title: 'Cameroon Identity', student: 'Sarah M.', program: 'Graphics', year: '2024', thumbnail: 'https://picsum.photos/seed/p2/400/300', type: 'graphics' },
  { id: '3', title: 'Faces of Douala', student: 'Paul T.', program: 'Photography', year: '2023', thumbnail: 'https://picsum.photos/seed/p3/400/300', type: 'photo' },
];

export const TESTIMONIALS: Testimony[] = [
  {
    id: 't1',
    name: 'Alice Nkem',
    role: 'Alumni 2023',
    text: {
      FR: 'Nabla Academy a changé ma vision du design. Aujourd\'hui je travaille en freelance pour de grandes marques.',
      EN: 'Nabla Academy changed my vision of design. Today I freelance for major brands.'
    },
    avatar: 'https://i.pravatar.cc/150?u=alice'
  }
];
