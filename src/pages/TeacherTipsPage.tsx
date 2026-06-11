import { TEACHER_TIPS_SECTIONS, TEACHER_QUICK_TIPS } from '../data/teacherTips';
import { theme } from '../styles/theme';

interface TeacherTipsPageProps {
  onNavigate: (page: string) => void;
}

export function TeacherTipsPage({ onNavigate }: TeacherTipsPageProps) {
  return (
    <div style={{ position: 'relative', zIndex: 1, padding: '10px 1.5rem 50px', maxWidth: 1100, margin: '0 auto' }}>
      <div style={{ fontSize: '1.5rem', fontWeight: 900, marginBottom: 6 }}>
        📚 دليل <span style={{ color: theme.cyan }}>المعلمين</span>
      </div>
      <div style={{ color: theme.gray, fontSize: 13, marginBottom: 22, lineHeight: 1.7 }}>
        نصائح عملية وأساليب تربوية موصى بها للتعامل مع أطفال صعوبات تعلم الرياضيات (الديسكالكوليا)
      </div>

      {/* Hero */}
      <div
        style={{
          background: 'linear-gradient(135deg,rgba(0,212,255,.12),rgba(180,80,255,.08))',
          border: '1px solid rgba(0,212,255,.25)',
          borderRadius: 20,
          padding: '24px 22px',
          marginBottom: 24,
          display: 'flex',
          gap: 16,
          alignItems: 'flex-start',
        }}
      >
        <div
          style={{
            width: 56,
            height: 56,
            borderRadius: 16,
            flexShrink: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 28,
            background: 'rgba(0,212,255,.15)',
            border: '1px solid rgba(0,212,255,.3)',
          }}
        >
          🎓
        </div>
        <div>
          <div style={{ fontSize: 15, fontWeight: 800, marginBottom: 8, color: theme.cyan }}>
            شريكك في دعم كل طفل
          </div>
          <div style={{ fontSize: 13, color: theme.gray, lineHeight: 1.75 }}>
            الديسكالكوليا ليست كسلاً ولا ضعف ذكاء — بل اختلاف عصبي يحتاج فهماً وتكييفاً. هذا الدليل يجمع أفضل الممارسات
            الصفية والتربوية المعتمدة علمياً.
          </div>
        </div>
      </div>

      {/* Quick tips grid */}
      <div style={{ marginBottom: 24 }}>
        <div style={{ fontSize: 14, fontWeight: 900, marginBottom: 14 }}>⚡ نصائح سريعة</div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))', gap: 10 }}>
          {TEACHER_QUICK_TIPS.map((t, i) => (
            <div
              key={i}
              style={{
                background: theme.card,
                border: `1px solid ${theme.border}`,
                borderRadius: 14,
                padding: '14px 16px',
                display: 'flex',
                gap: 10,
                alignItems: 'flex-start',
              }}
            >
              <span style={{ fontSize: 20, flexShrink: 0 }}>{t.icon}</span>
              <span style={{ fontSize: 12, color: theme.gray, lineHeight: 1.6 }}>{t.tip}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Main sections */}
      {TEACHER_TIPS_SECTIONS.map((sec, i) => (
        <div
          key={i}
          style={{
            background: theme.card,
            border: `1px solid ${theme.border}`,
            borderRadius: 18,
            padding: 20,
            marginBottom: 14,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14 }}>
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: 12,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 20,
                background: sec.bg,
                border: `1px solid ${sec.color}33`,
              }}
            >
              {sec.icon}
            </div>
            <div style={{ fontSize: 15, fontWeight: 800, color: sec.color }}>{sec.title}</div>
          </div>
          <ul style={{ margin: 0, padding: '0 18px 0 0', listStyle: 'none' }}>
            {sec.items.map((item, j) => (
              <li
                key={j}
                style={{
                  fontSize: 13,
                  color: theme.gray,
                  lineHeight: 1.75,
                  marginBottom: 8,
                  position: 'relative',
                  paddingRight: 16,
                }}
              >
                <span style={{ position: 'absolute', right: 0, color: sec.color, fontWeight: 700 }}>•</span>
                {item}
              </li>
            ))}
          </ul>
          {sec.methods && (
            <div style={{ marginTop: 16, display: 'grid', gap: 10 }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: sec.color }}>📖 أساليب تربوية موصى بها</div>
              {sec.methods.map((m, k) => (
                <div
                  key={k}
                  style={{
                    background: 'rgba(255,255,255,0.03)',
                    border: `1px solid ${theme.border}`,
                    borderRadius: 12,
                    padding: '12px 14px',
                  }}
                >
                  <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 4, color: '#fff' }}>{m.title}</div>
                  <div style={{ fontSize: 12, color: theme.gray, lineHeight: 1.6 }}>{m.desc}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      ))}

      {/* CTAs */}
      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 8 }}>
        <button style={theme.bbtnO} onClick={() => onNavigate('diagnostic')}>
          🧩 التشخيص الذكي للطلاب
        </button>
        <button style={{ ...theme.bbtnL, borderColor: 'rgba(0,212,255,0.35)', color: theme.cyan }} onClick={() => onNavigate('adaptive-games')}>
          🎮 الألعاب التكيفية
        </button>
        <button style={theme.bbtnL} onClick={() => onNavigate('community')}>
          💬 مجتمع الأخصائيين
        </button>
      </div>
    </div>
  );
}
