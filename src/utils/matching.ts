import type {
  AdmissionComboItem,
  ExamPlan,
  ResolvedWish,
  RiasecCode,
  RiasecScoreItem,
  ScoredThptCombo,
  ThptCombo,
  WishEvaluation,
} from '../types/edu';

export const RIASEC_ORDER: RiasecCode[] = ['R', 'I', 'A', 'S', 'E', 'C'];

export const RIASEC_META: Record<
  RiasecCode,
  {
    code: RiasecCode;
    name: string;
    shortName: string;
    description: string;
    color: string;
    bgLight: string;
    borderLight: string;
    textDark: string;
    preferredSubjects: string[];
    fallbackCareers: string[];
  }
> = {
  R: {
    code: 'R',
    name: 'Kỹ thuật (Realistic)',
    shortName: 'Kỹ thuật',
    description: 'Thích thực hành, máy móc, công nghệ, vận hành hệ thống và làm việc cụ thể.',
    color: '#1D63ED',
    bgLight: 'bg-blue-50',
    borderLight: 'border-blue-200',
    textDark: 'text-blue-700',
    preferredSubjects: ['Vật lí', 'Công nghệ', 'Tin học', 'Hóa học', 'Địa lí'],
    fallbackCareers: [
      'Kỹ sư Cơ khí',
      'Kỹ sư Điện – Điện tử',
      'Kỹ thuật Ô tô',
      'Tự động hóa',
      'Kỹ thuật Xây dựng',
      'Kiến trúc công trình',
      'Công nghệ Nông nghiệp',
      'Kỹ thuật Viễn thông',
    ],
  },
  I: {
    code: 'I',
    name: 'Nghiên cứu (Investigative)',
    shortName: 'Nghiên cứu',
    description: 'Thích phân tích, khám phá quy luật, giải quyết vấn đề khoa học và dữ liệu.',
    color: '#0284C7',
    bgLight: 'bg-sky-50',
    borderLight: 'border-sky-200',
    textDark: 'text-sky-700',
    preferredSubjects: ['Vật lí', 'Hóa học', 'Sinh học', 'Tin học'],
    fallbackCareers: [
      'Khoa học Máy tính',
      'Trí tuệ nhân tạo & Dữ liệu',
      'Y khoa',
      'Dược học',
      'Công nghệ Sinh học',
      'Vật lý kỹ thuật',
      'Hóa học ứng dụng',
      'Toán ứng dụng',
    ],
  },
  A: {
    code: 'A',
    name: 'Nghệ thuật (Artistic)',
    shortName: 'Nghệ thuật',
    description: 'Giàu sáng tạo, nhạy cảm thẩm mỹ, thích thiết kế, ngôn ngữ và biểu đạt ý tưởng.',
    color: '#4F46E5',
    bgLight: 'bg-indigo-50',
    borderLight: 'border-indigo-200',
    textDark: 'text-indigo-700',
    preferredSubjects: ['Mĩ thuật', 'Âm nhạc', 'Địa lí', 'Giáo dục kinh tế và pháp luật', 'Tin học'],
    fallbackCareers: [
      'Thiết kế đồ họa',
      'Kiến trúc',
      'Thiết kế nội thất',
      'Truyền thông đa phương tiện',
      'Ngôn ngữ Anh',
      'Báo chí',
      'Thiết kế thời trang',
      'Sáng tạo nội dung',
    ],
  },
  S: {
    code: 'S',
    name: 'Xã hội (Social)',
    shortName: 'Xã hội',
    description: 'Thích lắng nghe, giảng dạy, chăm sóc, kết nối và hỗ trợ cộng đồng.',
    color: '#059669',
    bgLight: 'bg-emerald-50',
    borderLight: 'border-emerald-200',
    textDark: 'text-emerald-700',
    preferredSubjects: ['Sinh học', 'Địa lí', 'Giáo dục kinh tế và pháp luật', 'Hóa học'],
    fallbackCareers: [
      'Sư phạm',
      'Tâm lý học',
      'Điều dưỡng',
      'Y tế công cộng',
      'Công tác xã hội',
      'Quan hệ công chúng',
      'Quản trị Nhân lực',
      'Du lịch – Lữ hành',
    ],
  },
  E: {
    code: 'E',
    name: 'Quản lý (Enterprising)',
    shortName: 'Quản lý',
    description: 'Năng động, thích dẫn dắt, thuyết phục, kinh doanh và ra quyết định chiến lược.',
    color: '#D97706',
    bgLight: 'bg-amber-50',
    borderLight: 'border-amber-200',
    textDark: 'text-amber-700',
    preferredSubjects: ['Giáo dục kinh tế và pháp luật', 'Địa lí', 'Tin học', 'Vật lí'],
    fallbackCareers: [
      'Quản trị Kinh doanh',
      'Marketing',
      'Thương mại quốc tế',
      'Kinh tế số',
      'Luật kinh tế',
      'Quản trị Khách sạn',
      'Logistics & Chuỗi cung ứng',
      'Bất động sản',
    ],
  },
  C: {
    code: 'C',
    name: 'Nghiệp vụ (Conventional)',
    shortName: 'Nghiệp vụ',
    description: 'Cẩn thận, logic, làm việc có kế hoạch, yêu thích quy trình và con số rõ ràng.',
    color: '#475569',
    bgLight: 'bg-slate-100',
    borderLight: 'border-slate-300',
    textDark: 'text-slate-700',
    preferredSubjects: ['Tin học', 'Giáo dục kinh tế và pháp luật', 'Địa lí', 'Hóa học', 'Vật lí'],
    fallbackCareers: [
      'Kế toán',
      'Kiểm toán',
      'Tài chính – Ngân hàng',
      'Hệ thống thông tin quản lý',
      'Thống kê kinh tế',
      'Quản lý văn phòng',
      'Thuế & Hải quan',
      'Phân tích nghiệp vụ',
    ],
  },
};

