import React, { useState } from 'react';
import {
  BookOpen,
  ClipboardCheck,
  Calculator,
  ArrowRight,
  CheckCircle2,
  XCircle,
  Clock,
  Award,
  Trash2,
  FileText,
  Shuffle,
  Target,
  Compass,
} from 'lucide-react';
import { ExamCategory, SessionConfig, SessionMode } from '../types';
import { EXAM_QUESTIONS, STUDY_QUESTIONS } from '../data/questions';

export interface SessionHistoryItem {
  id: string;
  dateIso: string;
  mode: SessionMode;
  category: string;
  score: number;
  correctCount: number;
  totalCount: number;
  passed: boolean;
}

interface HomeViewProps {
  onStartSession: (config: SessionConfig) => void;
  onOpenGlossary: () => void;
  onOpenCalculator: () => void;
  history: SessionHistoryItem[];
  onClearHistory: () => void;
}

const CATEGORY_OPTIONS: (ExamCategory | 'Semua Materi')[] = [
  'Semua Materi',
  'PPh Badan & SPT',
  'Pajak Internasional',
  'PPh Potong/Pungut',
  'Akuntansi Perpajakan',
  'Administrasi & Istilah Tertukar',
  'Singkatan & Istilah UKP C',
];

const EXAM_DURATIONS = [
  { label: '20 Menit (15–20 Soal)', minutes: 20 },
  { label: '45 Menit (30 Soal)', minutes: 45 },
  { label: '75 Menit (50 Soal)', minutes: 75 },
  { label: '90 Menit (80 Soal Singkatan)', minutes: 90 },
  { label: '150 Menit (Ujian Penuh Semua Soal)', minutes: 150 },
];

type CountOption = 15 | 30 | 50 | 'all';

const COUNT_OPTIONS: { label: string; value: CountOption }[] = [
  { label: '15 Soal', value: 15 },
  { label: '30 Soal', value: 30 },
  { label: '50 Soal', value: 50 },
  { label: 'Semua Tersedia', value: 'all' },
];

