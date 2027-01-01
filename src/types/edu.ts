export type RiasecCode = 'R' | 'I' | 'A' | 'S' | 'E' | 'C';

export type StepId = 'home' | 'school' | 'holland' | 'wishes' | 'result';

export interface HighSchool {
  maTruong: string;
  tenTruong: string;
  tinhThanh: string;
  loaiHinh: string;
  website: string;
  googleMaps: string;
  diaChi: string;
  anhTruongRaw: string;
  logoTruongRaw: string;
  anhTruongUrls: string[];
  logoTruongUrls: string[];
}

export interface ThptCombo {
  maToHop: string;
  maTruong: string;
  tenTruong: string;
  namHoc: string;
  monLuaChon: string[];
  chuyenDe: string[];
}

export interface SubjectItem {
  maMon: string;
  tenMon: string;
  nhomMon: string;
}

export interface HollandQuestion {
  maCauHoi: string;
  stt: number;
  nhom: RiasecCode;
  tenNhom: string;
  phanLoai: string;
  noiDung: string;
  diem: number;
}

export interface HollandCareerGroup {
  code: RiasecCode;
  careers: string[];
  fromSheet: boolean;
}

export interface Province {
  maTinh: string;
  tenTinh: string;
  khuVuc?: string;
}

export interface University {
  maTruong: string;
  tenTruong: string;
  maTinh: string;
  tinhThanh: string;
  loaiHinh?: string;
  website?: string;
}

export interface AdmissionComboItem {
  maToHop: string;
  subjects: string[];
  phuongThuc: string;
  dieukien: string;
}

export interface MajorOption {
  key: string;
  maTruong: string;
  tenTruong: string;
  tinhThanh: string;
  maNganh: string;
  tenNganh: string;
  combos: AdmissionComboItem[];
}

export interface EduData {
  schools: HighSchool[];
  thptCombos: ThptCombo[];
  subjects: SubjectItem[];
  hollandQuestions: HollandQuestion[];
  careerMap: Record<RiasecCode, HollandCareerGroup>;
  provinces: Province[];
  universities: University[];
  majorsByUniversity: Record<string, MajorOption[]>;
  loadedAt: string;
}

export interface WishSelection {
  id: string;
  tinhThanh: string;
  maTruongDH: string;
  majorKey: string;
}

export interface ResolvedWish {
  order: number; // 1, 2, 3
  id: string;
  tinhThanh: string;
  maTruongDH: string;
  tenTruongDH: string;
  maNganh: string;
  tenNganh: string;
  combos: AdmissionComboItem[];
}

export interface RiasecScoreItem {
  code: RiasecCode;
  score: number;
  total: number;
  percent: number;
  rank: number;
}

export interface ScoredThptCombo {
  combo: ThptCombo;
  totalScore: number; // 0..100
  wishScore: number; // 0..1
  strengthScore: number; // 0..1
  hollandScore: number; // 0..1
  matchedNv1Count: number;
  matchedAllWishCount: number;
  matchedStrengths: string[];
  isTop1: boolean;
  rank: number;
}

export interface ExamSubjectSlot {
  subject: string;
  role: 'Bắt buộc theo nguyện vọng' | 'Giao thoa nguyện vọng' | 'Đề xuất bổ trợ';
}

export interface ExamPlan {
  mandatory: string[];
  elective1: ExamSubjectSlot;
  elective2: ExamSubjectSlot;
  allFour: string[];
  satisfiedWishCount: number;
  totalWishCount: number;
}

export interface WishEvaluation {
  wish: ResolvedWish;
  examCombos: AdmissionComboItem[]; // combos using THPT graduation exam (excludes Q00/Q21/K00/etc.)
  matchedCombos: AdmissionComboItem[];
  status: 'met' | 'met_with_condition' | 'unmet';
  statusLabel: string;
  conditionNote?: string;
}

export interface SavePayload {
  hoTen: string;
  maTruongTHPT: string;
  tenTruongTHPT: string;
  maHolland: string;
  nv1: {
    maTruongDH: string;
    maNganh: string;
    tinhThanh: string;
  };
  toHopTop1: string;
  monTheManh: string[];
  nguyenVong: Array<{
    thuTu: number;
    maTruongDH: string;
    tenTruongDH: string;
    maNganh: string;
    tenNganh: string;
    tinhThanh: string;
  }>;
  bonMonThi: string[];
}