// Strictly the 13 familiar THCS subjects requested by user
export const THCS_STRENGTH_SUBJECTS: string[] = [
  'Toán',
  'Ngữ văn',
  'Tiếng Anh',
  'Vật lí',
  'Hóa học',
  'Sinh học',
  'Lịch sử',
  'Địa lí',
  'Giáo dục công dân',
  'Tin học',
  'Công nghệ',
  'Âm nhạc',
  'Mĩ thuật',
];

// Strictly the 5 mandatory THPT subjects requested by user for Page 5 Section 3 Col 1
export const MANDATORY_THPT_SUBJECTS: string[] = [
  'Toán',
  'Ngữ văn',
  'Ngoại ngữ',
  'Lịch sử',
  'Giáo dục thể chất',
];

// Subjects eligible to be chosen as graduation exam electives (alongside mandatory Toán & Ngữ văn)
const NON_EXAM_MANDATORY = new Set(['Giáo dục thể chất']);

// Separate / aptitude test codes excluded from THPT graduation exam matching
const EXCLUDED_COMBO_CODES = new Set(['Q00', 'Q21', 'K00']);

export function normalizeTextKey(input: string): string {
  return String(input || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

/**
 * Normalizes Vietnamese subject labels from THPT sheets, THCS list, and university exam sheets
 * into canonical names so matching works reliably across spelling variants ("Vật lý" vs "Vật lí",
 * "Giáo dục công dân" -> "Giáo dục kinh tế và pháp luật", "Tiếng Anh" -> "Ngoại ngữ").
 */
export function canonicalSubject(raw: string): string {
  const s = normalizeTextKey(raw);
  if (!s || s === 'khong' || s === 'na') return '';
  if (s.includes('toan')) return 'Toán';
  if (s.includes('ngu van') || s === 'van') return 'Ngữ văn';
  if (s.includes('tieng anh') || s.includes('ngoai ngu') || s.includes('ielts') || s.includes('toeic')) {
    return 'Ngoại ngữ';
  }
  if (s.includes('tieng phap') || s.includes('tieng trung') || s.includes('tieng nhat') || s.includes('tieng han') || s.includes('tieng nga') || s.includes('tieng duc')) {
    return 'Ngoại ngữ';
  }
  if (s.includes('vat li') || s.includes('vat ly') || s === 'ly' || s === 'li') return 'Vật lí';
  if (s.includes('hoa hoc') || s === 'hoa') return 'Hóa học';
  if (s.includes('sinh hoc') || s === 'sinh') return 'Sinh học';
  if (s.includes('lich su') || s === 'su') return 'Lịch sử';
  if (s.includes('dia li') || s.includes('dia ly') || s === 'dia') return 'Địa lí';
  if (
    s.includes('gdcd') ||
    s.includes('giao duc cong dan') ||
    s.includes('kinh te va phap luat') ||
    s.includes('ktpl')
  ) {
    return 'Giáo dục kinh tế và pháp luật';
  }
  if (s.includes('tin hoc') || s === 'tin') return 'Tin học';
  if (s.includes('cong nghe')) return 'Công nghệ';
  if (s.includes('am nhac')) return 'Âm nhạc';
  if (s.includes('mi thuat') || s.includes('my thuat')) return 'Mĩ thuật';
  if (s.includes('giao duc the chat') || s === 'the duc') return 'Giáo dục thể chất';
  return raw.trim();
}

/**
 * Display-friendly subject name for the 4 graduation exam slots
 */
export function displayExamSubject(canonical: string): string {
  if (canonical === 'Ngoại ngữ') return 'Ngoại ngữ (Tiếng Anh)';
  return canonical;
}

/**
 * Checks whether a subject string in TO_HOP_XET_TUYEN is a standard THPT exam subject
 */
function isStandardThptExamSubject(raw: string): boolean {
  const n = normalizeTextKey(raw);
  if (!n || n === 'khong') return false;
  if (
    n.includes('nang khieu') ||
    n.includes('ve ') ||
    n === 've' ||
    n.includes('hat') ||
    n.includes('nhac cu') ||
    n.includes('cao do') ||
    n.includes('tiet tau') ||
    n.includes('tham am') ||
    n.includes('xuong am') ||
    n.includes('hinh hoa') ||
    n.includes('trang tri') ||
    n.includes('ke chuyen') ||
    n.includes('doc dien cam') ||
    n.includes('tdtt') ||
    n.includes('the thao') ||
    n.includes('kien tuong') ||
    n.includes('giai quoc gia') ||
    n.includes('quy dinh bo') ||
    n.includes('tu duy') ||
    n.includes('dinh luong') ||
    n.includes('dinh tinh') ||
    n.includes('doc hieu') ||
    n.includes('ngon ngu') ||
    n.includes('khoa hoc') ||
    n.includes('logic') ||
    n.includes('hoc ba')
  ) {
    return false;
  }
  const c = canonicalSubject(raw);
  return [
    'Toán',
    'Ngữ văn',
    'Ngoại ngữ',
    'Vật lí',
    'Hóa học',
    'Sinh học',
    'Lịch sử',
    'Địa lí',
    'Giáo dục kinh tế và pháp luật',
    'Tin học',
    'Công nghệ',
    'Âm nhạc',
    'Mĩ thuật',
  ].includes(c);
}

/**
 * Checks whether an admission combo has an aptitude or certificate condition
 */
export function hasSupplementaryCondition(combo: AdmissionComboItem): string {
  const notes: string[] = [];
  const rawSubjects = combo.subjects.map((s) => normalizeTextKey(s));
  if (
    rawSubjects.some(
      (s) =>
        s.includes('nang khieu') ||
        s.includes('ve ') ||
        s.includes('hat') ||
        s.includes('tdtt') ||
        s.includes('nhac cu') ||
        s.includes('hinh hoa') ||
        s.includes('trang tri') ||
        s.includes('ke chuyen') ||
        s.includes('xuong am') ||
        s.includes('tham am')
    )
  ) {
    notes.push('Môn năng khiếu');
  }
  if (rawSubjects.some((s) => s.includes('ccnn') || s.includes('ielts') || s.includes('toeic'))) {
    notes.push('Chứng chỉ ngoại ngữ');
  }
  const d = normalizeTextKey(combo.dieukien || '');
  if (d.includes('chung chi') || d.includes('ielts') || d.includes('toeic') || d.includes('sat')) {
    if (!notes.includes('Chứng chỉ ngoại ngữ')) notes.push('Chứng chỉ quốc tế');
  }
  if (d.includes('nang khieu') && !notes.includes('Môn năng khiếu')) {
    notes.push('Thi năng khiếu');
  }
  if (d.includes('so tuyen')) {
    notes.push('Sơ tuyển');
  }
  const pt = normalizeTextKey(combo.phuongThuc || '');
  if (pt.includes('nang khieu') && !notes.includes('Thi năng khiếu') && !notes.includes('Môn năng khiếu')) {
    notes.push('Kết hợp năng khiếu');
  }
  if (pt.includes('chung chi') && !notes.includes('Chứng chỉ ngoại ngữ') && !notes.includes('Chứng chỉ quốc tế')) {
    notes.push('Kết hợp chứng chỉ quốc tế');
  }
  return notes.join(', ');
}

/**
 * Checks whether an admission combo row uses THPT graduation exam scores (excluding Q00, Q21, K00 and separate exams)
 */
export function isThptExamAdmissionCombo(combo: AdmissionComboItem): boolean {
  const code = (combo.maToHop || '').trim().toUpperCase();
  if (!code || EXCLUDED_COMBO_CODES.has(code)) return false;

  const pt = normalizeTextKey(combo.phuongThuc || '');
  if (
    pt.includes('danh gia nang luc') ||
    pt.includes('dgnl') ||
    pt.includes('danh gia tu duy') ||
    pt.includes('dgtd') ||
    pt.includes('hsa') ||
    pt.includes('tsa') ||
    pt.includes('xet tuyen thang') ||
    (pt.includes('hoc ba') && !pt.includes('thpt') && !pt.includes('diem thi'))
  ) {
    return false;
  }

  // Must have at least 2 valid standard THPT exam subjects (3rd may be aptitude for V00, H00, M00, T00...)
  const validSubjects = combo.subjects.filter((s) => isStandardThptExamSubject(s));
  if (validSubjects.length < 2) return false;
  return true;
}

/**
 * Filters a wish's admission combos to deduplicated THPT exam combos
 */
export function getThptExamCombosForWish(wish: ResolvedWish): AdmissionComboItem[] {
  const seen = new Set<string>();
  const result: AdmissionComboItem[] = [];
  for (const combo of wish.combos) {
    if (!isThptExamAdmissionCombo(combo)) continue;
    const key = `${combo.maToHop.toUpperCase()}__${combo.subjects.map(canonicalSubject).sort().join('|')}`;
    if (seen.has(key)) continue;
    seen.add(key);
    result.push(combo);
  }
  return result;
}

/**
 * Computes ordered RIASEC scores from checked question IDs
 */
export function calculateRiasecScores(
  questions: Array<{ maCauHoi: string; nhom: RiasecCode }>,
  checkedIds: Set<string>
): { ranked: RiasecScoreItem[]; top3: RiasecScoreItem[]; code: string; totalChecked: number } {
  const counts: Record<RiasecCode, number> = { R: 0, I: 0, A: 0, S: 0, E: 0, C: 0 };
  const totals: Record<RiasecCode, number> = { R: 0, I: 0, A: 0, S: 0, E: 0, C: 0 };

  for (const q of questions) {
    totals[q.nhom] = (totals[q.nhom] || 0) + 1;
    if (checkedIds.has(q.maCauHoi)) {
      counts[q.nhom] = (counts[q.nhom] || 0) + 1;
    }
  }

  const totalChecked = Object.values(counts).reduce((a, b) => a + b, 0);

  const ranked = RIASEC_ORDER.map((code) => ({
    code,
    score: counts[code],
    total: totals[code] || 18,
    percent: totals[code] ? Math.round((counts[code] / totals[code]) * 100) : 0,
    rank: 0,
  }))
    .sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      return RIASEC_ORDER.indexOf(a.code) - RIASEC_ORDER.indexOf(b.code);
    })
    .map((item, idx) => ({ ...item, rank: idx + 1 }));

  const top3 = ranked.slice(0, 3);
  return {
    ranked,
    top3,
    code: top3.map((x) => x.code).join('-'),
    totalChecked,
  };
}

