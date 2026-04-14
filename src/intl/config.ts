import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import { en_US } from "./en_US";
import { pt_BR } from "./pt_BR";
import { es_ES } from "./es_ES";

i18n.use(initReactI18next).init({
  resources: {
    en: {
      translation: en_US,
    },
    pt_BR: {
      translation: pt_BR,
    },
    es: {
      translation: es_ES,
    },
  },
  lng: "en",

  interpolation: {
    escapeValue: false,
  },
});

export default i18n;
