import type { AdaptiveGame } from '../types';

export const ADAPTIVE_GAMES: AdaptiveGame[] = [
  {
    id: 'adaptive-numbers',
    title: 'مملكة الأعداد التكيفية',
    age: '٦–٩ سنوات',
    badge: 'تكيفي',
    stars: 5,
    img: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?w=400&q=80',
    desc: 'لعبة تكيفية تضبط صعوبة الأسئلة تلقائياً حسب أداء الطفل. تُتابع النتائج مباشرة في لوحة الأخصائي.',
    skills: ['الأعداد', 'الترتيب', 'التمييز البصري'],
    bg: 'linear-gradient(135deg,#1a0800,#3d1800)',
    tier: 'premium',
    adaptive: true,
    qs: [[3, 5, '+'], [7, 2, '-'], [4, 4, '+'], [9, 3, '-'], [6, 1, '+'], [12, 5, '-'], [8, 7, '+'], [15, 6, '-']],
  },
  {
    id: 'adaptive-shapes',
    title: 'مغامرة الأشكال التكيفية',
    age: '٥–٨ سنوات',
    badge: 'تكيفي',
    stars: 4,
    img: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400&q=80',
    desc: 'استكشاف الأشكال مع تعديل تلقائي لمستوى التحدي بناءً على دقة الإجابات.',
    skills: ['الأشكال الهندسية', 'التصنيف', 'المنطق'],
    bg: 'linear-gradient(135deg,#001a1a,#003333)',
    tier: 'premium',
    adaptive: true,
    qs: [[2, 6, '+'], [8, 4, '-'], [3, 3, '+'], [7, 5, '-'], [5, 2, '+'], [10, 3, '-'], [6, 4, '+'], [9, 7, '-']],
  },
  {
    id: 'adaptive-addition',
    title: 'بطل الجمع التكيفي',
    age: '٦–١٠ سنوات',
    badge: 'الأكثر لعباً',
    stars: 5,
    img: 'https://images.unsplash.com/photo-1596495578065-6e0763fa1178?w=400&q=80',
    desc: 'تحديات جمع تتكيف مع مستوى الطفل — تزداد الصعوبة مع كل إجابة صحيحة متتالية.',
    skills: ['الجمع', 'السرعة الحسابية', 'الذاكرة'],
    bg: 'linear-gradient(135deg,#1a0014,#38002a)',
    tier: 'premium',
    adaptive: true,
    qs: [[5, 3, '+'], [7, 4, '+'], [6, 6, '+'], [8, 2, '+'], [9, 5, '+'], [12, 8, '+'], [15, 7, '+'], [11, 9, '+']],
  },
  {
    id: 'adaptive-subtraction',
    title: 'سحر الطرح التكيفي',
    age: '٧–١١ سنوات',
    badge: 'تكيفي',
    stars: 4,
    img: 'https://images.unsplash.com/photo-1632571401005-458e9d244591?w=400&q=80',
    desc: 'تعلم الطرح عبر تحديات تتدرج صعوبتها حسب أداء الطفل في الوقت الفعلي.',
    skills: ['الطرح', 'التفكير المنطقي', 'حل المسائل'],
    bg: 'linear-gradient(135deg,#001414,#002828)',
    tier: 'premium',
    adaptive: true,
    qs: [[9, 4, '-'], [8, 3, '-'], [7, 2, '-'], [6, 1, '-'], [10, 5, '-'], [14, 6, '-'], [16, 8, '-'], [20, 9, '-']],
  },
  {
    id: 'adaptive-counting',
    title: 'حدائق العدّ التكيفية',
    age: '٤–٧ سنوات',
    badge: 'للمبتدئين',
    stars: 5,
    img: 'https://images.unsplash.com/photo-1553481187-be93c21490a9?w=400&q=80',
    desc: 'عدّ تفاعلي يبدأ بسيطاً ويتقدم تلقائياً مع تحسن الطفل.',
    skills: ['العدّ', 'التناظر', 'الإدراك البصري'],
    bg: 'linear-gradient(135deg,#1a1000,#2d1c00)',
    tier: 'premium',
    adaptive: true,
    qs: [[2, 3, '+'], [4, 1, '+'], [3, 2, '+'], [5, 4, '+'], [6, 3, '+'], [7, 5, '+'], [8, 4, '+'], [9, 6, '+']],
  },
  {
    id: 'adaptive-pattern',
    title: 'لعبة الأنماط التكيفية',
    age: '٨–١٢ سنوات',
    badge: 'تحدٍّ',
    stars: 3,
    img: 'https://images.unsplash.com/photo-1561622539-50afde2e09b5?w=400&q=80',
    desc: 'اكتشاف الأنماط الرقمية مع تعديل ذكي لمستوى التعقيد.',
    skills: ['الأنماط', 'المنطق', 'التسلسل'],
    bg: 'linear-gradient(135deg,#140014,#280028)',
    tier: 'premium',
    adaptive: true,
    qs: [[4, 4, '+'], [6, 3, '-'], [5, 5, '+'], [8, 4, '-'], [7, 7, '+'], [12, 5, '-'], [9, 8, '+'], [15, 6, '-']],
  },
  {
    id: 'adaptive-multiplication',
    title: 'مضاعفات النجوم التكيفية',
    age: '٨–١٢ سنوات',
    badge: 'جديد',
    stars: 5,
    img: 'https://images.unsplash.com/photo-1501139083538-0139583c060f?w=400&q=80',
    desc: 'تعلم الضرب عبر رحلة فضائية تتكيف مع مستوى الطفل.',
    skills: ['الضرب', 'جدول المضاعفات', 'الذاكرة'],
    bg: 'linear-gradient(135deg,#050014,#100030)',
    tier: 'premium',
    adaptive: true,
    qs: [[2, 3, '+'], [3, 4, '+'], [2, 5, '+'], [4, 3, '+'], [5, 4, '+'], [6, 5, '+'], [7, 6, '+'], [8, 7, '+']],
  },
  {
    id: 'adaptive-comparison',
    title: 'من الأكبر؟ — تكيفي',
    age: '٥–٨ سنوات',
    badge: 'تكيفي',
    stars: 4,
    img: 'https://images.unsplash.com/photo-1596495577886-d920f1fb7238?w=400&q=80',
    desc: 'مقارنة الأعداد مع تعديل تلقائي للصعوبة حسب دقة الإجابات.',
    skills: ['المقارنة', 'ترتيب الأعداد', 'المنطق'],
    bg: 'linear-gradient(135deg,#001a0a,#00331a)',
    tier: 'premium',
    adaptive: true,
    qs: [[5, 3, '+'], [9, 2, '-'], [7, 4, '+'], [8, 6, '-'], [6, 3, '+'], [11, 5, '-'], [13, 7, '-'], [10, 8, '+']],
  },
];