/**
 * Returns canonical subject set covered by a THPT combination (mandatory exam-capable + 4 elective choices)
 */
export function getAvailableSubjectsForCombo(combo: ThptCombo): Set<string> {
  const set = new Set<string>(['Toán', 'Ngữ văn', 'Ngoại ngữ', 'Lịch sử']);
  for (const m of combo.monLuaChon) {
    const c = canonicalSubject(m);
    if (c) set.add(c);
  }
  return set;
}

/**
 * Counts how many standard THPT exam subjects of an admission combo are covered by the THPT combo
 */
function isAdmissionComboCoveredBySubjects(
  admission: AdmissionComboItem,
  availableCanonical: Set<string>
): boolean {
  const standardSubjects = admission.subjects
    .filter((s) => isStandardThptExamSubject(s))
    .map((s) => canonicalSubject(s));
  if (standardSubjects.length === 0) return false;
  return standardSubjects.every((s) => availableCanonical.has(s));
}

/**
 * Scores all THPT combinations of the selected high school using:
 * 0.60 * WishScore + 0.25 * StrengthScore + 0.15 * HollandScore
 * with priority always given to matching NV1.
 */
export function scoreThptCombinations(
  schoolCombos: ThptCombo[],
  wishes: ResolvedWish[],
  thcsStrengths: string[],
  top3Riasec: RiasecScoreItem[]
): ScoredThptCombo[] {
  const strengthCanonicalSet = new Set(thcsStrengths.map(canonicalSubject).filter(Boolean));
  const top1Code = top3Riasec[0]?.code;
  const top2Code = top3Riasec[1]?.code;
  const top3Code = top3Riasec[2]?.code;

  const hollandWeights = new Map<string, number>();
  const addWeights = (code: RiasecCode | undefined, w: number) => {
    if (!code) return;
    for (const s of RIASEC_META[code].preferredSubjects) {
      const c = canonicalSubject(s);
      hollandWeights.set(c, (hollandWeights.get(c) || 0) + w);
    }
  };
  addWeights(top1Code, 3);
  addWeights(top2Code, 2);
  addWeights(top3Code, 1);

  const maxHollandRaw = Math.max(
    1,
    ...[...hollandWeights.values()].sort((a, b) => b - a).slice(0, 4)
  );
  const maxHollandPossible = (() => {
    const sorted = [...hollandWeights.values()].sort((a, b) => b - a);
    return Math.max(1, sorted.slice(0, 4).reduce((a, b) => a + b, 0) || maxHollandRaw);
  })();

  const nv1 = wishes.find((w) => w.order === 1) || wishes[0];
  const nv1ExamCombos = nv1 ? getThptExamCombosForWish(nv1) : [];

  const scored = schoolCombos.map((combo) => {
    const available = getAvailableSubjectsForCombo(combo);
    const electiveCanonicals = combo.monLuaChon.map(canonicalSubject).filter(Boolean);

    // 1. Wish score (60%) with heavy priority on NV1
    let matchedNv1Count = 0;
    let matchedAllWishCount = 0;
    let wishScore = 0;

    if (wishes.length > 0) {
      const wishOrderWeights = [0.65, 0.22, 0.13];
      let usedWeight = 0;
      let weightedSum = 0;

      wishes.forEach((wish, idx) => {
        const wWeight = wishOrderWeights[idx] ?? 0.1;
        const examCombos = getThptExamCombosForWish(wish);
        if (examCombos.length === 0) return;
        usedWeight += wWeight;
        const matched = examCombos.filter((ec) => isAdmissionComboCoveredBySubjects(ec, available)).length;
        matchedAllWishCount += matched;
        if (wish.order === 1) matchedNv1Count = matched;

        // Covering >=1 combo gives strong base; covering more adds bonus
        const ratio = matched > 0 ? Math.min(1, 0.65 + 0.35 * (matched / Math.min(examCombos.length, 4))) : 0;
        // Extra partial credit if not fully covered yet
        const partial =
          matched === 0
            ? Math.max(
                0,
                ...examCombos.map((ec) => {
                  const std = ec.subjects.filter(isStandardThptExamSubject).map(canonicalSubject);
                  if (std.length === 0) return 0;
                  const hit = std.filter((s) => available.has(s)).length;
                  return (hit / std.length) * 0.45;
                })
              )
            : 0;
        weightedSum += wWeight * (matched > 0 ? ratio : partial);
      });

      wishScore = usedWeight > 0 ? weightedSum / usedWeight : 0;
      // Guarantee NV1 coverage preference
      if (nv1ExamCombos.length > 0 && matchedNv1Count === 0) {
        wishScore *= 0.45;
      }
    }

    // 2. THCS strength score (25%) — mapped via canonicalSubject (GDCD -> KTPL, Tiếng Anh -> Ngoại ngữ)
    const matchedStrengths: string[] = [];
    let strengthScore = 0;
    if (strengthCanonicalSet.size > 0) {
      let hits = 0;
      const seen = new Set<string>();
      for (const m of combo.monLuaChon) {
        const c = canonicalSubject(m);
        if (c && strengthCanonicalSet.has(c) && !seen.has(c)) {
          seen.add(c);
          hits += 1;
          matchedStrengths.push(m);
        }
      }
      strengthScore = Math.min(1, hits / Math.min(4, Math.max(1, strengthCanonicalSet.size)));
    } else {
      strengthScore = 0.5;
    }

    // 3. Holland alignment score (15%)
    const hollandRaw = electiveCanonicals.reduce((sum, c) => sum + (hollandWeights.get(c) || 0), 0);
    const hollandScore = Math.min(1, hollandRaw / maxHollandPossible);

    const totalScore = Math.round((0.6 * wishScore + 0.25 * strengthScore + 0.15 * hollandScore) * 100);

    return {
      combo,
      totalScore,
      wishScore,
      strengthScore,
      hollandScore,
      matchedNv1Count,
      matchedAllWishCount,
      matchedStrengths,
      isTop1: false,
      rank: 0,
    };
  });

  scored.sort((a, b) => {
    // Always prioritize meeting NV1 when NV1 has THPT exam combos
    if (nv1ExamCombos.length > 0) {
      const aMeets = a.matchedNv1Count > 0 ? 1 : 0;
      const bMeets = b.matchedNv1Count > 0 ? 1 : 0;
      if (bMeets !== aMeets) return bMeets - aMeets;
    }
    if (b.totalScore !== a.totalScore) return b.totalScore - a.totalScore;
    if (b.matchedNv1Count !== a.matchedNv1Count) return b.matchedNv1Count - a.matchedNv1Count;
    return b.matchedAllWishCount - a.matchedAllWishCount;
  });

  return scored.map((item, idx) => ({
    ...item,
    rank: idx + 1,
    isTop1: idx === 0,
  }));
}

