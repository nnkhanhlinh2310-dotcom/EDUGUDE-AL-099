import type {
  AdmissionComboItem,
  EduData,
  HighSchool,
  HollandCareerGroup,
  HollandQuestion,
  MajorOption,
  Province,
  RiasecCode,
  SavePayload,
  SubjectItem,
  ThptCombo,
  University,
} from '../types/edu';
import { RIASEC_META, RIASEC_ORDER, normalizeTextKey } from './matching';

export const SHEETS_API_URL =
  'https://script.google.com/macros/s/AKfycbyXzDCdwf6fh6tUdkQkugFT0ce_3dpEPdNSa3E1n8BShZcdH3r38zQpHL-cINp0Go78/exec';

type RawRow = Record<string, unknown>;

/**
 * Extracts a Google Drive FILE_ID from /d/FILE_ID/ or ?id=FILE_ID URLs
 */
export function extractDriveFileId(rawUrl: string): string | null {
  const s = String(rawUrl || '').trim();
  if (!s) return null;
  const matchD = s.match(/\/d\/([a-zA-Z0-9_-]{10,})/);
  if (matchD) return matchD[1];
  const matchId = s.match(/[?&]id=([a-zA-Z0-9_-]{10,})/);
  if (matchId) return matchId[1];
  return null;
}

/**
 * Converts a raw image URL (especially Google Drive sharing links) into ordered candidate URLs
 */
export function getDriveImageCandidates(rawUrl: string): string[] {
  const s = String(rawUrl || '').trim();
  if (!s) return [];
  const fileId = extractDriveFileId(s);
  if (fileId) {
    return [
      `https://lh3.googleusercontent.com/d/${fileId}`,
      `https://drive.google.com/thumbnail?id=${fileId}&sz=w1000`,
    ];
  }
  return [s];
}

function findSheet(data: Record<string, unknown>, targetNames: string[]): RawRow[] {
  const entries = Object.entries(data);
  const targets = targetNames.map((t) => normalizeTextKey(t));

  for (const target of targets) {
    const exact = entries.find(([k]) => normalizeTextKey(k) === target);
    if (exact && Array.isArray(exact[1])) return exact[1] as RawRow[];
  }
  for (const target of targets) {
    const partial = entries.find(([k]) => normalizeTextKey(k).includes(target));
    if (partial && Array.isArray(partial[1])) return partial[1] as RawRow[];
  }
  return [];
}

function getCol(row: RawRow, candidates: string[]): string {
  const entries = Object.entries(row);
  const normalizedCandidates = candidates.map((c) => normalizeTextKey(c));

  for (const cand of normalizedCandidates) {
    const exact = entries.find(([k]) => normalizeTextKey(k) === cand);
    if (exact && exact[1] !== undefined && exact[1] !== null) {
      const val = String(exact[1]).trim();
      if (val) return val;
    }
  }
  for (const cand of normalizedCandidates) {
    const partial = entries.find(([k]) => normalizeTextKey(k).includes(cand));
    if (partial && partial[1] !== undefined && partial[1] !== null) {
      const val = String(partial[1]).trim();
      if (val) return val;
    }
  }
  return '';
}

function parseRiasecCode(raw: string): RiasecCode | null {
  const s = String(raw || '').trim().toUpperCase();
  if (!s) return null;
  if (RIASEC_ORDER.includes(s as RiasecCode)) return s as RiasecCode;
  const match = s.match(/^(?:NHOM\s+|NHÓM\s+)?([RIASEC])(?:\b|[\s\-:–—])/);
  if (match && RIASEC_ORDER.includes(match[1] as RiasecCode)) return match[1] as RiasecCode;
  const single = s.match(/\b([RIASEC])\b/);
  if (single && RIASEC_ORDER.includes(single[1] as RiasecCode)) return single[1] as RiasecCode;
  return null;
}

