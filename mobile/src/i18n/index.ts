import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import * as Localization from "expo-localization";

import fr from "./fr.json";

const resources = {
  fr: { translation: fr },
};

const locale = Localization.getLocales()?.[0]?.languageCode ?? "fr";

i18n.use(initReactI18next).init({
  resources,
  lng: locale,
  fallbackLng: "fr",
  interpolation: { escapeValue: false },
});

export default i18n;