/**
 * Selects optimal 2 elective graduation exam subjects (alongside mandatory Toán & Ngữ văn)
 * so students cover maximum university wishes (especially NV1).
 */
export function buildExamPlan(
  combo: ThptCombo | null,
  wishes: ResolvedWish[],
  thcsStrengths: string[]
): ExamPlan {
  const candidatesSet = new Set<string>(['Ngoại ngữ', 'Lịch sử']);
  if (combo) {
    for (const m of combo.monLuaChon) {
      const c = canonicalSubject(m);
      if (c && !NON_EXAM_MANDATORY.has(c) && c !== 'Toán' && c !== 'Ngữ văn') {
        candidatesSet.add(c);
      }
    }
  }
  const candidates = [...candidatesSet];
  const strengthSet = new Set(thcsStrengths.map(canonicalSubject).filter(Boolean));

  const wishExamLists = wishes.map((w) => ({
    wish: w,
    combos: getThptExamCombosForWish(w),
  }));

  // Evaluate every unordered pair (e1, e2)
  let bestPair: [string, string] = [candidates[0] || 'Vật lí', candidates[1] || 'Ngoại ngữ'];
  let bestScore = -1;
  let bestSatisfiedCount = 0;

  for (let i = 0; i < candidates.length; i++) {
    for (let j = i + 1; j < candidates.length; j++) {
      const a = candidates[i];
      const b = candidates[j];
      const four = new Set(['Toán', 'Ngữ văn', a, b]);

      let satisfied = 0;
      let weighted = 0;
      let nv1Matched = false;

      wishExamLists.forEach(({ wish, combos }, idx) => {
        if (combos.length === 0) return;
        const matchedCount = combos.filter((ec) => isAdmissionComboCoveredBySubjects(ec, four)).length;
        if (matchedCount > 0) {
          satisfied += 1;
          if (wish.order === 1) nv1Matched = true;
          weighted += (idx === 0 ? 100 : idx === 1 ? 40 : 25) + Math.min(matchedCount, 4) * 3;
        }
      });

      const strengthBonus = (strengthSet.has(a) ? 4 : 0) + (strengthSet.has(b) ? 4 : 0);
      // Slight tie-breaker preference for subjects taught inside the combo's 4 elective subjects
      const comboSet = new Set((combo?.monLuaChon || []).map(canonicalSubject));
      const inComboBonus = (comboSet.has(a) ? 1.5 : 0) + (comboSet.has(b) ? 1.5 : 0);
      const total = weighted + (nv1Matched ? 50 : 0) + strengthBonus + inComboBonus;

      if (total > bestScore) {
        bestScore = total;
        bestPair = [a, b];
        bestSatisfiedCount = satisfied;
      }
    }
  }

  // Order the pair so the one most required by NV1 appears as Tự chọn 1
  const [s1, s2] = bestPair;
  const nv1Combos = wishExamLists[0]?.combos || [];
  const otherCombos = wishExamLists.slice(1).flatMap((x) => x.combos);

  const countIn = (subj: string, list: AdmissionComboItem[]) =>
    list.filter((ec) => ec.subjects.some((s) => canonicalSubject(s) === subj)).length;

  const s1Nv1 = countIn(s1, nv1Combos);
  const s2Nv1 = countIn(s2, nv1Combos);
  const ordered: [string, string] = s2Nv1 > s1Nv1 ? [s2, s1] : [s1, s2];

  const getRole = (
    subj: string,
    slotIndex: 0 | 1
  ): 'Bắt buộc theo nguyện vọng' | 'Giao thoa nguyện vọng' | 'Đề xuất bổ trợ' => {
    const inNv1 = countIn(subj, nv1Combos) > 0;
    const inOthers = countIn(subj, otherCombos) > 0;
    if (slotIndex === 0 && inNv1) return 'Bắt buộc theo nguyện vọng';
    if (inNv1 && inOthers) return 'Giao thoa nguyện vọng';
    if (slotIndex === 0 && countIn(subj, wishExamLists.flatMap((x) => x.combos)) > 0) {
      return 'Bắt buộc theo nguyện vọng';
    }
    if (inOthers || inNv1) return 'Giao thoa nguyện vọng';
    return 'Đề xuất bổ trợ';
  };

  return {
    mandatory: ['Toán', 'Ngữ văn'],
    elective1: {
      subject: displayExamSubject(ordered[0]),
      role: getRole(ordered[0], 0),
    },
    elective2: {
      subject: displayExamSubject(ordered[1]),
      role: getRole(ordered[1], 1),
    },
    allFour: ['Toán', 'Ngữ văn', ordered[0], ordered[1]],
    satisfiedWishCount: bestSatisfiedCount,
    totalWishCount: wishExamLists.filter((w) => w.combos.length > 0).length || wishes.length,
  };
}