export function getDifficultyLabel(level: number): string {
  if (level <= 1) return 'مبتدئ';
  if (level <= 2) return 'سهل';
  if (level <= 3) return 'متوسط';
  if (level <= 4) return 'متقدم';
  return 'خبير';
}

export function pickAdaptiveQuestion(
  game: AdaptiveGame,
  difficultyLevel: number,
  usedIndices: Set<number>
): { qa: number; qb: number; op: string; index: number } {
  const poolSize = game.qs.length;
  const maxIndex = Math.min(poolSize - 1, Math.max(2, difficultyLevel + 2));
  const available: number[] = [];
  for (let i = 0; i <= maxIndex; i++) {
    if (!usedIndices.has(i)) available.push(i);
  }
  const index = available.length > 0
    ? available[Math.floor(Math.random() * available.length)]
    : Math.floor(Math.random() * (maxIndex + 1));
  const [qa, qb, op] = game.qs[index];
  return { qa, qb, op, index };
}

export function shuffleOptions(correct: number): number[] {
  const wrong = [
    Math.abs(correct + (Math.random() > 0.5 ? 1 : -1)),
    Math.abs(correct + 2),
    Math.abs(correct - 3),
  ].filter(v => v !== correct);
  const opts = [correct, ...wrong.slice(0, 3)];
  return [...opts].sort(() => Math.random() - 0.5);
}
