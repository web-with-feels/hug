import { Heart, Sun, Cloud, Infinity as InfinityIcon } from 'lucide-react';

export const THEMES = {
  warmth: {
    bg: 'from-orange-900/20 via-red-900/20 to-purple-900/20',
    accent: 'text-soft-peach',
    glow: 'shadow-[0_0_50px_rgba(255,218,185,0.3)]',
    icon: Sun,
  },
  connection: {
    bg: 'from-indigo-900/20 via-purple-900/20 to-pink-900/20',
    accent: 'text-soft-lavender',
    glow: 'shadow-[0_0_50px_rgba(230,230,250,0.3)]',
    icon: Heart,
  },
  comfort: {
    bg: 'from-blue-900/20 via-cyan-900/20 to-teal-900/20',
    accent: 'text-soft-cyan',
    glow: 'shadow-[0_0_50px_rgba(209,242,235,0.3)]',
    icon: Cloud,
  },
  forever: {
    bg: 'from-slate-900/20 via-gray-800/20 to-gold-900/20',
    accent: 'text-soft-gold',
    glow: 'shadow-[0_0_50px_rgba(244,208,63,0.3)]',
    icon: InfinityIcon,
  },
};

export const POETIC_PHRASES = [
  "Some hugs last longer than moments.",
  "Distance means so little when someone means so much.",
  "A silent conversation between two hearts.",
  "You are safe here.",
  "Wrapping you in light and warmth.",
];
