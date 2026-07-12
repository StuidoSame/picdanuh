export type LanguageCode = 'ko' | 'en' | 'ja' | 'zh';
export type PracticeDirection = 'wordToMeaning' | 'meaningToWord';
export type QuestionType = 'input' | 'multipleChoice' | 'flashcard';

export interface VocabWord { id: string; order: number; word: string; meaning: string; note?: string; isUncertain?: boolean; isFavorite?: boolean; wrongCount: number; lastWrongAt?: string; createdAt: string; updatedAt: string; }
export interface VocabBook { id: string; title: string; description?: string; sourceLang: LanguageCode; targetLang: LanguageCode; words: VocabWord[]; createdAt: string; updatedAt: string; }
export interface PracticeSession { id: string; bookId: string; direction: PracticeDirection; questionType: QuestionType; totalQuestions: number; correctCount: number; wrongWordIds: string[]; finishedAt: string; }
export interface AppSettings { defaultSourceLang: LanguageCode; defaultTargetLang: LanguageCode; keepEnglishCase: boolean; useTraditionalChinese: boolean; autoRemoveDuplicates: boolean; excludeNumbersAndSymbols: boolean; keepOriginalOrder: boolean; defaultBookSort: 'photoOrder' | 'alphabetical' | 'recentlyAdded' | 'wrongCountDesc'; defaultPracticeDirection: PracticeDirection; shuffleQuestions: boolean; autoSaveWrongAnswers: boolean; hapticFeedback: boolean; }
export interface RecognitionBlock { text: string; x: number; y: number; width: number; height: number; }
export interface ScanDraft { imageUri: string; sourceLang: LanguageCode; targetLang: LanguageCode; words: VocabWord[]; }
