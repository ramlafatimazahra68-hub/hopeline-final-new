import type { GameSession, Patient, User } from '../types';

const KEYS = {
  user: 'hopeline_user',
  patients: 'hopeline_patients',
  sessions: 'hopeline_game_sessions',
} as const;

export function loadUser(): User | null {
  try {
    const raw = localStorage.getItem(KEYS.user);
    return raw ? (JSON.parse(raw) as User) : null;
  } catch {
    return null;
  }
}

export function saveUser(user: User | null): void {
  if (user) localStorage.setItem(KEYS.user, JSON.stringify(user));
  else localStorage.removeItem(KEYS.user);
}

export function loadPatients(): Patient[] | null {
  try {
    const raw = localStorage.getItem(KEYS.patients);
    return raw ? (JSON.parse(raw) as Patient[]) : null;
  } catch {
    return null;
  }
}

export function savePatients(patients: Patient[]): void {
  localStorage.setItem(KEYS.patients, JSON.stringify(patients));
}

export function loadGameSessions(): GameSession[] {
  try {
    const raw = localStorage.getItem(KEYS.sessions);
    return raw ? (JSON.parse(raw) as GameSession[]) : [];
  } catch {
    return [];
  }
}

export function saveGameSessions(sessions: GameSession[]): void {
  localStorage.setItem(KEYS.sessions, JSON.stringify(sessions));
}

export function addGameSession(session: GameSession): GameSession[] {
  const sessions = [session, ...loadGameSessions()];
  saveGameSessions(sessions);
  return sessions;
}
