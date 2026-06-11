import type { CSSProperties } from 'react';

export type UserRole = 'parent' | 'specialist' | 'teacher';

export interface User {
  name: string;
  email: string;
  role: UserRole;
  isSubscribed: boolean;
  avatar: string;
}

export interface DiagnosticReport {
  type: 'fathi' | 'raven';
  score: number;
  percentage: number;
  strengths: string[];
  weaknesses: string[];
  recommendations: string[];
  testDate: string;
}

export interface CaseMilestone {
  id: string;
  date: string;
  title: string;
  description: string;
  type: 'diagnostic' | 'session' | 'game' | 'note' | 'improvement';
}

export interface SkillProgress {
  skill: string;
  value: number;
  previousValue: number;
}

export interface Patient {
  id: string;
  name: string;
  age: number;
  grade: string;
  parentName: string;
  status: 'active' | 'monitoring' | 'completed';
  assignedGames: string[];
  diagnosticReport: DiagnosticReport | null;
  skillProgress: SkillProgress[];
  milestones: CaseMilestone[];
  lastActivity: string;
  totalGameSessions: number;
  overallProgress: number;
}

export interface GameSession {
  id: string;
  patientId: string;
  patientName: string;
  gameId: string;
  gameTitle: string;
  score: number;
  maxScore: number;
  difficultyLevel: number;
  correctStreak: number;
  timestamp: string;
  skills: string[];
}

export interface AdaptiveGame {
  id: string;
  title: string;
  age: string;
  badge: string;
  stars: number;
  img: string;
  desc: string;
  skills: string[];
  bg: string;
  tier: 'free' | 'premium';
  adaptive: boolean;
  qs: [number, number, string][];
}

export interface TeacherTipSection {
  icon: string;
  title: string;
  color: string;
  bg: string;
  items: string[];
  methods?: { title: string; desc: string }[];
}

export interface StyleTokens {
  dark: string;
  d2: string;
  orange: string;
  o2: string;
  cyan: string;
  c2: string;
  gray: string;
  card: string;
  border: string;
  bbtnO: CSSProperties;
  bbtnL: CSSProperties;
  nbtnO: CSSProperties;
  nbtnG: CSSProperties;
}