function parseSchools(rows: RawRow[]): HighSchool[] {
  return rows
    .map((row) => {
      const maTruong = getCol(row, ['MaTruongTHPT', 'MaTruong']);
      const tenTruong = getCol(row, ['TenTruong', 'TenTruongTHPT']);
      if (!maTruong && !tenTruong) return null;
      const anhRaw = getCol(row, ['AnhTruong', 'HinhAnh']);
      const logoRaw = getCol(row, ['LogoTruong', 'Logo']);
      return {
        maTruong,
        tenTruong,
        tinhThanh: getCol(row, ['TinhThanh']) || 'Đà Nẵng',
        loaiHinh: getCol(row, ['LoaiHinh']) || 'Công lập',
        website: getCol(row, ['Website']),
        googleMaps: getCol(row, ['GoogleMaps', 'BanDo']),
        diaChi: getCol(row, ['DiaChi']).replace(/\s+/g, ' ').trim(),
        anhTruongRaw: anhRaw,
        logoTruongRaw: logoRaw,
        anhTruongUrls: getDriveImageCandidates(anhRaw),
        logoTruongUrls: getDriveImageCandidates(logoRaw),
      };
    })
    .filter((x): x is HighSchool => x !== null);
}

function parseThptCombos(rows: RawRow[]): ThptCombo[] {
  return rows
    .map((row) => {
      const maTruong = getCol(row, ['MaTruongTHPT', 'MaTruong']);
      const monLuaChon = [
        getCol(row, ['MonLuaChon1']),
        getCol(row, ['MonLuaChon2']),
        getCol(row, ['MonLuaChon3']),
        getCol(row, ['MonLuaChon4']),
      ].filter(Boolean);

      const chuyenDe = [
        getCol(row, ['ChuyenDe1']),
        getCol(row, ['ChuyenDe2']),
        getCol(row, ['ChuyenDe3']),
      ].filter(Boolean);

      if (!maTruong || monLuaChon.length === 0) return null;

      return {
        maToHop: getCol(row, ['MaToHopTHPT', 'MaToHop']) || `${maTruong}_TH`,
        maTruong,
        tenTruong: getCol(row, ['TenTruongTHPT', 'TenTruong']),
        namHoc: getCol(row, ['NamHoc']) || '2026/2027',
        monLuaChon,
        chuyenDe,
      };
    })
    .filter((x): x is ThptCombo => x !== null);
}

function parseSubjects(rows: RawRow[]): SubjectItem[] {
  return rows
    .map((row) => {
      const tenMon = getCol(row, ['TenMon']);
      if (!tenMon) return null;
      return {
        maMon: getCol(row, ['MaMon']),
        tenMon,
        nhomMon: getCol(row, ['NhomMon']),
      };
    })
    .filter((x): x is SubjectItem => x !== null);
}

function parseHollandQuestions(rows: RawRow[]): HollandQuestion[] {
  const validRows = rows.filter((r) => {
    const vals = Object.values(r).map((v) => String(v ?? '').trim()).filter(Boolean);
    return vals.length >= 2;
  });

  return validRows.map((row, idx) => {
    const maCauHoi = getCol(row, ['MaCauHoi', 'Ma']) || `H${String(idx + 1).padStart(3, '0')}`;
    const sttRaw = Number(getCol(row, ['STT']));
    const stt = Number.isFinite(sttRaw) && sttRaw > 0 ? sttRaw : idx + 1;

    // Flexible group matching
    let nhom = parseRiasecCode(getCol(row, ['MaRIASEC', 'RIASEC', 'Nhom']));
    if (!nhom) {
      nhom = parseRiasecCode(maCauHoi);
    }
    if (!nhom) {
      const groupIdx = Math.min(5, Math.floor(idx / 18));
      nhom = RIASEC_ORDER[groupIdx];
    }

    // Flexible question text column: prefer NoiDungCauHoi, otherwise longest text column
    let noiDung = getCol(row, ['NoiDungCauHoi', 'NoiDung', 'CauHoi']);
    if (!noiDung) {
      const candidateTexts = Object.entries(row)
        .filter(([k]) => !normalizeTextKey(k).includes('nguon'))
        .map(([, v]) => String(v ?? '').trim())
        .filter((v) => v.length > 3 && !/^\d+$/.test(v));
      candidateTexts.sort((a, b) => b.length - a.length);
      noiDung = candidateTexts[0] || '';
    }

    const diemRaw = Number(getCol(row, ['DiemNeuChon', 'Diem']));
    return {
      maCauHoi,
      stt,
      nhom,
      tenNhom: getCol(row, ['TenNhomHolland', 'TenNhom']) || RIASEC_META[nhom].shortName,
      phanLoai: getCol(row, ['PhanLoai']),
      noiDung,
      diem: Number.isFinite(diemRaw) && diemRaw > 0 ? diemRaw : 1,
    };
  }).filter((q) => Boolean(q.noiDung));
}

