import React, { useState, useEffect, useCallback, useMemo } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Flag,
  CheckCircle2,
  XCircle,
  Calculator,
  Clock,
  CheckSquare,
  AlertTriangle,
  Lightbulb,
} from 'lucide-react';
import { OptionKey, Question, SessionMode } from '../types';
import { GLOSSARY_TERMS } from '../data/glossary';

interface QuizWorkspaceProps {
  mode: SessionMode;
  categoryLabel: string;
  questions: Question[];
  durationMinutes: number;
  isCalculatorOpen: boolean;
  onToggleCalculator: () => void;
  onFinish: (
    answers: Record<string, OptionKey>,
    flagged: Record<string, boolean>,
    elapsedSeconds: number
  ) => void;
  onExit: () => void;
}

export const QuizWorkspace: React.FC<QuizWorkspaceProps> = ({
  mode,
  categoryLabel,
  questions,
  durationMinutes,
  isCalculatorOpen,
  onToggleCalculator,
  onFinish,
  onExit,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, OptionKey>>({});
  const [flagged, setFlagged] = useState<Record<string, boolean>>({});
  const [remainingSeconds, setRemainingSeconds] = useState(durationMinutes * 60);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [showFinishModal, setShowFinishModal] = useState(false);
  const [showExitModal, setShowExitModal] = useState(false);
  const [hintOpenQuestionId, setHintOpenQuestionId] = useState<string | null>(null);

  const totalQuestions = questions.length;
  const currentQuestion = questions[currentIndex];
  const selectedAnswer = answers[currentQuestion.id];
  const isFlagged = Boolean(flagged[currentQuestion.id]);
  const showBeginnerHint = mode === 'study' && hintOpenQuestionId === currentQuestion.id;

  const matchedGlossaryTerms = useMemo(() => {
    const lowerKeyTerms = currentQuestion.keyTerms.map((k) => k.toLowerCase().trim());
    return GLOSSARY_TERMS.filter((g) => {
      const gTerm = g.term.toLowerCase();
      const gFull = g.fullName.toLowerCase();
      return lowerKeyTerms.some(
        (kt) => gTerm === kt || gTerm.includes(kt) || kt.includes(gTerm) || gFull.includes(kt)
      );
    }).slice(0, 3);
  }, [currentQuestion.keyTerms]);

  const handleConfirmFinish = useCallback(() => {
    setShowFinishModal(false);
    onFinish(answers, flagged, elapsedSeconds);
  }, [answers, flagged, elapsedSeconds, onFinish]);

  // Timer effect
  useEffect(() => {
    const interval = setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
      if (mode === 'exam') {
        setRemainingSeconds((prev) => {
          if (prev <= 1) {
            clearInterval(interval);
            return 0;
          }
          return prev - 1;
        });
      }
    }, 1000);
    return () => clearInterval(interval);
  }, [mode]);

  // Auto-submit when exam timer hits 0
  useEffect(() => {
    if (mode === 'exam' && remainingSeconds === 0) {
      onFinish(answers, flagged, durationMinutes * 60);
    }
  }, [mode, remainingSeconds, answers, flagged, durationMinutes, onFinish]);

  const formatTimer = (secs: number) => {
    const hrs = Math.floor(secs / 3600);
    const mins = Math.floor((secs % 3600) / 60);
    const rem = secs % 60;
    const pad = (n: number) => String(n).padStart(2, '0');
    return hrs > 0 ? `${pad(hrs)}:${pad(mins)}:${pad(rem)}` : `${pad(mins)}:${pad(rem)}`;
  };

  const handleSelectOption = (key: OptionKey) => {
    // In Study mode, once answered, keep the first selected answer or allow seeing explanation immediately.
    // To prevent gaming the score in Study mode while still letting users learn, lock answer after first pick in study mode!
    if (mode === 'study' && answers[currentQuestion.id]) {
      return;
    }
    setAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: key,
    }));
  };

  const toggleFlag = () => {
    setFlagged((prev) => ({
      ...prev,
      [currentQuestion.id]: !prev[currentQuestion.id],
    }));
  };

  const answeredCount = Object.keys(answers).length;
  const flaggedCount = Object.values(flagged).filter(Boolean).length;
  const unansweredCount = totalQuestions - answeredCount;

  const isStudyAnswered = mode === 'study' && Boolean(selectedAnswer);
  const isStudyCorrect = isStudyAnswered && selectedAnswer === currentQuestion.correctKey;

  const timerUrgent = mode === 'exam' && remainingSeconds <= 60;
  const timerWarning = mode === 'exam' && remainingSeconds > 60 && remainingSeconds <= 300;

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-5 space-y-5">
      {/* CBT Session Toolbar */}
      <div className="bg-white border border-slate-200 rounded-xl px-4 py-3 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={() => setShowExitModal(true)}
            className="text-xs font-medium text-slate-600 hover:text-slate-900 underline underline-offset-4 whitespace-nowrap shrink-0"
          >
            Keluar Sesi
          </button>
          <span className="text-slate-300" aria-hidden="true">
            |
          </span>
          <div className="text-xs sm:text-sm font-semibold text-slate-900 truncate">
            {mode === 'exam' ? 'Ujian Simulasi UKP C (CBT)' : 'Mode Belajar Terbimbing'} ·{' '}
            <span className="font-normal text-slate-600">{categoryLabel}</span>
          </div>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          {/* Timer */}
          <div
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-mono font-semibold tabular-nums ${
              timerUrgent
                ? 'bg-red-50 border-red-300 text-red-700'
                : timerWarning
                ? 'bg-amber-50 border-amber-300 text-amber-800'
                : 'bg-slate-50 border-slate-200 text-slate-800'
            }`}
          >
            <Clock className="w-3.5 h-3.5" />
            <span>
              {mode === 'exam'
                ? `Sisa Waktu: ${formatTimer(remainingSeconds)}`
                : `Waktu Belajar: ${formatTimer(elapsedSeconds)}`}
            </span>
          </div>

          {/* Virtual Calculator Toggle */}
          <button
            type="button"
            onClick={onToggleCalculator}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 ${
              isCalculatorOpen
                ? 'bg-blue-700 text-white border-blue-700'
                : 'bg-white text-slate-800 border-slate-300 hover:bg-slate-50'
            }`}
          >
            <Calculator className="w-3.5 h-3.5" />
            <span>Kalkulator</span>
          </button>

          {/* Finish Action */}
          <button
            type="button"
            onClick={() => setShowFinishModal(true)}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors whitespace-nowrap shrink-0"
          >
            <CheckSquare className="w-3.5 h-3.5" />
            <span>{mode === 'exam' ? 'Selesai Ujian' : 'Selesai Belajar'}</span>
          </button>
        </div>
      </div>

      {/* Main Two-Column CBT Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Zone: Question & Options */}
        <div className="lg:col-span-8 space-y-5">
          <div className="bg-white border border-slate-200 rounded-xl p-5 sm:p-7 space-y-6">
            {/* Unboxed Metadata Line */}
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-100">
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
                <span className="font-mono font-semibold text-slate-900 tabular-nums">
                  Soal {currentIndex + 1} dari {totalQuestions}
                </span>
                <span aria-hidden="true">·</span>
                <span>{currentQuestion.category}</span>
                <span aria-hidden="true">·</span>
                <span>{currentQuestion.subtopic}</span>
              </div>

              {currentQuestion.requiresCalculator && (
                <button
                  type="button"
                  onClick={() => {
                    if (!isCalculatorOpen) onToggleCalculator();
                  }}
                  className="inline-flex items-center gap-1 text-xs font-medium text-blue-700 hover:underline whitespace-nowrap"
                >
                  <Calculator className="w-3.5 h-3.5" />
                  <span>Buka Kalkulator Hitung</span>
                </button>
              )}
            </div>

            {/* Case Study Narrative */}
            <div className="space-y-3">
              <h2 className="text-lg sm:text-xl font-bold text-slate-900 leading-snug">
                {currentQuestion.caseTitle}
              </h2>
              <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 sm:p-5 text-[15px] text-slate-800 leading-relaxed whitespace-pre-line">
                {currentQuestion.scenario}
              </div>
              <p className="text-[15px] sm:text-base font-semibold text-slate-900 pt-1 leading-relaxed">
                {currentQuestion.questionText}
              </p>

              {/* Beginner Concept Hint Toggle (Mode Belajar only) */}
              {mode === 'study' && (
                <div className="pt-1 space-y-2.5">
                  <button
                    type="button"
                    onClick={() =>
                      setHintOpenQuestionId((prev) =>
                        prev === currentQuestion.id ? null : currentQuestion.id
                      )
                    }
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-blue-800 bg-blue-50 hover:bg-blue-100 border border-blue-200 rounded-lg transition-colors"
                  >
                    <Lightbulb className="w-3.5 h-3.5" />
                    <span>
                      {showBeginnerHint
                        ? 'Tutup Petunjuk Konsep Dasar'
                        : 'Bingung Istilahnya? Lihat Konsep Dasar (Pemula)'}
                    </span>
                  </button>

                  {showBeginnerHint && (
                    <div className="bg-blue-50/50 border border-blue-200 rounded-xl p-4 space-y-3">
                      <div className="text-xs font-bold text-blue-900">
                        Petunjuk Konsep Dasar (Tanpa Membocorkan Jawaban)
                      </div>
                      {matchedGlossaryTerms.length > 0 ? (
                        <div className="space-y-2.5">
                          {matchedGlossaryTerms.map((term) => (
                            <div
                              key={term.id}
                              className="bg-white border border-blue-100 rounded-lg p-3 space-y-1 text-xs"
                            >
                              <div className="font-bold text-slate-900">
                                {term.term} —{' '}
                                <span className="font-medium text-slate-600">{term.fullName}</span>
                              </div>
                              <p className="text-slate-700 leading-relaxed">
                                <span className="font-semibold text-slate-900">Arti: </span>
                                {term.meaning}
                              </p>
                              <p className="text-slate-600 leading-relaxed">
                                <span className="font-semibold text-slate-800">Fungsi: </span>
                                {term.purpose}
                              </p>
                              {term.note && (
                                <p className="text-amber-900 bg-amber-50/70 border border-amber-200/80 rounded px-2 py-1">
                                  <span className="font-semibold">Catatan: </span>
                                  {term.note}
                                </p>
                              )}
                            </div>
                          ))}
                        </div>
                      ) : (
                        <p className="text-xs text-slate-700 leading-relaxed">
                          Fokus pahami konsep kunci berikut sebelum memilih jawaban:{' '}
                          <strong className="text-slate-900">
                            {currentQuestion.keyTerms.join(' · ')}
                          </strong>
                          .
                        </p>
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Multiple Choice Options */}
            <div className="space-y-2.5" role="radiogroup" aria-label="Pilihan Jawaban">
              {currentQuestion.options.map((opt) => {
                const isSelected = selectedAnswer === opt.key;
                const isCorrectOption = opt.key === currentQuestion.correctKey;

                let containerStyle =
                  'bg-white border-slate-200 hover:border-blue-400 hover:bg-slate-50/70';
                let keyBadgeStyle = 'bg-slate-100 text-slate-700 border-slate-200';

                if (mode === 'exam') {
                  if (isSelected) {
                    containerStyle = 'bg-blue-50/70 border-blue-600 ring-1 ring-blue-600';
                    keyBadgeStyle = 'bg-blue-700 text-white border-blue-700';
                  }
                } else if (isStudyAnswered) {
                  if (isCorrectOption) {
                    containerStyle = 'bg-emerald-50 border-emerald-500 ring-1 ring-emerald-500';
                    keyBadgeStyle = 'bg-emerald-700 text-white border-emerald-700';
                  } else if (isSelected && !isCorrectOption) {
                    containerStyle = 'bg-red-50 border-red-500 ring-1 ring-red-500';
                    keyBadgeStyle = 'bg-red-700 text-white border-red-700';
                  } else {
                    containerStyle = 'bg-white border-slate-200 opacity-70';
                  }
                }

                return (
                  <button
                    key={opt.key}
                    type="button"
                    onClick={() => handleSelectOption(opt.key)}
                    disabled={isStudyAnswered}
                    aria-checked={isSelected}
                    role="radio"
                    className={`w-full text-left p-3.5 sm:p-4 rounded-xl border transition-all flex items-start gap-3.5 ${containerStyle} ${
                      isStudyAnswered ? 'cursor-default' : 'cursor-pointer'
                    }`}
                  >
                    <span
                      className={`w-7 h-7 rounded-lg border text-xs font-mono font-bold flex items-center justify-center shrink-0 mt-0.5 ${keyBadgeStyle}`}
                    >
                      {opt.key}
                    </span>
                    <span className="text-sm sm:text-[15px] text-slate-800 leading-relaxed flex-1">
                      {opt.text}
                    </span>
                    {isStudyAnswered && isCorrectOption && (
                      <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
                    )}
                    {isStudyAnswered && isSelected && !isCorrectOption && (
                      <XCircle className="w-5 h-5 text-red-700 shrink-0 mt-0.5" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Immediate Explanation Panel in Mode Belajar */}
            {isStudyAnswered && (
              <div
                className={`rounded-xl border p-4 sm:p-5 space-y-3 ${
                  isStudyCorrect
                    ? 'bg-emerald-50/70 border-emerald-300'
                    : 'bg-red-50/70 border-red-300'
                }`}
              >
                <div className="flex items-center gap-2">
                  {isStudyCorrect ? (
                    <>
                      <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" />
                      <span className="text-sm font-bold text-emerald-900">
                        Jawaban Benar ({currentQuestion.correctKey})
                      </span>
                    </>
                  ) : (
                    <>
                      <XCircle className="w-5 h-5 text-red-700 shrink-0" />
                      <span className="text-sm font-bold text-red-900">
                        Jawaban Kurang Tepat — Jawaban yang Benar adalah{' '}
                        {currentQuestion.correctKey}
                      </span>
                    </>
                  )}
                </div>

                <div className="text-sm text-slate-800 leading-relaxed whitespace-pre-line bg-white/90 border border-slate-200/80 rounded-lg p-4">
                  <div className="font-semibold text-slate-900 mb-1.5">
                    Pembahasan Kasus:
                  </div>
                  {currentQuestion.explanation}
                </div>

                <div className="text-xs text-slate-600">
                  <span className="font-semibold text-slate-800">Istilah Terkait: </span>
                  {currentQuestion.keyTerms.join(' · ')}
                </div>
              </div>
            )}

            {/* Navigation Buttons Bar: Sebelumnya, Tandai Ragu-ragu, Lanjut, Selesai */}
            <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
                  disabled={currentIndex === 0}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-semibold text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed rounded-lg transition-colors whitespace-nowrap"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Sebelumnya</span>
                </button>

                {mode === 'exam' && (
                  <button
                    type="button"
                    onClick={toggleFlag}
                    className={`inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-semibold rounded-lg border transition-colors whitespace-nowrap ${
                      isFlagged
                        ? 'bg-amber-100 border-amber-400 text-amber-900'
                        : 'bg-white border-slate-300 text-slate-700 hover:bg-amber-50'
                    }`}
                  >
                    <Flag className="w-4 h-4" />
                    <span>{isFlagged ? 'Ragu-ragu (Aktif)' : 'Ragu-ragu'}</span>
                  </button>
                )}
              </div>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() =>
                    setCurrentIndex((i) => Math.min(totalQuestions - 1, i + 1))
                  }
                  disabled={currentIndex === totalQuestions - 1}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 disabled:opacity-40 disabled:cursor-not-allowed rounded-lg transition-colors whitespace-nowrap"
                >
                  <span>Lanjut</span>
                  <ChevronRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => setShowFinishModal(true)}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors whitespace-nowrap"
                >
                  <CheckSquare className="w-4 h-4" />
                  <span>Selesai</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right Zone: CBT Question Navigator Panel */}
        <aside className="lg:col-span-4 bg-white border border-slate-200 rounded-xl p-5 space-y-5 lg:sticky lg:top-20">
          <div className="space-y-1">
            <h3 className="text-sm font-bold text-slate-900">Navigasi Nomor Soal</h3>
            <p className="text-xs text-slate-500">
              Klik nomor untuk berpindah ke soal tertentu secara cepat.
            </p>
          </div>

          {/* Grid */}
          <div className="grid grid-cols-5 sm:grid-cols-8 lg:grid-cols-5 gap-2 max-h-[280px] overflow-y-auto p-1">
            {questions.map((q, idx) => {
              const isCurrent = idx === currentIndex;
              const userAns = answers[q.id];
              const isQFlagged = flagged[q.id];

              let tileClass =
                'bg-white text-slate-700 border-slate-300 hover:bg-slate-50';

              if (mode === 'study') {
                if (userAns) {
                  tileClass =
                    userAns === q.correctKey
                      ? 'bg-emerald-600 text-white border-emerald-600'
                      : 'bg-red-600 text-white border-red-600';
                }
              } else {
                if (isQFlagged) {
                  tileClass = 'bg-amber-400 text-slate-900 border-amber-500';
                } else if (userAns) {
                  tileClass = 'bg-slate-800 text-white border-slate-800';
                }
              }

              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => setCurrentIndex(idx)}
                  aria-label={`Soal nomor ${idx + 1}`}
                  className={`h-10 rounded-lg border text-xs font-mono font-semibold tabular-nums transition-all ${tileClass} ${
                    isCurrent ? 'ring-2 ring-blue-600 ring-offset-2' : ''
                  }`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>

          {/* Legend & Summary */}
          <div className="pt-4 border-t border-slate-200 space-y-2.5 text-xs">
            <div className="flex items-center justify-between text-slate-700">
              <span>Sudah Dijawab</span>
              <span className="font-mono font-bold tabular-nums">
                {answeredCount} / {totalQuestions}
              </span>
            </div>
            {mode === 'exam' && (
              <div className="flex items-center justify-between text-amber-800">
                <span>Ditandai Ragu-ragu</span>
                <span className="font-mono font-bold tabular-nums">{flaggedCount}</span>
              </div>
            )}
            <div className="flex items-center justify-between text-slate-500">
              <span>Belum Dijawab</span>
              <span className="font-mono font-bold tabular-nums">{unansweredCount}</span>
            </div>
            <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-slate-600">
              <span>Batas Lulus Minimal</span>
              <span className="font-mono font-bold text-slate-900 tabular-nums">80 / 100</span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setShowFinishModal(true)}
            className="w-full py-2.5 px-4 text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors"
          >
            {mode === 'exam' ? 'Kumpulkan & Selesai Ujian' : 'Akhiri & Lihat Skor Belajar'}
          </button>
        </aside>
      </div>

      {/* Confirmation Finish Modal */}
      {showFinishModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4">
          <div className="bg-white border border-slate-200 rounded-xl max-w-md w-full p-6 space-y-4 shadow-xl">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <h3 className="text-lg font-bold text-slate-900">
                  {mode === 'exam' ? 'Selesaikan Ujian UKP?' : 'Selesaikan Sesi Belajar?'}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Anda telah menjawab{' '}
                  <strong className="font-mono text-slate-900 tabular-nums">
                    {answeredCount} dari {totalQuestions}
                  </strong>{' '}
                  soal.
                  {unansweredCount > 0 && (
                    <span>
                      {' '}
                      Masih ada{' '}
                      <strong className="font-mono text-red-700 tabular-nums">
                        {unansweredCount} soal
                      </strong>{' '}
                      yang belum dijawab.
                    </span>
                  )}
                  {mode === 'exam' && flaggedCount > 0 && (
                    <span>
                      {' '}
                      Terdapat{' '}
                      <strong className="font-mono text-amber-700 tabular-nums">
                        {flaggedCount} soal
                      </strong>{' '}
                      ditandai ragu-ragu.
                    </span>
                  )}
                </p>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => setShowFinishModal(false)}
                className="px-4 py-2 text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
              >
                Kembali ke Soal
              </button>
              <button
                type="button"
                onClick={handleConfirmFinish}
                className="px-4 py-2 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors"
              >
                Ya, Lihat Hasil &amp; Pembahasan
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Confirmation Exit Modal */}
      {showExitModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4">
          <div className="bg-white border border-slate-200 rounded-xl max-w-md w-full p-6 space-y-4 shadow-xl">
            <h3 className="text-lg font-bold text-slate-900">Keluar dari Sesi?</h3>
            <p className="text-sm text-slate-600">
              Progres jawaban pada sesi ini tidak akan disimpan jika Anda keluar sebelum menekan tombol Selesai.
            </p>
            <div className="flex items-center justify-end gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => setShowExitModal(false)}
                className="px-4 py-2 text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
              >
                Lanjutkan Sesi
              </button>
              <button
                type="button"
                onClick={onExit}
                className="px-4 py-2 text-sm font-semibold text-white bg-red-600 hover:bg-red-700 rounded-lg transition-colors"
              >
                Keluar ke Beranda
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
