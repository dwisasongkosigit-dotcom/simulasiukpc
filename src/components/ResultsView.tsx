import React, { useState, useMemo } from 'react';
import {
  CheckCircle2,
  XCircle,
  Award,
  AlertCircle,
  RotateCcw,
  Home,
  ChevronDown,
  ChevronUp,
  MinusCircle,
} from 'lucide-react';
import { OptionKey, Question, SessionMode } from '../types';

interface ResultsViewProps {
  mode: SessionMode;
  categoryLabel: string;
  questions: Question[];
  answers: Record<string, OptionKey>;
  elapsedSeconds: number;
  onRetry: () => void;
  onBackHome: () => void;
}

type ReviewFilter = 'all' | 'wrong' | 'correct' | 'unanswered';

export const ResultsView: React.FC<ResultsViewProps> = ({
  mode,
  categoryLabel,
  questions,
  answers,
  elapsedSeconds,
  onRetry,
  onBackHome,
}) => {
  const [filter, setFilter] = useState<ReviewFilter>('all');
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});

  const totalCount = questions.length;
  const correctCount = questions.filter((q) => answers[q.id] === q.correctKey).length;
  const unansweredCount = questions.filter((q) => !answers[q.id]).length;
  const wrongCount = totalCount - correctCount - unansweredCount;

  const score = totalCount > 0 ? Math.round((correctCount / totalCount) * 100) : 0;
  const passingGrade = 80;
  const isPassed = score >= passingGrade;

  const formatDuration = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const rem = secs % 60;
    return `${mins} menit ${rem} detik`;
  };

  // Category Breakdown
  const categoryBreakdown = useMemo(() => {
    const map = new Map<string, { total: number; correct: number }>();
    questions.forEach((q) => {
      const prev = map.get(q.category) || { total: 0, correct: 0 };
      map.set(q.category, {
        total: prev.total + 1,
        correct: prev.correct + (answers[q.id] === q.correctKey ? 1 : 0),
      });
    });
    return Array.from(map.entries()).map(([cat, stats]) => ({
      category: cat,
      total: stats.total,
      correct: stats.correct,
      pct: Math.round((stats.correct / stats.total) * 100),
    }));
  }, [questions, answers]);

  const filteredQuestions = useMemo(() => {
    return questions.filter((q) => {
      const userAns = answers[q.id];
      if (filter === 'correct') return userAns === q.correctKey;
      if (filter === 'wrong') return Boolean(userAns) && userAns !== q.correctKey;
      if (filter === 'unanswered') return !userAns;
      return true;
    });
  }, [questions, answers, filter]);

  const toggleScenario = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="max-w-[1160px] mx-auto px-4 sm:px-6 py-8 space-y-10">
      {/* Score & Passing Status Banner */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="text-xs font-medium text-slate-500">
              {mode === 'exam' ? 'Hasil Ujian Simulasi UKP Tingkat C' : 'Hasil Mode Belajar Terbimbing'} ·{' '}
              {categoryLabel} · Durasi {formatDuration(elapsedSeconds)}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {isPassed ? (
                <div className="inline-flex items-center gap-2 text-emerald-700">
                  <Award className="w-7 h-7" />
                  <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
                    LULUS STANDAR UKP
                  </h1>
                </div>
              ) : (
                <div className="inline-flex items-center gap-2 text-red-700">
                  <AlertCircle className="w-7 h-7" />
                  <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
                    BELUM MEMENUHI BATAS LULUS
                  </h1>
                </div>
              )}
            </div>

            <p className="text-sm text-slate-600 max-w-2xl leading-relaxed">
              {isPassed
                ? `Selamat! Skor akhir Anda (${score}) telah mencapai atau melampaui batas kelulusan minimal ${passingGrade}. Tinjau kembali pembahasan di bawah untuk memperkuat ketepatan analisis.`
                : `Skor akhir Anda (${score}) masih di bawah batas kelulusan minimal ${passingGrade}. Pelajari pembahasan soal yang salah di bawah ini, lalu ulangi simulasi.`}
            </p>
          </div>

          {/* Score Metric Block */}
          <div className="flex items-center gap-6 bg-slate-50 border border-slate-200 rounded-xl px-6 py-4 shrink-0">
            <div>
              <div className="text-xs text-slate-500">Skor Akhir</div>
              <div
                className={`text-4xl font-mono font-bold tabular-nums ${
                  isPassed ? 'text-emerald-700' : 'text-red-700'
                }`}
              >
                {score}
              </div>
            </div>
            <div className="h-10 w-px bg-slate-200" />
            <div>
              <div className="text-xs text-slate-500">Batas Lulus</div>
              <div className="text-2xl font-mono font-bold text-slate-900 tabular-nums">
                {passingGrade}
              </div>
            </div>
          </div>
        </div>

        {/* Summary Metrics & Actions */}
        <div className="pt-5 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-6 text-sm">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-700" />
              <span className="text-slate-600">Benar:</span>
              <span className="font-mono font-bold text-slate-900 tabular-nums">
                {correctCount}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <XCircle className="w-4 h-4 text-red-700" />
              <span className="text-slate-600">Salah:</span>
              <span className="font-mono font-bold text-slate-900 tabular-nums">
                {wrongCount}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <MinusCircle className="w-4 h-4 text-slate-400" />
              <span className="text-slate-600">Kosong:</span>
              <span className="font-mono font-bold text-slate-900 tabular-nums">
                {unansweredCount}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap"
            >
              <Home className="w-4 h-4" />
              <span>Beranda</span>
            </button>
            <button
              type="button"
              onClick={onRetry}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors whitespace-nowrap"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Ulangi Sesi</span>
            </button>
          </div>
        </div>
      </section>

      {/* Breakdown per Mata Ujian */}
      <section className="space-y-3">
        <h2 className="text-lg font-bold text-slate-900">Rincian Skor per Bidang Materi</h2>
        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                  <th className="py-3 px-4">Bidang Materi UKP C</th>
                  <th className="py-3 px-4 text-right">Benar / Total</th>
                  <th className="py-3 px-4 text-right">Skor Bidang</th>
                  <th className="py-3 px-4 text-right">Target (≥ 80)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {categoryBreakdown.map((row) => (
                  <tr key={row.category}>
                    <td className="py-3 px-4 font-semibold text-slate-900">{row.category}</td>
                    <td className="py-3 px-4 text-right font-mono text-slate-700 tabular-nums">
                      {row.correct} / {row.total}
                    </td>
                    <td className="py-3 px-4 text-right font-mono font-bold text-slate-900 tabular-nums">
                      {row.pct}
                    </td>
                    <td className="py-3 px-4 text-right">
                      {row.pct >= 80 ? (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>Memenuhi</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-red-700">
                          <XCircle className="w-3.5 h-3.5" />
                          <span>Perlu Pendalaman</span>
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Full Exam Review & Pembahasan */}
      <section className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-slate-900">
              Pembahasan Lengkap Soal &amp; Kunci Jawaban
            </h2>
            <p className="text-sm text-slate-600">
              Tinjau perbandingan jawaban Anda dengan pembahasan kasus berdasarkan Kamus UKP C.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {(
              [
                { key: 'all', label: `Semua (${totalCount})` },
                { key: 'wrong', label: `Salah (${wrongCount})` },
                { key: 'correct', label: `Benar (${correctCount})` },
                { key: 'unanswered', label: `Kosong (${unansweredCount})` },
              ] as { key: ReviewFilter; label: string }[]
            ).map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setFilter(tab.key)}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap ${
                  filter === tab.key
                    ? 'bg-slate-900 text-white'
                    : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {filteredQuestions.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-xl p-8 text-center text-sm text-slate-600">
            Tidak ada soal dalam kategori filter ini.
          </div>
        ) : (
          <div className="space-y-5">
            {filteredQuestions.map((q) => {
              const userAns = answers[q.id];
              const isCorrect = userAns === q.correctKey;
              const isUnanswered = !userAns;
              const showFullScenario = expandedIds[q.id] ?? true;

              return (
                <article
                  key={q.id}
                  className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-100">
                    <div className="text-xs font-medium text-slate-500">
                      <span className="font-mono font-bold text-slate-900 tabular-nums">
                        Soal #{q.number}
                      </span>{' '}
                      · {q.category} · {q.subtopic}
                    </div>

                    {isUnanswered ? (
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600">
                        <MinusCircle className="w-4 h-4" />
                        <span>Tidak Dijawab</span>
                      </span>
                    ) : isCorrect ? (
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700">
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Jawaban Benar ({userAns})</span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold text-red-700">
                        <XCircle className="w-4 h-4" />
                        <span>
                          Jawaban Salah (Anda: {userAns} · Benar: {q.correctKey})
                        </span>
                      </span>
                    )}
                  </div>

                  <div className="flex items-start justify-between gap-4">
                    <h3 className="text-base sm:text-lg font-bold text-slate-900">
                      {q.caseTitle}
                    </h3>
                    <button
                      type="button"
                      onClick={() => toggleScenario(q.id)}
                      className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-slate-800 shrink-0"
                    >
                      <span>{showFullScenario ? 'Ringkas' : 'Lihat Kasus'}</span>
                      {showFullScenario ? (
                        <ChevronUp className="w-3.5 h-3.5" />
                      ) : (
                        <ChevronDown className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>

                  {showFullScenario && (
                    <div className="space-y-3">
                      <p className="text-sm text-slate-700 leading-relaxed bg-slate-50 border border-slate-200 rounded-lg p-4 whitespace-pre-line">
                        {q.scenario}
                      </p>
                      <p className="text-sm font-semibold text-slate-900">{q.questionText}</p>
                      <div className="grid grid-cols-1 gap-2">
                        {q.options.map((opt) => {
                          const isUserPick = userAns === opt.key;
                          const isRight = q.correctKey === opt.key;
                          return (
                            <div
                              key={opt.key}
                              className={`p-3 rounded-lg border text-sm flex items-start gap-3 ${
                                isRight
                                  ? 'bg-emerald-50 border-emerald-400 text-slate-900'
                                  : isUserPick
                                  ? 'bg-red-50 border-red-400 text-slate-900'
                                  : 'bg-white border-slate-200 text-slate-600'
                              }`}
                            >
                              <span className="font-mono font-bold shrink-0">{opt.key}.</span>
                              <span className="flex-1">{opt.text}</span>
                              {isRight && (
                                <span className="text-xs font-semibold text-emerald-700 shrink-0">
                                  Kunci Benar
                                </span>
                              )}
                              {isUserPick && !isRight && (
                                <span className="text-xs font-semibold text-red-700 shrink-0">
                                  Pilihan Anda
                                </span>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* Pembahasan Box */}
                  <div className="bg-blue-50/50 border border-blue-200/80 rounded-lg p-4 space-y-2">
                    <div className="text-xs font-bold text-blue-900">Pembahasan:</div>
                    <div className="text-sm text-slate-800 leading-relaxed whitespace-pre-line">
                      {q.explanation}
                    </div>
                    <div className="text-xs text-slate-600 pt-1">
                      <span className="font-semibold text-slate-800">Istilah Terkait: </span>
                      {q.keyTerms.join(' · ')}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
};