function splitCareersText(text: string): string[] {
  return text
    .split(/[,;\n•|–—]+/)
    .map((item) => item.replace(/^[-*•\d.)\s]+/, '').trim())
    .filter((item) => item.length >= 2 && item.length <= 70);
}

function parseCareerMap(rows: RawRow[]): Record<RiasecCode, HollandCareerGroup> {
  const result: Record<RiasecCode, HollandCareerGroup> = {
    R: { code: 'R', careers: [...RIASEC_META.R.fallbackCareers], fromSheet: false },
    I: { code: 'I', careers: [...RIASEC_META.I.fallbackCareers], fromSheet: false },
    A: { code: 'A', careers: [...RIASEC_META.A.fallbackCareers], fromSheet: false },
    S: { code: 'S', careers: [...RIASEC_META.S.fallbackCareers], fromSheet: false },
    E: { code: 'E', careers: [...RIASEC_META.E.fallbackCareers], fromSheet: false },
    C: { code: 'C', careers: [...RIASEC_META.C.fallbackCareers], fromSheet: false },
  };

  for (const row of rows) {
    const entries = Object.entries(row).map(([k, v]) => ({ key: k, val: String(v ?? '').trim() }));
    if (entries.length === 0) continue;

    // Try to find which cell matches R/I/A/S/E/C (or "Nhóm R", "R - Kỹ thuật")
    let matchedCode: RiasecCode | null = null;
    let codeKey = '';

    for (const entry of entries) {
      const parsed = parseRiasecCode(entry.val);
      if (parsed) {
        matchedCode = parsed;
        codeKey = entry.key;
        break;
      }
    }
    if (!matchedCode) continue;

    // Collect career text from all other columns on this row
    const otherText = entries
      .filter((e) => e.key !== codeKey && e.val.length > 3)
      .map((e) => e.val)
      .join(', ');

    const parsedCareers = splitCareersText(otherText);
    if (parsedCareers.length > 0) {
      result[matchedCode] = {
        code: matchedCode,
        careers: [...new Set(parsedCareers)],
        fromSheet: true,
      };
    }
  }

  return result;
}

function parseProvinces(rows: RawRow[]): Province[] {
  const seen = new Set<string>();
  const out: Province[] = [];
  for (const row of rows) {
    const tenTinh = getCol(row, ['TenTinh', 'TinhThanh']);
    const maTinh = getCol(row, ['MaTinh']) || tenTinh;
    if (!tenTinh || seen.has(normalizeTextKey(tenTinh))) continue;
    seen.add(normalizeTextKey(tenTinh));
    out.push({
      maTinh,
      tenTinh,
      khuVuc: getCol(row, ['KhuVuc']),
    });
  }
  return out;
}

function parseUniversities(rows: RawRow[]): University[] {
  const out: University[] = [];
  for (const row of rows) {
    const maTruong = getCol(row, ['MaTruongTuyenSinh', 'MaTruong']);
    const tenTruong = getCol(row, ['TenTruong']);
    if (!maTruong && !tenTruong) continue;
    out.push({
      maTruong: maTruong || tenTruong,
      tenTruong,
      maTinh: getCol(row, ['MaTinh']),
      tinhThanh: getCol(row, ['TinhThanh']),
      loaiHinh: getCol(row, ['LoaiHinh']),
      website: getCol(row, ['Website']),
    });
  }
  return out;
}

