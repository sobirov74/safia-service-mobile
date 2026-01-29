import i18n from "@/i18n";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { DefaultTheme } from "@react-navigation/native";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

export type Languages = "ru" | "uz";

interface LangState {
  lang: Languages;
  toggleLang: (v: Languages) => void;
}

export const useLangStore = create<LangState>()(
  persist(
    (set) => ({
      lang: "ru",
      theme: DefaultTheme,
      toggleLang: (lang: Languages) => {
        i18n.changeLanguage(lang);
        set({ lang });
      },
    }),
    {
      name: "lang-storage",
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
