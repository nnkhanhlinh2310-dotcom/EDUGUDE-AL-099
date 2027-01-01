import { useCallback, useEffect, useMemo, useState } from 'react';
import { AlertCircle, Loader2, RefreshCw } from 'lucide-react';
import type {
  EduData,
  HighSchool,
  ResolvedWish,
  StepId,
  WishSelection,
} from './types/edu';
import { fetchEduData } from './utils/sheets';
import { calculateRiasecScores } from './utils/matching';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { PageHome } from './components/PageHome';
import { PageSchools } from './components/PageSchools';
import { PageHolland, type HollandPhase } from './components/PageHolland';
import { PageWishes } from './components/PageWishes';
import { PageResult } from './components/PageResult';

function createEmptyWish(idx: number): WishSelection {
  return {
    id: `wish_${Date.now()}_${idx}_${Math.random().toString(36).slice(2, 6)}`,
    tinhThanh: 'Đà Nẵng',
    maTruongDH: '',
    majorKey: '',
  };
}

export default function App() {
  const [data, setData] = useState<EduData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [loadError, setLoadError] = useState<string>('');

  // Stepper & sequential lock state (resets on every page reload as requested)
  const [currentStep, setCurrentStep] = useState<StepId>('home');
  const [studentName, setStudentName] = useState<string>('');
  const [selectedSchool, setSelectedSchool] = useState<HighSchool | null>(null);
  const [hollandPhase, setHollandPhase] = useState<HollandPhase>('intro');
  const [checkedHollandIds, setCheckedHollandIds] = useState<Set<string>>(() => new Set());
  const [thcsStrengths, setThcsStrengths] = useState<string[]>([]);
  const [wishes, setWishes] = useState<WishSelection[]>(() => [createEmptyWish(1)]);

  const loadData = useCallback(async () => {
    setLoading(true);
    setLoadError('');
    try {
      const eduData = await fetchEduData();
      setData(eduData);
    } catch (err) {
      setLoadError(
        err instanceof Error
          ? err.message
          : 'Không thể tải dữ liệu từ Google Sheets API. Vui lòng thử lại.'
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadData();
  }, [loadData]);

  // Compute resolved wishes (NV1..NV3)
  const resolvedWishes = useMemo<ResolvedWish[]>(() => {
    if (!data) return [];
    const out: ResolvedWish[] = [];
    wishes.forEach((w, idx) => {
      if (!w.maTruongDH || !w.majorKey) return;
      const uni = data.universities.find((u) => u.maTruong === w.maTruongDH);
      const majorList = data.majorsByUniversity[w.maTruongDH] || [];
      const major = majorList.find((m) => m.key === w.majorKey);
      if (!uni || !major) return;
      out.push({
        order: out.length + 1,
        id: w.id || `nv_${idx + 1}`,
        tinhThanh: uni.tinhThanh || w.tinhThanh,
        maTruongDH: uni.maTruong,
        tenTruongDH: uni.tenTruong,
        maNganh: major.maNganh,
        tenNganh: major.tenNganh,
        combos: major.combos,
      });
    });
    return out;
  }, [data, wishes]);

  const hollandSummary = useMemo(() => {
    if (!data) return { ranked: [], top3: [], code: '', totalChecked: 0 };
    return calculateRiasecScores(data.hollandQuestions, checkedHollandIds);
  }, [data, checkedHollandIds]);

  const schoolCombos = useMemo(() => {
    if (!data || !selectedSchool) return [];
    return data.thptCombos.filter((c) => c.maTruong === selectedSchool.maTruong);
  }, [data, selectedSchool]);

  // Strict sequential lock
  const hasName = studentName.trim().length > 0;
  const hasSchool = Boolean(selectedSchool);
  const hasHolland = checkedHollandIds.size >= 1;
  const hasNv1 = Boolean(wishes[0]?.maTruongDH && wishes[0]?.majorKey && resolvedWishes.length > 0);

  const unlockedSteps: Record<StepId, boolean> = {
    home: true,
    school: hasName,
    holland: hasName && hasSchool,
    wishes: hasName && hasSchool && hasHolland,
    result: hasName && hasSchool && hasHolland && hasNv1,
  };

  const navigateTo = (step: StepId) => {
    if (!unlockedSteps[step]) return;
    setCurrentStep(step);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStart = (name: string) => {
    setStudentName(name);
    setCurrentStep('school');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectSchool = (school: HighSchool) => {
    setSelectedSchool(school);
  };

  const handleToggleHolland = (id: string) => {
    setCheckedHollandIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const handleToggleStrength = (subject: string) => {
    setThcsStrengths((prev) =>
      prev.includes(subject) ? prev.filter((s) => s !== subject) : [...prev, subject]
    );
  };

  const handleUpdateWish = (id: string, patch: Partial<WishSelection>) => {
    setWishes((prev) => prev.map((w) => (w.id === id ? { ...w, ...patch } : w)));
  };

  const handleAddWish = () => {
    setWishes((prev) => (prev.length >= 3 ? prev : [...prev, createEmptyWish(prev.length + 1)]));
  };

  const handleRemoveWish = (id: string) => {
    setWishes((prev) => (prev.length <= 1 ? prev : prev.filter((w) => w.id !== id)));
  };

  const handleMoveWish = (index: number, direction: 'up' | 'down') => {
    setWishes((prev) => {
      const target = direction === 'up' ? index - 1 : index + 1;
      if (target < 0 || target >= prev.length) return prev;
      const copy = [...prev];
      const temp = copy[index];
      copy[index] = copy[target];
      copy[target] = temp;
      return copy;
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-slate-900">
      <Header
        currentStep={currentStep}
        unlockedSteps={unlockedSteps}
        onNavigate={navigateTo}
      />

      <main className="flex-1">
        {loading && currentStep !== 'home' ? (
          <div className="max-w-xl mx-auto px-4 py-20 text-center">
            <Loader2 className="w-9 h-9 text-[#1D63ED] animate-spin mx-auto mb-3" />
            <h2 className="text-[17px] font-bold text-slate-900 mb-1">
              Đang đồng bộ dữ liệu hướng nghiệp Đà Nẵng...
            </h2>
            <p className="text-[13.5px] text-slate-500">
              Vui lòng chờ trong giây lát để tải danh sách 21 trường THPT, 108 câu Holland và dữ
              liệu xét tuyển đại học.
            </p>
          </div>
        ) : loadError && currentStep !== 'home' ? (
          <div className="max-w-xl mx-auto px-4 py-16">
            <div className="bg-white rounded-2xl border border-red-200 shadow-sm p-6 text-center">
              <AlertCircle className="w-10 h-10 text-red-500 mx-auto mb-2.5" />
              <h2 className="text-[17px] font-bold text-slate-900 mb-1.5">
                Không thể tải dữ liệu
              </h2>
              <p className="text-[13.5px] text-slate-600 mb-4">{loadError}</p>
              <button
                type="button"
                onClick={() => void loadData()}
                className="h-10 px-5 rounded-xl bg-[#1D63ED] hover:bg-[#1552cc] text-white font-semibold text-[13.5px] inline-flex items-center gap-2 cursor-pointer"
              >
                <RefreshCw className="w-4 h-4" />
                <span>Thử kết nối lại</span>
              </button>
            </div>
          </div>
        ) : (
          <>
            {currentStep === 'home' && (
              <PageHome studentName={studentName} onStart={handleStart} />
            )}

            {currentStep === 'school' && data && (
              <PageSchools
                studentName={studentName}
                schools={data.schools}
                selectedSchool={selectedSchool}
                onSelectSchool={handleSelectSchool}
                onContinue={() => navigateTo('holland')}
              />
            )}

            {currentStep === 'holland' && data && (
              <PageHolland
                studentName={studentName}
                questions={data.hollandQuestions}
                careerMap={data.careerMap}
                phase={hollandPhase}
                checkedIds={checkedHollandIds}
                strengths={thcsStrengths}
                onChangePhase={(p) => {
                  setHollandPhase(p);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                onToggleQuestion={handleToggleHolland}
                onToggleStrength={handleToggleStrength}
                onContinue={() => navigateTo('wishes')}
              />
            )}

            {currentStep === 'wishes' && data && (
              <PageWishes
                studentName={studentName}
                provinces={data.provinces}
                universities={data.universities}
                majorsByUniversity={data.majorsByUniversity}
                wishes={wishes}
                onUpdateWish={handleUpdateWish}
                onAddWish={handleAddWish}
                onRemoveWish={handleRemoveWish}
                onMoveWish={handleMoveWish}
                onContinue={() => navigateTo('result')}
              />
            )}

            {currentStep === 'result' && data && selectedSchool && resolvedWishes.length > 0 && (
              <PageResult
                studentName={studentName}
                selectedSchool={selectedSchool}
                schoolCombos={schoolCombos}
                hollandCode={hollandSummary.code}
                top3Riasec={hollandSummary.top3}
                thcsStrengths={thcsStrengths}
                resolvedWishes={resolvedWishes}
              />
            )}
          </>
        )}
      </main>

      <Footer
        schools={data?.schools || []}
        unlockedSteps={unlockedSteps}
        onNavigate={navigateTo}
      />
    </div>
  );
}
