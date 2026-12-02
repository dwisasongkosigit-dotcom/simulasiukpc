import { useState, useEffect, useCallback } from 'react';
import { Calculator } from 'lucide-react';
import { AppView, OptionKey, Question, SessionConfig } from './types';
import { EXAM_QUESTIONS, STUDY_QUESTIONS } from './data/questions';
import { HomeView, SessionHistoryItem } from './components/HomeView';
import { QuizWorkspace } from './components/QuizWorkspace';
import { ResultsView } from './components/ResultsView';
import { GlossaryView } from './components/GlossaryView';
import { VirtualCalculator } from './components/VirtualCalculator';

const HISTORY_STORAGE_KEY = 'ukp_c_session_history_v1';

export default function App() {
  const [view, setView] = useState<AppView>('home');
  const [isCalculatorOpen, setIsCalculatorOpen] = useState(false);

  const [activeConfig, setActiveConfig] = useState<SessionConfig>({
    mode: 'study',
    category: 'Semua Materi',
    questionCount: 30,
    durationMinutes: 45,
    shuffle: true,
  });

  const [sessionQuestions, setSessionQuestions] = useState<Question[]>(
    STUDY_QUESTIONS.slice(0, 30)
  );
  const [sessionAnswers, setSessionAnswers] = useState<Record<string, OptionKey>>({});
  const [sessionElapsed, setSessionElapsed] = useState(0);
  const [sessionInstanceKey, setSessionInstanceKey] = useState(0);
  const [pendingNavTarget, setPendingNavTarget] = useState<AppView | null>(null);

  const [history, setHistory] = useState<SessionHistoryItem[]>(() => {
    try {
      const raw = localStorage.getItem(HISTORY_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as SessionHistoryItem[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(history));
    } catch {
      // Ignore storage quota errors
    }
  }, [history]);

  const startSession = useCallback((config: SessionConfig) => {
    const poolQuestions = config.mode === 'exam' ? EXAM_QUESTIONS : STUDY_QUESTIONS;
    const filtered =
      config.category === 'Semua Materi'
        ? [...poolQuestions]
        : poolQuestions.filter((q) => q.category === config.category);

    if (config.shuffle) {
      for (let i = filtered.length - 1; i > 0; i -= 1) {
        const j = Math.floor(Math.random() * (i + 1));
        [filtered[i], filtered[j]] = [filtered[j], filtered[i]];
      }
    }

    const finalQuestions =
      config.questionCount > 0 && config.questionCount < filtered.length
        ? filtered.slice(0, config.questionCount)
        : filtered;

    setActiveConfig(config);
    setSessionQuestions(finalQuestions);
    setSessionAnswers({});
    setSessionElapsed(0);
    setSessionInstanceKey((k) => k + 1);
    setView(config.mode === 'exam' ? 'exam' : 'study');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleFinishSession = useCallback(
    (
      answers: Record<string, OptionKey>,
      _flagged: Record<string, boolean>,
      elapsedSeconds: number
    ) => {
      const totalCount = sessionQuestions.length;
      const correctCount = sessionQuestions.filter(
        (q) => answers[q.id] === q.correctKey
      ).length;
      const score = totalCount > 0 ? Math.round((correctCount / totalCount) * 100) : 0;

      const entry: SessionHistoryItem = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        dateIso: new Date().toISOString(),
        mode: activeConfig.mode,
        category: activeConfig.category,
        score,
        correctCount,
        totalCount,
        passed: score >= 80,
      };

      setHistory((prev) => [entry, ...prev].slice(0, 20));
      setSessionAnswers(answers);
      setSessionElapsed(elapsedSeconds);
      setView('results');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [sessionQuestions, activeConfig]
  );

  const executeNav = (target: AppView) => {
    setPendingNavTarget(null);
    if (target === 'study') {
      startSession({
        mode: 'study',
        category: 'Semua Materi',
        questionCount: 30,
        durationMinutes: 45,
        shuffle: true,
      });
      return;
    }
    if (target === 'exam') {
      startSession({
        mode: 'exam',
        category: 'Semua Materi',
        questionCount: 50,
        durationMinutes: 75,
        shuffle: true,
      });
      return;
    }
    setView(target);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavClick = (target: AppView) => {
    if ((view === 'study' || view === 'exam') && target !== view) {
      setPendingNavTarget(target);
      return;
    }
    executeNav(target);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      {/* Three-Zone Top Bar Contract */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-200">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line brand wordmark */}
          <button
            type="button"
            onClick={() => handleNavClick('home')}
            className="text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Simulasi UKP C
          </button>

          {/* Zone 2: 4 concise single-line nav links */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
            <button
              type="button"
              onClick={() => handleNavClick('home')}
              className={`whitespace-nowrap shrink-0 transition-colors hover:text-slate-900 hover:underline underline-offset-4 ${
                view === 'home' ? 'text-slate-900 font-semibold underline' : ''
              }`}
            >
              Beranda
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('study')}
              className={`whitespace-nowrap shrink-0 transition-colors hover:text-slate-900 hover:underline underline-offset-4 ${
                view === 'study' ? 'text-slate-900 font-semibold underline' : ''
              }`}
            >
              Mode Belajar
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('exam')}
              className={`whitespace-nowrap shrink-0 transition-colors hover:text-slate-900 hover:underline underline-offset-4 ${
                view === 'exam' ? 'text-slate-900 font-semibold underline' : ''
              }`}
            >
              Ujian CBT
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('glossary')}
              className={`whitespace-nowrap shrink-0 transition-colors hover:text-slate-900 hover:underline underline-offset-4 ${
                view === 'glossary' ? 'text-slate-900 font-semibold underline' : ''
              }`}
            >
              Kamus Istilah
            </button>
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => setIsCalculatorOpen((v) => !v)}
              className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                isCalculatorOpen
                  ? 'bg-blue-700 text-white hover:bg-blue-800'
                  : 'bg-slate-900 text-white hover:bg-slate-800'
              }`}
            >
              <Calculator className="w-3.5 h-3.5" />
              <span>Kalkulator</span>
            </button>
          </div>
        </div>

        {/* Mobile Secondary Nav */}
        <div className="md:hidden border-t border-slate-100 px-4 py-2 flex items-center justify-between gap-2 overflow-x-auto text-xs font-medium text-slate-600">
          <button
            type="button"
            onClick={() => handleNavClick('home')}
            className={`whitespace-nowrap shrink-0 px-2 py-1 rounded ${
              view === 'home' ? 'text-slate-900 font-semibold bg-slate-100' : ''
            }`}
          >
            Beranda
          </button>
          <button
            type="button"
            onClick={() => handleNavClick('study')}
            className={`whitespace-nowrap shrink-0 px-2 py-1 rounded ${
              view === 'study' ? 'text-slate-900 font-semibold bg-slate-100' : ''
            }`}
          >
            Mode Belajar
          </button>
          <button
            type="button"
            onClick={() => handleNavClick('exam')}
            className={`whitespace-nowrap shrink-0 px-2 py-1 rounded ${
              view === 'exam' ? 'text-slate-900 font-semibold bg-slate-100' : ''
            }`}
          >
            Ujian CBT
          </button>
          <button
            type="button"
            onClick={() => handleNavClick('glossary')}
            className={`whitespace-nowrap shrink-0 px-2 py-1 rounded ${
              view === 'glossary' ? 'text-slate-900 font-semibold bg-slate-100' : ''
            }`}
          >
            Kamus Istilah
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {view === 'home' && (
          <HomeView
            onStartSession={startSession}
            onOpenGlossary={() => handleNavClick('glossary')}
            onOpenCalculator={() => setIsCalculatorOpen(true)}
            history={history}
            onClearHistory={() => setHistory([])}
          />
        )}

        {(view === 'study' || view === 'exam') && (
          <QuizWorkspace
            key={sessionInstanceKey}
            mode={activeConfig.mode}
            categoryLabel={activeConfig.category}
            questions={sessionQuestions}
            durationMinutes={activeConfig.durationMinutes}
            isCalculatorOpen={isCalculatorOpen}
            onToggleCalculator={() => setIsCalculatorOpen((v) => !v)}
            onFinish={handleFinishSession}
            onExit={() => executeNav('home')}
          />
        )}

        {view === 'results' && (
          <ResultsView
            mode={activeConfig.mode}
            categoryLabel={activeConfig.category}
            questions={sessionQuestions}
            answers={sessionAnswers}
            elapsedSeconds={sessionElapsed}
            onRetry={() => startSession(activeConfig)}
            onBackHome={() => handleNavClick('home')}
          />
        )}

        {view === 'glossary' && (
          <GlossaryView onStartPractice={() => handleNavClick('study')} />
        )}
      </main>

      {/* Clean Minimal Footer */}
      <footer className="border-t border-slate-200 bg-white py-5 mt-12">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
          <span>
            Materi bersumber dari Kamus Istilah &amp; Singkatan Perpajakan UKP Tingkat C
          </span>
          <span>Skor Kelulusan Minimal: 80 / 100</span>
        </div>
      </footer>

      {/* Floating Virtual Calculator */}
      <VirtualCalculator
        isOpen={isCalculatorOpen}
        onClose={() => setIsCalculatorOpen(false)}
      />

      {/* Confirm Leaving Active Session via Top Nav */}
      {pendingNavTarget && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4">
          <div className="bg-white border border-slate-200 rounded-xl max-w-md w-full p-6 space-y-4 shadow-xl">
            <h3 className="text-lg font-bold text-slate-900">Tinggalkan Sesi Aktif?</h3>
            <p className="text-sm text-slate-600">
              Anda sedang berada di dalam sesi {view === 'exam' ? 'Ujian CBT' : 'Mode Belajar'}. Jika berpindah halaman sekarang, jawaban pada sesi ini tidak akan dinilai.
            </p>
            <div className="flex items-center justify-end gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => setPendingNavTarget(null)}
                className="px-4 py-2 text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
              >
                Lanjutkan Sesi
              </button>
              <button
                type="button"
                onClick={() => executeNav(pendingNavTarget)}
                className="px-4 py-2 text-sm font-semibold text-white bg-red-600 hover:bg-red-700 rounded-lg transition-colors"
              >
                Ya, Pindah Halaman
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
