import { useState, useCallback, useEffect } from 'react';
import type { GameSession, Patient } from '../types';
import { INITIAL_PATIENTS } from '../data/patients';
import {
  loadPatients,
  savePatients,
  loadGameSessions,
  addGameSession,
} from '../lib/storage';

export function usePatientData() {
  const [patients, setPatients] = useState<Patient[]>(() => loadPatients() ?? INITIAL_PATIENTS);
  const [sessions, setSessions] = useState<GameSession[]>(() => loadGameSessions());
  const [selectedPatientId, setSelectedPatientId] = useState<string | null>(null);

  useEffect(() => {
    savePatients(patients);
  }, [patients]);

  const selectedPatient = patients.find(p => p.id === selectedPatientId) ?? null;

  const recordGameSession = useCallback((session: Omit<GameSession, 'id' | 'timestamp'>) => {
    const full: GameSession = {
      ...session,
      id: `gs-${Date.now()}`,
      timestamp: new Date().toLocaleString('ar-SA'),
    };
    const updated = addGameSession(full);
    setSessions(updated);

    setPatients(prev =>
      prev.map(p => {
        if (p.id !== session.patientId) return p;
        const pct = Math.round((session.score / session.maxScore) * 100);
        const skillIdx = p.skillProgress.findIndex(s =>
          session.skills.some(sk => s.skill.includes(sk) || sk.includes(s.skill.split(' ')[0]))
        );
        const updatedSkills = [...p.skillProgress];
        if (skillIdx >= 0) {
          const cur = updatedSkills[skillIdx];
          updatedSkills[skillIdx] = {
            ...cur,
            previousValue: cur.value,
            value: Math.min(100, Math.round(cur.value * 0.7 + pct * 0.3)),
          };
        }
        const avgSkill = updatedSkills.reduce((a, s) => a + s.value, 0) / updatedSkills.length;
        return {
          ...p,
          skillProgress: updatedSkills,
          totalGameSessions: p.totalGameSessions + 1,
          overallProgress: Math.round(avgSkill),
          lastActivity: new Date().toLocaleDateString('ar-SA'),
          milestones: [
            {
              id: `m-${Date.now()}`,
              date: new Date().toLocaleDateString('ar-SA'),
              title: `جلسة لعبة: ${session.gameTitle}`,
              description: `نتيجة ${session.score}/${session.maxScore} — مستوى ${session.difficultyLevel}`,
              type: 'game' as const,
            },
            ...p.milestones,
          ],
        };
      })
    );
    return full;
  }, []);

  const assignGameToPatient = useCallback((patientId: string, gameId: string) => {
    setPatients(prev =>
      prev.map(p =>
        p.id === patientId && !p.assignedGames.includes(gameId)
          ? { ...p, assignedGames: [...p.assignedGames, gameId] }
          : p
      )
    );
  }, []);

  const getPatientSessions = useCallback(
    (patientId: string) => sessions.filter(s => s.patientId === patientId),
    [sessions]
  );

  return {
    patients,
    sessions,
    selectedPatient,
    selectedPatientId,
    setSelectedPatientId,
    recordGameSession,
    assignGameToPatient,
    getPatientSessions,
  };
}