export const HomeView: React.FC<HomeViewProps> = ({
  onStartSession,
  onOpenGlossary,
  onOpenCalculator,
  history,
  onClearHistory,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<ExamCategory | 'Semua Materi'>(
    'Semua Materi'
  );
  const [selectedCount, setSelectedCount] = useState<CountOption>(30);
  const [shuffleQuestions, setShuffleQuestions] = useState<boolean>(true);
  const [examDuration, setExamDuration] = useState<number>(45);

  const availableStudyCount =
    selectedCategory === 'Semua Materi'
      ? STUDY_QUESTIONS.length
      : STUDY_QUESTIONS.filter((q) => q.category === selectedCategory).length;

  const availableExamCount =
    selectedCategory === 'Semua Materi'
      ? EXAM_QUESTIONS.length
      : EXAM_QUESTIONS.filter((q) => q.category === selectedCategory).length;

  const effectiveStudyCount =
    selectedCount === 'all'
      ? availableStudyCount
      : Math.min(selectedCount, availableStudyCount);

  const effectiveExamCount =
    selectedCount === 'all'
      ? availableExamCount
      : Math.min(selectedCount, availableExamCount);

  const singkatanStudyCount = STUDY_QUESTIONS.filter(
    (q) => q.category === 'Singkatan & Istilah UKP C'
  ).length;

  const singkatanExamCount = EXAM_QUESTIONS.filter(
    (q) => q.category === 'Singkatan & Istilah UKP C'
  ).length;

  const categoryCounts = CATEGORY_OPTIONS.slice(1).map((cat) => ({
    name: cat as ExamCategory,
    studyCount: STUDY_QUESTIONS.filter((q) => q.category === cat).length,
    examCount: EXAM_QUESTIONS.filter((q) => q.category === cat).length,
  }));

  const handleLaunch = (mode: SessionMode) => {
    onStartSession({
      mode,
      category: selectedCategory,
      questionCount: mode === 'exam' ? effectiveExamCount : effectiveStudyCount,
      durationMinutes: examDuration,
      shuffle: shuffleQuestions,
    });
  };

  const handleLaunchSingkatan = (mode: SessionMode) => {
    onStartSession({
      mode,
      category: 'Singkatan & Istilah UKP C',
      questionCount: mode === 'exam' ? singkatanExamCount : singkatanStudyCount,
      durationMinutes: 90,
      shuffle: shuffleQuestions,
    });
  };

  // Real metrics derived strictly from local session history
  const totalSessions = history.length;
  const passedSessions = history.filter((h) => h.passed).length;
  const bestScore =
    totalSessions > 0 ? Math.max(...history.map((h) => h.score)) : null;
  const averageScore =
    totalSessions > 0
      ? Math.round(history.reduce((sum, h) => sum + h.score, 0) / totalSessions)
      : null;

  return (
    <div className="max-w-[1160px] mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-12">
      {/* Hero Section */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="text-xs font-medium text-slate-500">
              Persiapan Ujian Sertifikasi Konsultan Pajak · Tingkat C ·{' '}
              {STUDY_QUESTIONS.length + EXAM_QUESTIONS.length} Soal Unik
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 leading-[1.15] text-balance">
              Simulasi CBT, Analisa Kasus &amp; Ujian Singkatan UKP Tingkat C
            </h1>
            <p className="text-base text-slate-600 leading-relaxed max-w-2xl">
              Dirancang agar pemula pun memahami logika perpajakan dari nol hingga siap lulus skor minimal 80. Tersedia {STUDY_QUESTIONS.length} soal Mode Belajar dengan petunjuk konsep dasar dan {EXAM_QUESTIONS.length} soal Mode Ujian CBT yang sepenuhnya terpisah.
            </p>
          </div>

          {/* Topic & Session Size Selector */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-sm font-semibold text-slate-900">
                Pilih Cakupan Materi &amp; Jumlah Soal
              </span>
              <span className="text-xs font-mono font-medium text-blue-800 tabular-nums">
                Tersedia: {availableStudyCount} Belajar · {availableExamCount} Ujian
              </span>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {CATEGORY_OPTIONS.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap ${
                    selectedCategory === cat
                      ? 'bg-slate-900 text-white'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Session Question Count & Shuffle */}
            <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-xs text-slate-600 mr-1">Jumlah Soal:</span>
                {COUNT_OPTIONS.map((opt) => (
                  <button
                    key={String(opt.value)}
                    type="button"
                    onClick={() => {
                      setSelectedCount(opt.value);
                      if (opt.value === 15) setExamDuration(20);
                      else if (opt.value === 30) setExamDuration(45);
                      else if (opt.value === 50) setExamDuration(75);
                      else if (opt.value === 'all') {
                        setExamDuration(
                          selectedCategory === 'Singkatan & Istilah UKP C' ? 90 : 150
                        );
                      }
                    }}
                    className={`px-2.5 py-1 text-xs font-mono font-medium rounded-md transition-colors whitespace-nowrap ${
                      selectedCount === opt.value
                        ? 'bg-blue-700 text-white'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => setShuffleQuestions((v) => !v)}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-md border transition-colors whitespace-nowrap ${
                  shuffleQuestions
                    ? 'bg-blue-50 text-blue-800 border-blue-200'
                    : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                }`}
              >
                <Shuffle className="w-3.5 h-3.5" />
                <span>{shuffleQuestions ? 'Urutan Diacak' : 'Urutan Standar'}</span>
              </button>
            </div>

            <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-xs text-slate-600">
                <Clock className="w-4 h-4 text-slate-400" />
                <span>Durasi Mode Ujian:</span>
                <select
                  aria-label="Pilih Durasi Ujian"
                  value={examDuration}
                  onChange={(e) => setExamDuration(Number(e.target.value))}
                  className="bg-slate-50 border border-slate-200 rounded-md px-2.5 py-1 text-xs font-medium text-slate-800 focus:outline-none focus:border-blue-600"
                >
                  {EXAM_DURATIONS.map((d) => (
                    <option key={d.minutes} value={d.minutes}>
                      {d.label}
                    </option>
                  ))}
                </select>
              </div>
              <button
                type="button"
                onClick={onOpenCalculator}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-blue-700 hover:text-blue-900 transition-colors whitespace-nowrap"
              >
                <Calculator className="w-3.5 h-3.5" />
                <span>Buka Kalkulator Virtual</span>
              </button>
            </div>
          </div>
        </div>

        {/* Mode Launch Cards */}
        <div className="lg:col-span-5 grid grid-cols-1 gap-4">
          {/* Mode Belajar */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between gap-3.5">
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-blue-700">
                  {STUDY_QUESTIONS.length} Soal Latihan Terbimbing
                </span>
                <BookOpen className="w-4 h-4 text-blue-700" />
              </div>
              <h2 className="text-lg font-bold text-slate-900">Mode Belajar (Dari Nol)</h2>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Dilengkapi tombol petunjuk konsep istilah pemula, koreksi benar/salah seketika, dan pembahasan langkah demi langkah. Paket soal berbeda dari ujian.
              </p>
            </div>
            <button
              type="button"
              onClick={() => handleLaunch('study')}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-slate-900 bg-slate-100 hover:bg-slate-200 border border-slate-200 rounded-lg transition-colors whitespace-nowrap"
            >
              <span>Mulai Mode Belajar ({effectiveStudyCount} Soal)</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Mode Ujian UKP */}
          <div className="bg-slate-900 text-white border border-slate-900 rounded-xl p-5 flex flex-col justify-between gap-3.5">
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-blue-300">
                  {EXAM_QUESTIONS.length} Soal Simulasi CBT Mandiri
                </span>
                <ClipboardCheck className="w-4 h-4 text-blue-300" />
              </div>
              <h2 className="text-lg font-bold text-white">Mode Ujian UKP</h2>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Simulasi UKP dengan pewaktu mundur, penanda ragu-ragu, kalkulator virtual, dan pembahasan penuh setelah selesai.
              </p>
            </div>
            <button
              type="button"
              onClick={() => handleLaunch('exam')}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors whitespace-nowrap"
            >
              <span>Mulai Ujian CBT ({effectiveExamCount} Soal)</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Dedicated Ujian Singkatan & Istilah Quick Card */}
          <div className="bg-white border border-slate-200 rounded-xl p-4 flex flex-wrap sm:flex-nowrap items-center justify-between gap-3">
            <div className="space-y-0.5 min-w-0">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-700">
                <FileText className="w-3.5 h-3.5 text-blue-700 shrink-0" />
                <span>Paket Lengkap Singkatan &amp; Istilah PDF</span>
              </div>
              <p className="text-xs text-slate-500">
                Semua istilah &amp; singkatan Bab 1–8 ({singkatanStudyCount} Belajar · {singkatanExamCount} Ujian).
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => handleLaunchSingkatan('study')}
                className="px-3 py-2 text-xs font-semibold text-slate-800 bg-slate-100 hover:bg-slate-200 border border-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                Belajar ({singkatanStudyCount})
              </button>
              <button
                type="button"
                onClick={() => handleLaunchSingkatan('exam')}
                className="px-3 py-2 text-xs font-semibold text-blue-800 bg-blue-50 hover:bg-blue-100 border border-blue-200 rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                Ujian ({singkatanExamCount})
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Key Benchmarks Row */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4 border-y border-slate-200 py-6">
        <div className="space-y-1">
          <div className="text-xs text-slate-500">Ambang Batas Kelulusan</div>
          <div className="text-2xl font-mono font-bold text-slate-900 tabular-nums">
            80 / 100
          </div>
        </div>
        <div className="space-y-1">
          <div className="text-xs text-slate-500">Total Bank Soal Unik</div>
          <div className="text-2xl font-mono font-bold text-slate-900 tabular-nums">
            {STUDY_QUESTIONS.length + EXAM_QUESTIONS.length} Soal
          </div>
        </div>
        <div className="space-y-1">
          <div className="text-xs text-slate-500">Paket Terpisah</div>
          <div className="text-2xl font-mono font-bold text-slate-900 tabular-nums">
            {STUDY_QUESTIONS.length} Belajar · {EXAM_QUESTIONS.length} Ujian
          </div>
        </div>
        <div className="space-y-1">
          <div className="text-xs text-slate-500">Perangkat Bantu CBT</div>
          <div className="text-2xl font-bold text-slate-900">Kalkulator Virtual</div>
        </div>
      </section>

      {/* Curriculum Breakdown & Target Readiness / History */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-xl font-bold text-slate-900">
              Peta Materi Uji &amp; Bank Soal Terpisah
            </h2>
            <button
              type="button"
              onClick={onOpenGlossary}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 hover:underline whitespace-nowrap"
            >
              <Compass className="w-3.5 h-3.5" />
              <span>Panduan Konsep Dari Nol &amp; Kamus</span>
            </button>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-200">
            {categoryCounts.map((item, idx) => (
              <div
                key={item.name}
                className="px-5 py-3.5 flex flex-wrap items-center justify-between gap-3 hover:bg-slate-50 transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="text-xs font-mono font-semibold text-slate-400 tabular-nums">
                    0{idx + 1}
                  </span>
                  <span className="text-sm font-semibold text-slate-800">{item.name}</span>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <span className="text-xs font-mono text-slate-500 tabular-nums">
                    {item.studyCount} Belajar · {item.examCount} Ujian
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      onStartSession({
                        mode: 'study',
                        category: item.name,
                        questionCount: item.studyCount,
                        durationMinutes: examDuration,
                        shuffle: shuffleQuestions,
                      })
                    }
                    className="text-xs font-semibold text-slate-700 hover:text-blue-700 whitespace-nowrap"
                  >
                    Belajar
                  </button>
                  <span className="text-slate-300" aria-hidden="true">
                    /
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      onStartSession({
                        mode: 'exam',
                        category: item.name,
                        questionCount: item.examCount,
                        durationMinutes: item.examCount >= 50 ? 90 : 25,
                        shuffle: shuffleQuestions,
                      })
                    }
                    className="text-xs font-semibold text-blue-700 hover:text-blue-900 whitespace-nowrap"
                  >
                    Ujian
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Target Tracker & Local Session History */}
        <div className="lg:col-span-5 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-slate-900">Target Lulus &amp; Riwayat</h2>
            {history.length > 0 && (
              <button
                type="button"
                onClick={onClearHistory}
                className="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-red-600 transition-colors"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Hapus</span>
              </button>
            )}
          </div>

          {/* Real Progress Summary Box */}
          <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-bold text-slate-900">
                <Target className="w-4 h-4 text-blue-700" />
                <span>Target Kelulusan UKP: Minimal 80</span>
              </div>
              {averageScore !== null && (
                <span
                  className={`text-xs font-mono font-bold tabular-nums ${
                    averageScore >= 80 ? 'text-emerald-700' : 'text-amber-700'
                  }`}
                >
                  Rata-rata: {averageScore}/100
                </span>
              )}
            </div>

            {totalSessions === 0 ? (
              <div className="space-y-2.5 text-xs text-slate-600 leading-relaxed">
                <p>
                  Baru mulai dari nol? Pelajari 4 kerangka logika dasar perpajakan terlebih dahulu, lalu kerjakan Mode Belajar bertahap 15 atau 30 soal sebelum mencoba simulasi ujian CBT.
                </p>
                <button
                  type="button"
                  onClick={onOpenGlossary}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-blue-800 bg-blue-50 hover:bg-blue-100 border border-blue-200 rounded-lg transition-colors"
                >
                  <Compass className="w-3.5 h-3.5" />
                  <span>Baca Panduan Konsep Dari Nol</span>
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-3 gap-2 pt-1 text-center">
                <div className="bg-slate-50 border border-slate-200 rounded-lg p-2.5">
                  <div className="text-[11px] text-slate-500">Sesi Selesai</div>
                  <div className="text-base font-mono font-bold text-slate-900 tabular-nums">
                    {totalSessions}
                  </div>
                </div>
                <div className="bg-slate-50 border border-slate-200 rounded-lg p-2.5">
                  <div className="text-[11px] text-slate-500">Lulus (≥ 80)</div>
                  <div className="text-base font-mono font-bold text-emerald-700 tabular-nums">
                    {passedSessions}
                  </div>
                </div>
                <div className="bg-slate-50 border border-slate-200 rounded-lg p-2.5">
                  <div className="text-[11px] text-slate-500">Skor Terbaik</div>
                  <div className="text-base font-mono font-bold text-slate-900 tabular-nums">
                    {bestScore}
                  </div>
                </div>
              </div>
            )}
          </div>

          {history.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-xl p-6 text-center space-y-2">
              <Award className="w-8 h-8 text-slate-300 mx-auto" />
              <p className="text-sm font-medium text-slate-700">
                Belum ada riwayat sesi yang diselesaikan.
              </p>
              <p className="text-xs text-slate-500">
                Skor dan status kelulusan (minimal 80) dari sesi Belajar maupun Ujian CBT Anda akan tercatat di sini.
              </p>
            </div>
          ) : (
            <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-200">
              {history.slice(0, 6).map((item) => (
                <div
                  key={item.id}
                  className="px-4 py-3 flex items-center justify-between gap-3"
                >
                  <div className="min-w-0 space-y-0.5">
                    <div className="text-xs font-semibold text-slate-900 truncate">
                      {item.mode === 'exam' ? 'Mode Ujian UKP' : 'Mode Belajar'} · {item.category}
                    </div>
                    <div className="text-[11px] text-slate-500 tabular-nums">
                      {new Date(item.dateIso).toLocaleDateString('id-ID', {
                        day: 'numeric',
                        month: 'short',
                        hour: '2-digit',
                        minute: '2-digit',
                      })}{' '}
                      · {item.correctCount}/{item.totalCount} Benar
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="text-sm font-mono font-bold text-slate-900 tabular-nums">
                      {item.score}
                    </span>
                    {item.passed ? (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Lulus</span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-red-700">
                        <XCircle className="w-4 h-4" />
                        <span>Belum</span>
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

