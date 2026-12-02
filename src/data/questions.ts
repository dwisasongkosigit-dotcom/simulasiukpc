import { OptionKey, Question } from '../types';
import { STUDY_QUESTIONS as STUDY_PART1 } from './studyQuestions';
import { STUDY_QUESTIONS_PART2 as STUDY_PART2 } from './studyQuestionsPart2';
import { STUDY_SINGKATAN_PART3 as STUDY_PART3 } from './studySingkatanPart3';
import { EXAM_QUESTIONS as EXAM_PART1 } from './examQuestions';
import { EXAM_QUESTIONS_PART2 as EXAM_PART2 } from './examQuestionsPart2';
import { EXAM_SINGKATAN_PART3 as EXAM_PART3 } from './examSingkatanPart3';

const KEYS: OptionKey[] = ['A', 'B', 'C', 'D'];

function hashString(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

// Deterministically permute options per question so correctKey is balanced across A, B, C, D
function balanceOptions(questions: Question[]): Question[] {
  return questions.map((q) => {
    const correctText = q.options.find((o) => o.key === q.correctKey)?.text ?? q.options[0].text;
    const texts = q.options.map((o) => o.text);
    let seed = hashString(q.id);
    for (let i = texts.length - 1; i > 0; i--) {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      const j = seed % (i + 1);
      [texts[i], texts[j]] = [texts[j], texts[i]];
    }
    const newOptions = KEYS.map((key, idx) => ({
      key,
      text: texts[idx],
    }));
    const newCorrectKey = newOptions.find((o) => o.text === correctText)?.key ?? 'A';
    return {
      ...q,
      options: newOptions,
      correctKey: newCorrectKey,
    };
  });
}

export const STUDY_QUESTIONS: Question[] = balanceOptions([
  ...STUDY_PART1,
  ...STUDY_PART2,
  ...STUDY_PART3,
]);
export const EXAM_QUESTIONS: Question[] = balanceOptions([
  ...EXAM_PART1,
  ...EXAM_PART2,
  ...EXAM_PART3,
]);
export const ALL_QUESTIONS: Question[] = [...STUDY_QUESTIONS, ...EXAM_QUESTIONS];
