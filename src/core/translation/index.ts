import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import * as Localization from "expo-localization";

import en from "./locales/en.json";
import pt from "./locales/pt.json";

const resources = {
    en: { translation: en },
    pt: { translation: pt },
};

const locales = Localization.getLocales();
const languageTag = locales.length > 0 ? String(locales[0].languageCode) : "pt";

i18n
    .use(initReactI18next)
    .init({
        resources,
        lng: languageTag,
        fallbackLng: "pt",
        interpolation: {
            escapeValue: false,
        },
    });

export default i18n;
