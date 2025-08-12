// import i18n from "i18next";
// import { initReactI18next } from "react-i18next";
// import LanguageDetector from "i18next-browser-languagedetector";
// import axios from "axios";

// // Initial setup
// i18n
//   .use(LanguageDetector)
//   .use(initReactI18next)
//   .init({
//     ns: ["translate"],
//     fallbackLng: localStorage.getItem("i18nextLng") || "ru",
//     supportedLngs: ["en", "kz", "ru"],
//     debug: true,
//     interpolation: {
//       escapeValue: false, // React already escapes
//     },
//     detection: {  
//       order: [
//         "querystring",
//         "cookie",
//         "localStorage",
//         "navigator",
//         "htmlTag",
//         "path",
//         "subdomain",
//       ],
//       caches: ["localStorage", "cookie"],
//     },
//   });

// // Load from public folder
// const loadLocalTranslations = async (language: string) => {
//   try {
//     const response = await axios.get(`/locales/${language}/translate.json`);
//     const translations = response.data;
//     i18n.addResourceBundle(language, "translate", translations, true, true);
//     i18n.changeLanguage(language);
//   } catch (error) {
//     console.error("Error loading local translations:", error);
//   }
// };

// // Exported to be used in app entry point
// export const fetchTranslations = async (language: string = "en") => {
//   localStorage.setItem("i18nextLng", language); // Cache selected language
//   console.log(language,":>>languageu8y7ugh")
//   await loadLocalTranslations(language);
// };

// export default i18n;

// src/i18n.js
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
// Import your translation files


i18n
  .use(LanguageDetector) // Detects user language
  .use(initReactI18next) // Passes i18n down to react-i18next
  .init({
    resources: {
  
    },
    fallbackLng: 'en',
    debug: false,
    interpolation: {
      escapeValue: false, // React already escapes
    },
  });
export default i18n;