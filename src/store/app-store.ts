import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import type { AppSettings, VocabBook } from '@/types/models';
import { initializeDatabase, loadBooks, removeBook, saveBook } from '@/services/database';

const defaults: AppSettings = { defaultSourceLang: 'en', defaultTargetLang: 'ko', keepEnglishCase: true, useTraditionalChinese: false, autoRemoveDuplicates: true, excludeNumbersAndSymbols: true, keepOriginalOrder: true, defaultBookSort: 'photoOrder', defaultPracticeDirection: 'wordToMeaning', shuffleQuestions: true, autoSaveWrongAnswers: true, hapticFeedback: true };
type State = { ready: boolean; onboardingDone: boolean; books: VocabBook[]; settings: AppSettings; hydrate: () => Promise<void>; updateSettings: (patch: Partial<AppSettings>) => Promise<void>; upsertBook: (book: VocabBook) => Promise<void>; deleteBook: (id: string) => Promise<void>; finishOnboarding: () => Promise<void>; };
export const useAppStore = create<State>((set, get) => ({ ready: false, onboardingDone: false, books: [], settings: defaults,
  hydrate: async () => { await initializeDatabase(); const [books, settingsRaw, onboarding] = await Promise.all([loadBooks(), AsyncStorage.getItem('settings'), AsyncStorage.getItem('onboarding')]); set({ books, settings: settingsRaw ? { ...defaults, ...JSON.parse(settingsRaw) as Partial<AppSettings> } : defaults, onboardingDone: onboarding === 'done', ready: true }); },
  updateSettings: async (patch) => { const settings = { ...get().settings, ...patch }; if (settings.defaultSourceLang === settings.defaultTargetLang) settings.defaultTargetLang = settings.defaultSourceLang === 'ko' ? 'en' : 'ko'; await AsyncStorage.setItem('settings', JSON.stringify(settings)); set({ settings }); },
  upsertBook: async (book) => { await saveBook(book); set({ books: [book, ...get().books.filter((item) => item.id !== book.id)] }); },
  deleteBook: async (id) => { await removeBook(id); set({ books: get().books.filter((book) => book.id !== id) }); },
  finishOnboarding: async () => { await AsyncStorage.setItem('onboarding', 'done'); set({ onboardingDone: true }); }
}));
