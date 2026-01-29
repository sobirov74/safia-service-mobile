// i18n.js
import * as Localization from "expo-localization";
import i18n from "i18next";
import { initReactI18next } from "react-i18next";

// Import your translations
import en from "./locales/en.json";
import ru from "./locales/ru.json";
import uz from "./locales/uz.json";

const resources = {
  en: { translation: en },
  uz: { translation: uz },
  ru: { translation: ru },
};

i18n.use(initReactI18next).init({
  resources,
  lng: Localization?.locale?.split("-")?.[0], // initial language from device
  fallbackLng: "ru",
  interpolation: {
    escapeValue: false,
  },
});

export default i18n;
