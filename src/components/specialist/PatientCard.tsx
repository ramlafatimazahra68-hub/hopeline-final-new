import type { Patient } from '../../types';
import { STATUS_LABELS } from '../../data/patients';
import { cardStyle, theme } from '../../styles/theme';

interface PatientCardProps {
  patient: Patient;
  selected: boolean;
  onClick: () => void;
}

export function PatientCard({ patient, selected, onClick }: PatientCardProps) {
  const status = STATUS_LABELS[patient.status];

  return (
    <div
      onClick={onClick}
      style={{
        ...cardStyle,
        padding: 16,
        cursor: 'pointer',
        borderColor: selected ? 'rgba(255,107,0,0.45)' : theme.border,
        background: selected ? 'rgba(255,107,0,0.08)' : theme.card,
        transition: 'all .2s',
        marginBottom: 10,
      }}
    >
      <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
        <div
          style={{
            width: 46,
            height: 46,
            borderRadius: '50%',
            flexShrink: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 16,
            fontWeight: 700,
            background: 'rgba(0,212,255,0.12)',
            border: '2px solid rgba(0,212,255,0.35)',
            color: theme.cyan,
          }}
        >
          {patient.name.slice(0, 2)}
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 3 }}>
            <span style={{ fontSize: 14, fontWeight: 700 }}>{patient.name}</span>
            <span
              style={{
                fontSize: 10,
                fontWeight: 700,
                padding: '2px 8px',
                borderRadius: 100,
                color: status.color,
                background: status.bg,
              }}
            >
              {status.label}
            </span>
          </div>
          <div style={{ fontSize: 11, color: theme.gray }}>{patient.grade} · {patient.age} سنوات</div>
          <div style={{ fontSize: 10, color: theme.cyan, marginTop: 2 }}>
            آخر نشاط: {patient.lastActivity}
          </div>
        </div>
        <div style={{ textAlign: 'center', flexShrink: 0 }}>
          <div style={{ fontSize: 18, fontWeight: 900, color: theme.orange }}>{patient.overallProgress}%</div>
          <div style={{ fontSize: 9, color: theme.gray }}>التقدم</div>
        </div>
      </div>
      <div style={{ marginTop: 10 }}>
        <div style={{ background: 'rgba(255,255,255,0.07)', borderRadius: 100, height: 5, overflow: 'hidden' }}>
          <div
            style={{
              height: '100%',
              width: `${patient.overallProgress}%`,
              borderRadius: 100,
              background: 'linear-gradient(90deg,#FF6B00,#FFB800)',
              transition: 'width .4s',
            }}
          />
        </div>
      </div>
    </div>
  );
}