/**
 * Evaluates each university wish against the 04 chosen graduation exam subjects
 */
export function evaluateWishesAgainstExam(
  wishes: ResolvedWish[],
  examFourCanonical: string[]
): WishEvaluation[] {
  const fourSet = new Set(examFourCanonical.map(canonicalSubject).filter(Boolean));

  return wishes.map((wish) => {
    const examCombos = getThptExamCombosForWish(wish);
    const matchedCombos = examCombos.filter((ec) => isAdmissionComboCoveredBySubjects(ec, fourSet));

    if (matchedCombos.length === 0) {
      return {
        wish,
        examCombos,
        matchedCombos,
        status: 'unmet',
        statusLabel: 'Chưa đáp ứng yêu cầu về môn thi',
      };
    }

    const condNotes = matchedCombos.map(hasSupplementaryCondition).filter(Boolean);
    const allMatchedHaveCondition = matchedCombos.length > 0 && condNotes.length === matchedCombos.length;

    if (allMatchedHaveCondition) {
      const uniqueNotes = [...new Set(condNotes)].join(', ');
      return {
        wish,
        examCombos,
        matchedCombos,
        status: 'met_with_condition',
        statusLabel: 'Đáp ứng yêu cầu về môn thi, còn điều kiện bổ sung',
        conditionNote: uniqueNotes,
      };
    }

    return {
      wish,
      examCombos,
      matchedCombos,
      status: 'met',
      statusLabel: 'Đáp ứng yêu cầu về môn thi',
    };
  });
}
