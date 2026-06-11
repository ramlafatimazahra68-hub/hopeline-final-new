import { useState } from 'react';
import type { Patient, GameSession, User } from '../types';
import { PatientCard } from '../components/specialist/PatientCard';
import { PatientDetailPanel } from '../components/specialist/PatientDetailPanel';
import { DashboardStats } from '../components/specialist/DashboardStats';
import { theme } from '../styles/theme';

interface SpecialistDashboardPageProps {
  user: User;
  patients: Patient[];
  sessions: GameSession[];
  selectedPatientId: string | null;
  onSelectPatient: (id: string | null) => void;
  onAssignGame: (patientId: string, gameId: string) => void;
  onToggleSubscription: () => void;
  onNavigate: (page: string) => void;
  showToast: (msg: string) => void;
}

export function SpecialistDashboardPage({
  user,
  patients,
  sessions,
  selectedPatientId,
  onSelectPatient,
  onAssignGame,
  onToggleSubscription,
  onNavigate,
  showToast,
}: SpecialistDashboardPageProps) {
  const [filter, setFilter] = useState<'all' | 'active' | 'monitoring' | 'completed'>('all');
  const [search, setSearch] = useState('');

  const filtered = patients.filter(p => {
    const matchFilter = filter === 'all' || p.status === filter;
    const matchSearch = !search || p.name.includes(search) || p.grade.includes(search);
    return matchFilter && matchSearch;
  });

  const selectedPatient = patients.find(p => p.id === selectedPatientId) ?? null;
  const patientSessions = selectedPatient
    ? sessions.filter(s => s.patientId === selectedPatient.id)
    : [];

  return (
    <div style={{ position: 'relative', zIndex: 1, padding: '10px 1.5rem 50px', maxWidth: 1200, margin: '0 auto' }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 16, marginBottom: 24 }}>
        <div>
          <div style={{ fontSize: '1.5rem', fontWeight: 900, marginBottom: 6 }}>
            🏥 بوابة <span style={{ color: theme.orange }}>الأخصائي</span>
          </div>
          <div style={{ color: theme.gray, fontSize: 13 }}>
            مرحباً {user.name} — متابعة المرضى وتقارير الحالات والألعاب التكيفية
          </div>
        </div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {!user.isSubscribed ? (
            <button
              style={{ ...theme.bbtnO, fontSize: 13, padding: '10px 18px' }}
              onClick={() => {
                onToggleSubscription();
                showToast('تم تفعيل الاشتراك! يمكنك الآن استخدام الألعاب التكيفية ✓');
              }}
            >
              ⭐ اشترك للألعاب التكيفية
            </button>
          ) : (
            <span
              style={{
                padding: '10px 18px',
                borderRadius: 12,
                background: 'rgba(255,184,0,0.12)',
                border: '1px solid rgba(255,184,0,0.35)',
                color: theme.o2,
                fontSize: 13,
                fontWeight: 700,
                display: 'flex',
                alignItems: 'center',
                gap: 6,
              }}
            >
              ⭐ مشترك — الألعاب التكيفية مفعّلة
            </span>
          )}
          <button
            style={{ ...theme.bbtnL, fontSize: 13, padding: '10px 18px' }}
            onClick={() => onNavigate('adaptive-games')}
          >
            🎮 الألعاب التكيفية
          </button>
        </div>
      </div>

      <DashboardStats patients={patients} sessions={sessions} />

      <div style={{ display: 'grid', gridTemplateColumns: selectedPatient ? 'minmax(260px,320px) 1fr' : '1fr', gap: 20 }}>
        {/* Patient list */}
        <div>
          <div style={{ marginBottom: 14 }}>
            <input
              type="text"
              placeholder="🔍 بحث عن مريض..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              style={{
                width: '100%',
                background: theme.card,
                border: `1px solid ${theme.border}`,
                borderRadius: 12,
                padding: '10px 14px',
                color: '#fff',
                fontFamily: "'Cairo',sans-serif",
                fontSize: 13,
                outline: 'none',
                marginBottom: 10,
              }}
            />
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              {([
                { k: 'all', l: 'الكل' },
                { k: 'active', l: 'نشط' },
                { k: 'monitoring', l: 'متابعة' },
                { k: 'completed', l: 'مكتمل' },
              ] as const).map(f => (
                <button
                  key={f.k}
                  onClick={() => setFilter(f.k)}
                  style={{
                    padding: '5px 12px',
                    borderRadius: 100,
                    border: '1px solid',
                    borderColor: filter === f.k ? 'rgba(255,107,0,.35)' : theme.border,
                    background: filter === f.k ? 'rgba(255,107,0,.12)' : 'transparent',
                    color: filter === f.k ? theme.o2 : theme.gray,
                    fontFamily: "'Cairo',sans-serif",
                    fontSize: 11,
                    cursor: 'pointer',
                  }}
                >
                  {f.l}
                </button>
              ))}
            </div>
          </div>

          <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 10, color: theme.gray }}>
            قائمة المرضى ({filtered.length})
          </div>

          {filtered.map(p => (
            <PatientCard
              key={p.id}
              patient={p}
              selected={selectedPatientId === p.id}
              onClick={() => onSelectPatient(selectedPatientId === p.id ? null : p.id)}
            />
          ))}
        </div>

        {/* Detail panel */}
        {selectedPatient && (
          <div>
            <button
              onClick={() => onSelectPatient(null)}
              style={{ ...theme.nbtnG, marginBottom: 12, fontSize: 12 }}
            >
              ← العودة للقائمة
            </button>
            <PatientDetailPanel
              patient={selectedPatient}
              sessions={patientSessions}
              isSubscribed={user.isSubscribed}
              onAssignGame={gameId => {
                onAssignGame(selectedPatient.id, gameId);
                showToast(`تم تعيين اللعبة للطفل ${selectedPatient.name} ✓`);
              }}
            />
          </div>
        )}

        {!selectedPatient && (
          <div
            style={{
              background: theme.card,
              border: `1px solid ${theme.border}`,
              borderRadius: 18,
              padding: 40,
              textAlign: 'center',
              display: 'none',
            }}
          />
        )}
      </div>

      {!selectedPatient && filtered.length > 0 && (
        <div
          style={{
            background: 'rgba(0,212,255,0.06)',
            border: '1px solid rgba(0,212,255,0.2)',
            borderRadius: 16,
            padding: 24,
            textAlign: 'center',
            marginTop: 8,
          }}
        >
          <div style={{ fontSize: 32, marginBottom: 10 }}>👆</div>
          <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 6 }}>اختر مريضاً لعرض التفاصيل</div>
          <div style={{ fontSize: 12, color: theme.gray }}>
            اضغط على أي مريض لعرض تقرير الحالة، تطور المهارات، وسجل الألعاب التكيفية
          </div>
        </div>
      )}
    </div>
  );
}
