import type { CaseMilestone } from '../../types';
import { cardStyle, theme } from '../../styles/theme';

const TYPE_CONFIG: Record<CaseMilestone['type'], { icon: string; color: string }> = {
  diagnostic: { icon: '🧠', color: '#FF6B00' },
  session: { icon: '👥', color: '#00D4FF' },
  game: { icon: '🎮', color: '#FFB800' },
  note: { icon: '📝', color: '#b44fff' },
  improvement: { icon: '📈', color: '#00ff64' },
};

interface CaseTimelineProps {
  milestones: CaseMilestone[];
}

export function CaseTimeline({ milestones }: CaseTimelineProps) {
  return (
    <div style={{ ...cardStyle, padding: 20 }}>
      <div style={{ fontSize: 14, fontWeight: 900, marginBottom: 16 }}>📋 سجل الحالة والمتابعة</div>
      <div style={{ position: 'relative', paddingRight: 20 }}>
        <div
          style={{
            position: 'absolute',
            right: 7,
            top: 8,
            bottom: 8,
            width: 2,
            background: 'rgba(255,255,255,0.1)',
          }}
        />
        {milestones.map((m, i) => {
          const cfg = TYPE_CONFIG[m.type];
          return (
            <div key={m.id} style={{ position: 'relative', marginBottom: i < milestones.length - 1 ? 18 : 0, paddingRight: 24 }}>
              <div
                style={{
                  position: 'absolute',
                  right: 0,
                  top: 4,
                  width: 16,
                  height: 16,
                  borderRadius: '50%',
                  background: cfg.color,
                  border: '2px solid #060D18',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 8,
                }}
              />
              <div style={{ fontSize: 10, color: theme.gray, marginBottom: 3 }}>{m.date}</div>
              <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 4, display: 'flex', alignItems: 'center', gap: 6 }}>
                <span>{cfg.icon}</span> {m.title}
              </div>
              <div style={{ fontSize: 12, color: theme.gray, lineHeight: 1.6 }}>{m.description}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