function parseMajorsByUniversity(rows: RawRow[], universities: University[]): Record<string, MajorOption[]> {
  const uniByCode = new Map<string, University>();
  const uniByName = new Map<string, University>();
  for (const u of universities) {
    uniByCode.set(normalizeTextKey(u.maTruong), u);
    uniByName.set(normalizeTextKey(u.tenTruong), u);
  }

  const majorMap = new Map<string, MajorOption>();

  for (const row of rows) {
    const rawCode = getCol(row, ['MaTruongTuyenSinh', 'MaTruong']);
    const rawName = getCol(row, ['TenTruong']);
    const matchedUni = uniByCode.get(normalizeTextKey(rawCode)) || uniByName.get(normalizeTextKey(rawName));

    const maTruong = matchedUni?.maTruong || rawCode;
    const tenTruong = matchedUni?.tenTruong || rawName;
    const tinhThanh = matchedUni?.tinhThanh || '';
    const maNganh = getCol(row, ['MaNganh']);
    const tenNganh = getCol(row, ['TenNganh']);

    if (!maTruong || (!maNganh && !tenNganh)) continue;

    const majorKey = `${maTruong}__${maNganh || normalizeTextKey(tenNganh)}__${normalizeTextKey(tenNganh)}`;

    let major = majorMap.get(majorKey);
    if (!major) {
      major = {
        key: majorKey,
        maTruong,
        tenTruong,
        tinhThanh,
        maNganh: maNganh || '—',
        tenNganh: tenNganh || maNganh,
        combos: [],
      };
      majorMap.set(majorKey, major);
    }

    const maToHop = getCol(row, ['MaToHop']);
    const subjects = [
      getCol(row, ['Mon1']),
      getCol(row, ['Mon2']),
      getCol(row, ['Mon3']),
      getCol(row, ['Mon4NeuCo', 'Mon4']),
    ].filter((s) => s && normalizeTextKey(s) !== 'khong');

    if (maToHop || subjects.length > 0) {
      const comboItem: AdmissionComboItem = {
        maToHop: maToHop || 'Khác',
        subjects,
        phuongThuc: getCol(row, ['PhuongThucXetTuyen']),
        dieukien: getCol(row, ['DieuKienGhiChu', 'GhiChu']),
      };
      const dupKey = `${comboItem.maToHop}__${comboItem.subjects.join('|')}__${comboItem.phuongThuc}`;
      if (!major.combos.some((c) => `${c.maToHop}__${c.subjects.join('|')}__${c.phuongThuc}` === dupKey)) {
        major.combos.push(comboItem);
      }
    }
  }

  const grouped: Record<string, MajorOption[]> = {};
  for (const major of majorMap.values()) {
    if (!grouped[major.maTruong]) grouped[major.maTruong] = [];
    grouped[major.maTruong].push(major);
  }

  for (const list of Object.values(grouped)) {
    list.sort((a, b) => a.tenNganh.localeCompare(b.tenNganh, 'vi'));
  }

  return grouped;
}

export async function fetchEduData(): Promise<EduData> {
  const res = await fetch(SHEETS_API_URL, { method: 'GET' });
  if (!res.ok) {
    throw new Error(`Không thể kết nối cơ sở dữ liệu (HTTP ${res.status}).`);
  }
  const json = await res.json();
  if (!json || json.ok === false || !json.data) {
    throw new Error('Phản hồi từ Google Sheets API không hợp lệ.');
  }

  const rawData = json.data as Record<string, unknown>;
  const schools = parseSchools(findSheet(rawData, ['DM_TRUONG_THPT']));
  const thptCombos = parseThptCombos(findSheet(rawData, ['TO_HOP_THPT']));
  const subjects = parseSubjects(findSheet(rawData, ['DM_MON_HOC']));
  const hollandQuestions = parseHollandQuestions(findSheet(rawData, ['BO_108_CAU_HOI']));
  const careerMap = parseCareerMap(findSheet(rawData, ['TRA_CUU_NGANH_NGHE']));
  const provinces = parseProvinces(findSheet(rawData, ['DM_TINH_THANH']));
  const universities = parseUniversities(findSheet(rawData, ['DM_TRUONG_DH']));
  const majorsByUniversity = parseMajorsByUniversity(
    findSheet(rawData, ['TO_HOP_XET_TUYEN']),
    universities
  );

  // Ensure provinces list covers all provinces appearing in universities
  const seenProv = new Set(provinces.map((p) => normalizeTextKey(p.tenTinh)));
  for (const u of universities) {
    if (u.tinhThanh && !seenProv.has(normalizeTextKey(u.tinhThanh))) {
      seenProv.add(normalizeTextKey(u.tinhThanh));
      provinces.push({ maTinh: u.maTinh || u.tinhThanh, tenTinh: u.tinhThanh });
    }
  }

  return {
    schools,
    thptCombos,
    subjects,
    hollandQuestions,
    careerMap,
    provinces,
    universities,
    majorsByUniversity,
    loadedAt: new Date().toISOString(),
  };
}

/**
 * Automatically saves consultation result to Google Sheets API using mode: 'no-cors'
 */
export async function saveResultToSheets(payload: SavePayload): Promise<boolean> {
  try {
    await fetch(SHEETS_API_URL, {
      method: 'POST',
      mode: 'no-cors',
      headers: {
        'Content-Type': 'text/plain;charset=utf-8',
      },
      body: JSON.stringify(payload),
    });
    return true;
  } catch {
    return false;
  }
}
