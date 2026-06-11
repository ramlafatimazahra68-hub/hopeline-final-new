import type { Patient, GameSession } from '../../types';
import { theme } from '../../styles/theme';

interface DashboardStatsProps {
  patients: Patient[];
  sessions: GameSession[];
}

export function DashboardStats({ patients, sessions }: DashboardStatsProps) {
  const activeCount = patients.filter(p => p.status === 'active').length;
  const avgProgress = Math.round(patients.reduce((a, p) => a + p.overallProgress, 0) / patients.length);
  const todaySessions = sessions.filter(s => {
    const today = new Date().toLocaleDateString('ar-SA');
    return s.timestamp.includes(today.split('/')[0]);
  }).length;

  const stats = [
    { v: String(patients.length), l: 'إجمالي المرضى', c: theme.orange, i: '👥' },
    { v: String(activeCount), l: 'حالات نشطة', c: theme.cyan, i: '🔄' },
    { v: `${avgProgress}%`, l: 'متوسط التقدم', c: theme.o2, i: '📈' },
    { v: String(sessions.length), l: 'جلسات ألعاب', c: theme.c2, i: '🎮' },
  ];

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(140px,1fr))', gap: 12, marginBottom: 24 }}>
      {stats.map((s, i) => (
        <div
          key={i}
          style={{
            background: theme.card,
            border: `1px solid ${theme.border}`,
            borderRadius: 16,
            padding: '16px 14px',
            textAlign: 'center',
          }}
        >
          <div style={{ fontSize: 22, marginBottom: 6 }}>{s.i}</div>
          <div style={{ fontSize: '1.4rem', fontWeight: 900, color: s.c }}>{s.v}</div>
          <div style={{ fontSize: 11, color: theme.gray, marginTop: 2 }}>{s.l}</div>
        </div>
      ))}
      {todaySessions > 0 && (
        <div
          style={{
            gridColumn: '1 / -1',
            background: 'rgba(0,212,255,0.08)',
            border: '1px solid rgba(0,212,255,0.25)',
            borderRadius: 12,
            padding: '10px 16px',
            fontSize: 12,
            color: theme.cyan,
            display: 'flex',
            alignItems: 'center',
            gap: 8,
          }}
        >
          <span>🔔</span>
          <span>{todaySessions} جلسة لعب جديدة اليوم — يتم تحديث النتائج مباشرة</span>
        </div>
      )}
    </div>
  );
}
