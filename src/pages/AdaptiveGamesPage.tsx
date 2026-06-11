import type { AdaptiveGame, Patient, User } from '../types';
import { ADAPTIVE_GAMES } from '../data/adaptiveGames';
import { theme } from '../styles/theme';

interface AdaptiveGamesPageProps {
  user: User | null;
  patients: Patient[];
  onOpenGame: (game: AdaptiveGame) => void;
  onNavigate: (page: string) => void;
  onSubscribe: () => void;
  showToast: (msg: string) => void;
}

export function AdaptiveGamesPage({
  user,
  patients,
  onOpenGame,
  onNavigate,
  onSubscribe,
  showToast,
}: AdaptiveGamesPageProps) {
  const isSpecialist = user?.role === 'specialist';
  const isSubscribed = user?.isSubscribed ?? false;
  const isParent = user?.role === 'parent';

  const handleGameClick = (game: AdaptiveGame) => {
    if (isSpecialist && !isSubscribed) {
      showToast('الألعاب التكيفية تتطلب اشتراكاً — اضغط "اشترك" للتفعيل');
      return;
    }
    if (isParent) {
      const hasAssigned = patients.some(p => p.assignedGames.includes(game.id));
      if (!hasAssigned) {
        showToast('هذه اللعبة لم تُعيَّن لطفلك بعد — تواصل مع الأخصائي');
        return;
      }
    }
    onOpenGame(game);
  };

  return (
    <div style={{ position: 'relative', zIndex: 1, padding: '10px 1.5rem 50px', maxWidth: 1100, margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 16, marginBottom: 24 }}>
        <div>
          <div style={{ fontSize: '1.5rem', fontWeight: 900, marginBottom: 6 }}>
            🎮 الألعاب <span style={{ color: theme.orange }}>التكيفية</span>
          </div>
          <div style={{ color: theme.gray, fontSize: 13, lineHeight: 1.7 }}>
            ألعاب تعليمية تتكيف مع مستوى الطفل — النتائج تظهر مباشرة في لوحة الأخصائي
          </div>
        </div>
        {isSpecialist && !isSubscribed && (
          <button style={theme.bbtnO} onClick={onSubscribe}>⭐ اشترك للوصول الكامل</button>
        )}
        {isSpecialist && isSubscribed && (
          <button style={{ ...theme.bbtnL, borderColor: 'rgba(0,212,255,0.35)', color: theme.cyan }} onClick={() => onNavigate('specialist-portal')}>
            🏥 لوحة الأخصائي
          </button>
        )}
      </div>

      {!user && (
        <div
          style={{
            background: 'rgba(255,184,0,0.08)',
            border: '1px solid rgba(255,184,0,0.25)',
            borderRadius: 14,
            padding: 16,
            marginBottom: 20,
            fontSize: 13,
            color: theme.o2,
          }}
        >
          💡 سجّل دخولك كأخصائي مشترك أو ولي أمر للوصول للألعاب التكيفية
        </div>
      )}

      {isSpecialist && isSubscribed && (
        <div
          style={{
            background: 'rgba(0,212,255,0.06)',
            border: '1px solid rgba(0,212,255,0.2)',
            borderRadius: 14,
            padding: 16,
            marginBottom: 20,
            fontSize: 13,
            color: theme.cyan,
            lineHeight: 1.7,
          }}
        >
          ✅ اشتراكك مفعّل — عيّن الألعاب للمرضى من لوحة الأخصائي، ويلعب الأطفال من المنزل مع متابعة فورية للنتائج
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(220px,1fr))', gap: 18 }}>
        {ADAPTIVE_GAMES.map(g => {
          const locked = isSpecialist && !isSubscribed;
          const parentAssigned = isParent && patients.some(p => p.assignedGames.includes(g.id));

          return (
            <div
              key={g.id}
              onClick={() => handleGameClick(g)}
              style={{
                background: theme.card,
                border: `1px solid ${theme.border}`,
                borderRadius: 20,
                overflow: 'hidden',
                cursor: locked ? 'not-allowed' : 'pointer',
                opacity: locked ? 0.7 : 1,
                transition: 'all .3s',
                position: 'relative',
              }}
            >
              {locked && (
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'rgba(3,8,15,0.55)',
                    zIndex: 2,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 32,
                  }}
                >
                  🔒
                </div>
              )}
              <div style={{ height: 130, position: 'relative', overflow: 'hidden', background: g.bg }}>
                <img src={g.img} alt={g.title} style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.85 }} />
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top,rgba(3,8,15,.85) 0%,transparent 60%)' }} />
                <div style={{ position: 'absolute', top: 8, right: 8, background: 'rgba(0,212,255,.9)', color: '#03080F', fontSize: 10, fontWeight: 700, padding: '3px 9px', borderRadius: 100 }}>
                  {g.badge || 'تكيفي'}
                </div>
                {isParent && parentAssigned && (
                  <div style={{ position: 'absolute', top: 8, left: 8, background: 'rgba(0,255,100,.85)', color: '#03080F', fontSize: 10, fontWeight: 700, padding: '3px 9px', borderRadius: 100 }}>
                    ✓ معيّنة
                  </div>
                )}
              </div>
              <div style={{ padding: 14 }}>
                <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 4 }}>{g.title}</div>
                <div style={{ fontSize: 11, color: theme.gray, lineHeight: 1.5, marginBottom: 8 }}>{g.desc.slice(0, 60)}...</div>
                <div style={{ fontSize: 11, color: theme.gray }}>العمر: {g.age}</div>
                <div style={{ color: theme.o2, fontSize: 12, marginTop: 6 }}>{'★'.repeat(g.stars)}{'☆'.repeat(5 - g.stars)}</div>
              </div>
              <button
                style={{
                  display: 'block',
                  margin: '0 14px 14px',
                  padding: 9,
                  background: locked ? 'rgba(255,255,255,0.1)' : 'linear-gradient(135deg,#00D4FF,#00FFCC)',
                  border: 'none',
                  borderRadius: 10,
                  color: locked ? theme.gray : '#03080F',
                  fontFamily: "'Cairo',sans-serif",
                  fontSize: 13,
                  fontWeight: 700,
                  cursor: locked ? 'not-allowed' : 'pointer',
                  width: 'calc(100% - 28px)',
                }}
              >
                {locked ? '🔒 اشتراك مطلوب' : '▶ العب الآن'}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
