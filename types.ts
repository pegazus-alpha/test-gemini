
export enum Language {
  FR = 'FR',
  EN = 'EN'
}

export interface Program {
  id: string;
  title: Record<Language, string>;
  category: 'cinema' | 'digital' | 'workshop';
  duration: string;
  price: string;
  description: Record<Language, string>;
  outcomes: Record<Language, string[]>;
  image: string;
  format: 'In-person' | 'Online' | 'Hybrid';
}

export interface Event {
  id: string;
  title: Record<Language, string>;
  date: string;
  location: string;
  type: 'Masterclass' | 'Seminar' | 'Networking' | 'Milestone';
  description: Record<Language, string>;
  image: string;
}

export interface StudentProject {
  id: string;
  title: string;
  student: string;
  program: string;
  year: string;
  thumbnail: string;
  videoUrl?: string;
  type: 'video' | 'graphics' | 'photo';
}

export interface Testimony {
  id: string;
  name: string;
  role: string;
  text: Record<Language, string>;
  avatar: string;
}
