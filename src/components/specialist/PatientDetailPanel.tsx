import type { Patient, GameSession } from '../../types';
import { ADAPTIVE_GAMES } from '../../data/adaptiveGames';
import { STATUS_LABELS } from '../../data/patients';
import { CaseTimeline } from './CaseTimeline';
import { ProgressChart } from './ProgressChart';
import { cardStyle, theme } from '../../styles/theme';

interface PatientDetailPanelProps {
  patient: Patient;
  sessions: GameSession[];
  onAssignGame?: (gameId: string) => void;
  isSubscribed: boolean;
}

export function PatientDetailPanel({ patient, sessions, onAssignGame, isSubscribed }: PatientDetailPanelProps) {
  const status = STATUS_LABELS[patient.status];
  const recentSessions = sessions.slice(0, 5);

  return (
    <div>
      {/* Header */}
      <div
        style={{
          background: 'linear-gradient(135deg,rgba(255,107,0,.1),rgba(0,212,255,.07))',
          border: `1px solid ${theme.border}`,
          borderRadius: 22,
          padding: 24,
          marginBottom: 16,
        }}
      >
        <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start', flexWrap: 'wrap' }}>
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: '50%',
              background: 'linear-gradient(135deg,#FF6B00,#FFB800)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 22,
              fontWeight: 900,
              color: '#fff',
              flexShrink: 0,
            }}
          >
            {patient.name.slice(0, 2)}
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap', marginBottom: 4 }}>
              <h2 style={{ fontSize: '1.2rem', fontWeight: 900, margin: 0 }}>{patient.name}</h2>
              <span style={{ fontSize: 11, fontWeight: 700, padding: '3px 10px', borderRadius: 100, color: status.color, background: status.bg }}>
                {status.label}
              </span>
            </div>
            <div style={{ fontSize: 13, color: theme.gray }}>{patient.grade} · {patient.age} سنوات</div>
            <div style={{ fontSize: 12, color: theme.gray, marginTop: 4 }}>ولي الأمر: {patient.parentName}</div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 8, minWidth: 200 }}>
            {[
              { v: `${patient.overallProgress}%`, l: 'التقدم العام', c: theme.orange },
              { v: String(patient.totalGameSessions), l: 'جلسات ألعاب', c: theme.cyan },
              { v: String(patient.assignedGames.length), l: 'ألعاب معيّنة', c: theme.o2 },
            ].map((s, i) => (
              <div key={i} style={{ ...cardStyle, padding: '10px 8px', textAlign: 'center', borderRadius: 11 }}>
                <div style={{ fontSize: '1.1rem', fontWeight: 900, color: s.c }}>{s.v}</div>
                <div style={{ fontSize: 9, color: theme.gray }}>{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Diagnostic report */}
      {patient.diagnosticReport && (
        <div style={{ ...cardStyle, padding: 20, marginBottom: 16 }}>
          <div style={{ fontSize: 14, fontWeight: 900, marginBottom: 14 }}>
            🧠 تقرير التشخيص — {patient.diagnosticReport.type === 'fathi' ? 'فتحي الزيات' : 'رافن'}
          </div>
          <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', marginBottom: 16 }}>
            <div style={{ textAlign: 'center', padding: '12px 20px', background: 'rgba(255,107,0,.1)', borderRadius: 14 }}>
              <div style={{ fontSize: 28, fontWeight: 900, color: theme.orange }}>{patient.diagnosticReport.percentage}%</div>
              <div style={{ fontSize: 11, color: theme.gray }}>{patient.diagnosticReport.testDate}</div>
            </div>
            <div style={{ flex: 1, minWidth: 200 }}>
              {patient.diagnosticReport.strengths.length > 0 && (
                <div style={{ marginBottom: 8 }}>
                  <div style={{ fontSize: 11, color: theme.cyan, fontWeight: 700, marginBottom: 4 }}>💪 نقاط القوة</div>
                  <div style={{ fontSize: 12, color: theme.gray, lineHeight: 1.6 }}>
                    {patient.diagnosticReport.strengths.join(' · ')}
                  </div>
                </div>
              )}
              {patient.diagnosticReport.weaknesses.length > 0 && (
                <div>
                  <div style={{ fontSize: 11, color: theme.o2, fontWeight: 700, marginBottom: 4 }}>⚠️ مجالات التحسين</div>
                  <div style={{ fontSize: 12, color: theme.gray, lineHeight: 1.6 }}>
                    {patient.diagnosticReport.weaknesses.join(' · ')}
                  </div>
                </div>
              )}
            </div>
          </div>
          <div style={{ fontSize: 12, color: theme.gray }}>
            <strong style={{ color: '#27ae60' }}>التوصيات:</strong>{' '}
            {patient.diagnosticReport.recommendations.join(' · ')}
          </div>
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', gap: 16, marginBottom: 16 }}>
        <ProgressChart skills={patient.skillProgress} />
        <CaseTimeline milestones={patient.milestones} />
      </div>

      {/* Game sessions */}
      <div style={{ ...cardStyle, padding: 20, marginBottom: 16 }}>
        <div style={{ fontSize: 14, fontWeight: 900, marginBottom: 14 }}>🎮 نشاط الألعاب التكيفية (من المنزل)</div>
        {recentSessions.length === 0 ? (
          <div style={{ fontSize: 13, color: theme.gray, textAlign: 'center', padding: 20 }}>
            لا توجد جلسات بعد — عيّن ألعاباً للطفل ليبدأ التدريب من المنزل
          </div>
        ) : (
          recentSessions.map(s => (
            <div
              key={s.id}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '12px 0',
                borderBottom: `1px solid ${theme.border}`,
                gap: 12,
              }}
            >
              <div>
                <div style={{ fontSize: 13, fontWeight: 700 }}>{s.gameTitle}</div>
                <div style={{ fontSize: 11, color: theme.gray }}>{s.timestamp} · مستوى {s.difficultyLevel}</div>
              </div>
              <div style={{ textAlign: 'left' }}>
                <div style={{ fontSize: 15, fontWeight: 900, color: s.score >= s.maxScore * 0.7 ? theme.cyan : theme.orange }}>
                  {s.score}/{s.maxScore}
                </div>
                <div style={{ fontSize: 10, color: theme.gray }}>
                  {Math.round((s.score / s.maxScore) * 100)}%
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Assigned games */}
      {isSubscribed && onAssignGame && (
        <div style={{ ...cardStyle, padding: 20 }}>
          <div style={{ fontSize: 14, fontWeight: 900, marginBottom: 14 }}>➕ تعيين ألعاب تكيفية</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {ADAPTIVE_GAMES.filter(g => !patient.assignedGames.includes(g.id)).slice(0, 4).map(g => (
              <button
                key={g.id}
                onClick={() => onAssignGame(g.id)}
                style={{
                  ...theme.nbtnG,
                  border: `1px solid ${theme.border}`,
                  borderRadius: 10,
                  padding: '8px 14px',
                  fontSize: 12,
                }}
              >
                + {g.title}
              </button>
            ))}
            {ADAPTIVE_GAMES.filter(g => !patient.assignedGames.includes(g.id)).length === 0 && (
              <span style={{ fontSize: 12, color: theme.gray }}>جميع الألعاب معيّنة لهذا الطفل ✓</span>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
