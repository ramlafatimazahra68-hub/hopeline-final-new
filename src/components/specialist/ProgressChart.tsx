import type { SkillProgress } from '../../types';
import { cardStyle, theme } from '../../styles/theme';

interface ProgressChartProps {
  skills: SkillProgress[];
}

export function ProgressChart({ skills }: ProgressChartProps) {
  return (
    <div style={{ ...cardStyle, padding: 20 }}>
      <div style={{ fontSize: 14, fontWeight: 900, marginBottom: 16 }}>📊 تطور المهارات</div>
      {skills.map((bar, i) => {
        const delta = bar.value - bar.previousValue;
        const color = bar.value >= 70 ? theme.cyan : bar.value >= 50 ? theme.orange : theme.o2;
        return (
          <div key={i} style={{ marginBottom: 14 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5, fontSize: 12 }}>
              <span>{bar.skill}</span>
              <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                {delta !== 0 && (
                  <span style={{ fontSize: 10, color: delta > 0 ? '#00ff64' : '#ff4444' }}>
                    {delta > 0 ? `+${delta}%` : `${delta}%`}
                  </span>
                )}
                <span style={{ color, fontWeight: 700 }}>{bar.value}%</span>
              </span>
            </div>
            <div style={{ background: 'rgba(255,255,255,0.07)', borderRadius: 100, height: 7, overflow: 'hidden', position: 'relative' }}>
              <div
                style={{
                  position: 'absolute',
                  height: '100%',
                  width: `${bar.previousValue}%`,
                  borderRadius: 100,
                  background: 'rgba(255,255,255,0.15)',
                }}
              />
              <div
                style={{
                  height: '100%',
                  width: `${bar.value}%`,
                  borderRadius: 100,
                  background: `linear-gradient(90deg,${color},${color === theme.cyan ? theme.c2 : theme.o2})`,
                  transition: 'width .5s',
                  position: 'relative',
                }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}
