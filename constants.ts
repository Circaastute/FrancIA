import { CEFRLevel, LevelData } from './types';

export const INITIAL_CURRICULUM: LevelData[] = [
  {
    level: CEFRLevel.A1,
    title: "Absolute Beginner",
    description: "Start your journey. Learn the basics of greetings, introductions, and essential vocabulary.",
    color: "bg-blue-500",
    topics: [
      { id: 'a1-1', title: 'Greetings & Introductions', description: 'Bonjour, Au revoir, Je m\'appelle...', completed: false, locked: false },
      { id: 'a1-2', title: 'Numbers 1-20', description: 'Counting basics and pronunciation.', completed: false, locked: false },
      { id: 'a1-3', title: 'Verb "Être" (To Be)', description: 'The most important verb in French.', completed: false, locked: true },
      { id: 'a1-4', title: 'Articles (Le, La, Les)', description: 'Gendered nouns and how to use them.', completed: false, locked: true },
      { id: 'a1-5', title: 'Common Objects', description: 'Naming things around you.', completed: false, locked: true },
    ]
  },
  {
    level: CEFRLevel.A2,
    title: "Elementary",
    description: "Expand your vocabulary and start forming simple sentences for daily life.",
    color: "bg-green-500",
    topics: [
      { id: 'a2-1', title: 'Daily Routine', description: 'Reflexive verbs: Je me réveille...', completed: false, locked: true },
      { id: 'a2-2', title: 'Ordering Food', description: 'Restaurant vocabulary and etiquette.', completed: false, locked: true },
      { id: 'a2-3', title: 'Past Tense (Passé Composé)', description: 'Talking about what happened yesterday.', completed: false, locked: true },
    ]
  },
  {
    level: CEFRLevel.B1,
    title: "Intermediate",
    description: "Gain independence. Deal with most situations whilst travelling.",
    color: "bg-yellow-500",
    topics: [
      { id: 'b1-1', title: 'The Imperfect Tense', description: 'Describing the past and habits.', completed: false, locked: true },
      { id: 'b1-2', title: 'Expressing Opinions', description: 'Je pense que, à mon avis...', completed: false, locked: true },
    ]
  },
  {
    level: CEFRLevel.B2,
    title: "Upper Intermediate",
    description: "Interact with a degree of fluency and spontaneity.",
    color: "bg-orange-500",
    topics: [
      { id: 'b2-1', title: 'The Subjunctive Mood', description: 'Expressing doubt, desire, and necessity.', completed: false, locked: true },
      { id: 'b2-2', title: 'Complex Argumentation', description: 'Structuring a debate.', completed: false, locked: true },
    ]
  },
  {
    level: CEFRLevel.C1,
    title: "Advanced",
    description: "Express yourself fluently and spontaneously without much searching for expressions.",
    color: "bg-red-500",
    topics: [
      { id: 'c1-1', title: 'Nuances of Language', description: 'Idioms, slang, and subtle meanings.', completed: false, locked: true },
      { id: 'c1-2', title: 'Literary French', description: 'Reading and analyzing classic texts.', completed: false, locked: true },
    ]
  }
];
