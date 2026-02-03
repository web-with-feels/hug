import React from 'react';

export interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  duration: number;
  delay: number;
}

export interface SectionProps {
  title: string;
  text: string;
  theme: 'warmth' | 'connection' | 'comfort' | 'forever';
  alignment: 'left' | 'right';
  Icon?: React.ElementType;
}

export enum HugState {
  IDLE = 'IDLE',
  SENDING = 'SENDING',
  SENT = 'SENT',
}