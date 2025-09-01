import { create } from 'zustand';

interface LanguageState {
  language: 'en' | 'ko';
  setLanguage: (lang: 'en' | 'ko') => void;
  toggleLanguage: () => void;
}

export const useLanguage = create<LanguageState>((set, get) => ({
  language: 'en',
  setLanguage: (lang) => set({ language: lang }),
  toggleLanguage: () => set({ language: get().language === 'en' ? 'ko' : 'en' }),
}));