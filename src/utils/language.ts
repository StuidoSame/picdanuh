import type { LanguageCode, VocabWord } from '@/types/models';

export const languages: LanguageCode[] = ['ko', 'en', 'ja', 'zh'];
const names: Record<LanguageCode, string> = { ko: '한국어', en: '영어', ja: '일본어', zh: '중국어' };
export const getLanguageName = (code: LanguageCode) => names[code];
export const languagePair = (source: LanguageCode, target: LanguageCode) => `${getLanguageName(source)} → ${getLanguageName(target)}`;
export const sortWords = (words: VocabWord[], mode: 'photoOrder' | 'alphabetical' | 'recentlyAdded' | 'wrongCountDesc') => [...words].sort((a, b) => mode === 'photoOrder' ? a.order - b.order : mode === 'recentlyAdded' ? b.createdAt.localeCompare(a.createdAt) : mode === 'wrongCountDesc' ? b.wrongCount - a.wrongCount : a.word.localeCompare(b.word));
export const id = () => `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
