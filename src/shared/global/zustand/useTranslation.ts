import { create } from "zustand";
import AsyncStorage from "@react-native-async-storage/async-storage";
import i18n from "i18next";

type LanguageState = {
  language: string;
  setLanguage: (lang: string) => void;
};

export const useLanguage = create<LanguageState>((set) => ({
  language: i18n.language,
  setLanguage: (lang) => {
    i18n.changeLanguage(lang);
    AsyncStorage.setItem("language", lang);
    set({ language: lang });
  },
}));

// Load stored language on startup
AsyncStorage.getItem("language").then((lang) => {
  if (lang) {
    i18n.changeLanguage(lang);
  }
});
