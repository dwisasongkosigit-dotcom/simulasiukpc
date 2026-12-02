export type ExamCategory =
  | 'PPh Badan & SPT'
  | 'Pajak Internasional'
  | 'PPh Potong/Pungut'
  | 'Akuntansi Perpajakan'
  | 'Administrasi & Istilah Tertukar'
  | 'Singkatan & Istilah UKP C';

export type OptionKey = 'A' | 'B' | 'C' | 'D';

export interface QuestionOption {
  key: OptionKey;
  text: string;
}

export interface Question {
  id: string;
  number: number;
  pool: 'study' | 'exam';
  category: ExamCategory;
  subtopic: string;
  caseTitle: string;
  scenario: string;
  questionText: string;
  options: QuestionOption[];
  correctKey: OptionKey;
  explanation: string;
  keyTerms: string[];
  requiresCalculator?: boolean;
}

export interface GlossaryTerm {
  id: string;
  term: string;
  fullName: string;
  category: string;
  meaning: string;
  purpose: string;
  whenUsed: string;
  practiceExample: string;
  note: string;
}

export interface ConfusedTermPair {
  pair: string;
  difference: string;
}

export type AppView = 'home' | 'study' | 'exam' | 'results' | 'glossary';

export type SessionMode = 'study' | 'exam';

export interface SessionConfig {
  mode: SessionMode;
  category: ExamCategory | 'Semua Materi';
  questionCount: number;
  durationMinutes: number;
  shuffle?: boolean;
}
