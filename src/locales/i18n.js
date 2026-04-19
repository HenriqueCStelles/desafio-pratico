import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import en_us from "./en_us.json";
import en_gb from "./en_gb.json";
import pt_br from "./pt_br.json";
import es from "./es.json";

i18n.use(initReactI18next).init({
  lng: "pt_br",
  resources: {
    en_us: en_us,
    en_gb: en_gb,
    pt_br: pt_br,
    es: es,
  },
  react: {
    useSuspense: false,
  },
  interpolation: {
    escapeValue: false,
  },
});

export default i18n;
