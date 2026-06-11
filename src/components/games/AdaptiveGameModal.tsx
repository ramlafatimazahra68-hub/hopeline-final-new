import { useState, useCallback } from 'react';
import type { AdaptiveGame, Patient, User } from '../../types';
import {
  ADAPTIVE_GAMES,
  getDifficultyLabel,
  pickAdaptiveQuestion,
  shuffleOptions,
} from '../../data/adaptiveGames';
import { theme } from '../../styles/theme';

interface AdaptiveGameModalProps {
  game: AdaptiveGame;
  user: User | null;
  patients: Patient[];
  activePatientId: string;
  onClose: () => void;
  onRecordSession: (data: {
    patientId: string;
    patientName: string;
    gameId: string;
    gameTitle: string;
    score: number;
    maxScore: number;
    difficultyLevel: number;
    correctStreak: number;
    skills: string[];
  }) => void;
  showToast: (msg: string) => void;
  onSubscribe: () => void;
}

const TOTAL_QUESTIONS = 5;

export function AdaptiveGameModal({
  game,
  user,
  patients,
  activePatientId,
  onClose,
  onRecordSession,
  showToast,
  onSubscribe,
}: AdaptiveGameModalProps) {
  const [patientId, setPatientId] = useState(activePatientId || patients[0]?.id || '');
  const [difficulty, setDifficulty] = useState(1);
  const [streak, setStreak] = useState(0);
  const [qNum, setQNum] = useState(0);
  const [score, setScore] = useState(0);
  const [usedIndices, setUsedIndices] = useState<Set<number>>(new Set());
  const [currentQ, setCurrentQ] = useState(() => pickAdaptiveQuestion(game, 1, new Set()));
  const [options, setOptions] = useState<number[]>(() => {
    const ans = currentQ.op === '+' ? currentQ.qa + currentQ.qb : currentQ.qa - currentQ.qb;
    return shuffleOptions(ans);
  });
  const [answered, setAnswered] = useState<{ val: number; correct: number } | null>(null);
  const [finished, setFinished] = useState(false);

  const isSpecialist = user?.role === 'specialist';
  const isSubscribed = user?.isSubscribed ?? false;
  const isPremiumLocked = game.tier === 'premium' && isSpecialist && !isSubscribed;
  const isParent = user?.role === 'parent';

  const patient = patients.find(p => p.id === patientId);
  const canPlay = !isPremiumLocked && (
    isParent
      ? patient?.assignedGames.includes(game.id)
      : isSubscribed || game.tier === 'free'
  );

  const correctAns = currentQ.op === '+' ? currentQ.qa + currentQ.qb : currentQ.qa - currentQ.qb;

  const nextQuestion = useCallback(
    (newDifficulty: number, newStreak: number, newUsed: Set<number>) => {
      const q = pickAdaptiveQuestion(game, newDifficulty, newUsed);
      const ans = q.op === '+' ? q.qa + q.qb : q.qa - q.qb;
      setCurrentQ(q);
      setOptions(shuffleOptions(ans));
      setUsedIndices(new Set([...newUsed, q.index]));
    },
    [game]
  );

  const handleAnswer = (val: number) => {
    if (answered || finished) return;
    setAnswered({ val, correct: correctAns });
    const isCorrect = val === correctAns;
    const newScore = score + (isCorrect ? 20 : 0);
    const newStreak = isCorrect ? streak + 1 : 0;
    const newDifficulty = isCorrect
      ? Math.min(5, difficulty + (newStreak >= 2 ? 1 : 0))
      : Math.max(1, difficulty - 1);

    setTimeout(() => {
      setAnswered(null);
      if (qNum + 1 >= TOTAL_QUESTIONS) {
        setScore(newScore);
        setFinished(true);
        const p = patients.find(x => x.id === patientId);
        if (p) {
          onRecordSession({
            patientId: p.id,
            patientName: p.name,
            gameId: game.id,
            gameTitle: game.title,
            score: newScore,
            maxScore: TOTAL_QUESTIONS * 20,
            difficultyLevel: newDifficulty,
            correctStreak: newStreak,
            skills: game.skills,
          });
          showToast('تم حفظ النتائج — تظهر الآن في لوحة الأخصائي ✓');
        }
      } else {
        setScore(newScore);
        setStreak(newStreak);
        setDifficulty(newDifficulty);
        setQNum(n => n + 1);
        nextQuestion(newDifficulty, newStreak, usedIndices);
      }
    }, 900);
  };

  const restart = () => {
    setQNum(0);
    setScore(0);
    setStreak(0);
    setDifficulty(1);
    setUsedIndices(new Set());
    setFinished(false);
    setAnswered(null);
    const q = pickAdaptiveQuestion(game, 1, new Set());
    const ans = q.op === '+' ? q.qa + q.qb : q.qa - q.qb;
    setCurrentQ(q);
    setOptions(shuffleOptions(ans));
  };

  return (
    <div
      onClick={e => { if (e.target === e.currentTarget) onClose(); }}
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(0,0,0,.88)',
        zIndex: 200,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 16,
      }}
    >
      <div
        style={{
          background: '#060D18',
          border: `1px solid ${theme.border}`,
          borderRadius: 24,
          width: '100%',
          maxWidth: 520,
          overflow: 'hidden',
        }}
      >
        <div style={{ padding: '20px 20px 0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <div style={{ fontSize: 17, fontWeight: 900 }}>{game.title} 🎮</div>
            <div style={{ fontSize: 11, color: theme.cyan, marginTop: 2 }}>
              تكيفي · مستوى {getDifficultyLabel(difficulty)}
            </div>
          </div>
          <button
            onClick={onClose}
            style={{
              width: 32,
              height: 32,
              borderRadius: '50%',
              background: theme.card,
              border: `1px solid ${theme.border}`,
              color: theme.gray,
              cursor: 'pointer',
              fontSize: 17,
              fontFamily: "'Cairo',sans-serif",
            }}
          >
            ×
          </button>
        </div>

        <img src={game.img} alt={game.title} style={{ width: '100%', height: 160, objectFit: 'cover' }} />

        <div style={{ padding: 20 }}>
          {isPremiumLocked ? (
            <div style={{ textAlign: 'center', padding: 24 }}>
              <div style={{ fontSize: 48, marginBottom: 12 }}>🔒</div>
              <div style={{ fontSize: 16, fontWeight: 900, marginBottom: 8 }}>اشتراك مطلوب</div>
              <div style={{ fontSize: 13, color: theme.gray, marginBottom: 20, lineHeight: 1.7 }}>
                الألعاب التكيفية متاحة للأخصائيين المشتركين فقط. اشترك لتفعيل الألعاب ومتابعة تقدم الأطفال.
              </div>
              <button style={theme.bbtnO} onClick={onSubscribe}>⭐ اشترك الآن</button>
            </div>
          ) : !canPlay && isParent ? (
            <div style={{ textAlign: 'center', padding: 24 }}>
              <div style={{ fontSize: 48, marginBottom: 12 }}>⏳</div>
              <div style={{ fontSize: 16, fontWeight: 900, marginBottom: 8 }}>لم تُعيَّن بعد</div>
              <div style={{ fontSize: 13, color: theme.gray, lineHeight: 1.7 }}>
                يجب أن يعيّن الأخصائي هذه اللعبة لطفلك أولاً. تواصل مع أخصائك عبر المنصة.
              </div>
            </div>
          ) : (
            <>
              {(isParent || !user) && patients.length > 0 && (
                <div style={{ marginBottom: 16 }}>
                  <label style={{ fontSize: 12, color: theme.gray, display: 'block', marginBottom: 6 }}>الطفل</label>
                  <select
                    value={patientId}
                    onChange={e => setPatientId(e.target.value)}
                    style={{
                      width: '100%',
                      background: theme.card,
                      border: `1px solid ${theme.border}`,
                      borderRadius: 10,
                      padding: '10px 12px',
                      color: '#fff',
                      fontFamily: "'Cairo',sans-serif",
                      fontSize: 13,
                    }}
                  >
                    {patients.map(p => (
                      <option key={p.id} value={p.id} style={{ background: '#060D18' }}>{p.name}</option>
                    ))}
                  </select>
                </div>
              )}

              <div style={{ display: 'flex', gap: 8, marginBottom: 16, flexWrap: 'wrap' }}>
                {game.skills.map(sk => (
                  <span
                    key={sk}
                    style={{
                      background: 'rgba(0,212,255,.1)',
                      border: '1px solid rgba(0,212,255,.25)',
                      color: theme.cyan,
                      fontSize: 11,
                      padding: '4px 12px',
                      borderRadius: 100,
                    }}
                  >
                    {sk}
                  </span>
                ))}
                <span
                  style={{
                    background: 'rgba(255,184,0,.12)',
                    border: '1px solid rgba(255,184,0,.3)',
                    color: theme.o2,
                    fontSize: 11,
                    padding: '4px 12px',
                    borderRadius: 100,
                  }}
                >
                  🔥 سلسلة: {streak}
                </span>
              </div>

              <div style={{ background: 'rgba(255,255,255,.025)', borderRadius: 14, padding: 20, marginBottom: 16, minHeight: 180 }}>
                {finished ? (
                  <div style={{ textAlign: 'center', padding: 16 }}>
                    <div style={{ fontSize: 52, marginBottom: 12 }}>{score >= 80 ? '🏆' : score >= 60 ? '⭐' : '💪'}</div>
                    <div style={{ fontSize: '1.2rem', fontWeight: 900, marginBottom: 6 }}>
                      {score >= 80 ? 'رائع جداً!' : score >= 60 ? 'أداء جيد!' : 'استمر!'}
                    </div>
                    <div style={{ color: theme.orange, fontSize: '1.1rem', fontWeight: 700 }}>النتيجة: {score}/{TOTAL_QUESTIONS * 20}</div>
                    <div style={{ fontSize: 12, color: theme.gray, marginTop: 8 }}>
                      المستوى النهائي: {getDifficultyLabel(difficulty)}
                    </div>
                    <button style={{ ...theme.bbtnO, marginTop: 16 }} onClick={restart}>العب مجدداً</button>
                  </div>
                ) : (
                  <>
                    <div style={{ fontSize: '1.4rem', fontWeight: 700, textAlign: 'center', marginBottom: 20 }}>
                      {currentQ.qa} {currentQ.op} {currentQ.qb} = ?
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                      {options.map((opt, i) => {
                        let bg = theme.card;
                        let borderColor = theme.border;
                        if (answered) {
                          if (opt === correctAns) { bg = 'rgba(0,212,255,.15)'; borderColor = theme.cyan; }
                          else if (opt === answered.val) { bg = 'rgba(255,68,68,.15)'; borderColor = '#ff4444'; }
                        }
                        return (
                          <button
                            key={i}
                            onClick={() => handleAnswer(opt)}
                            disabled={!!answered}
                            style={{
                              padding: 14,
                              borderRadius: 11,
                              fontSize: '1.1rem',
                              fontWeight: 700,
                              border: `2px solid ${borderColor}`,
                              background: bg,
                              color: '#fff',
                              cursor: answered ? 'not-allowed' : 'pointer',
                              fontFamily: "'Cairo',sans-serif",
                            }}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                  </>
                )}
              </div>

              {!finished && (
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: theme.gray }}>
                  <span>النقاط: <strong style={{ color: theme.orange }}>{score}</strong></span>
                  <span>السؤال: <strong style={{ color: theme.cyan }}>{qNum + 1}/{TOTAL_QUESTIONS}</strong></span>
                  <span>المستوى: <strong style={{ color: theme.o2 }}>{getDifficultyLabel(difficulty)}</strong></span>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export { ADAPTIVE_GAMES };
