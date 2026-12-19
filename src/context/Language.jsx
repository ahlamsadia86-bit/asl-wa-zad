import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { localeDirection, normalizeLocale, translate } from "../data/locale.js";

const KEY = "asl-wa-zad.language";
const LanguageContext = createContext(null);

export function LanguageProvider({children}) {
  const [locale, setLocale] = useState(() => {
    try { return normalizeLocale(localStorage.getItem(KEY)); } catch { return "en"; }
  });
  function changeLocale(value) { setLocale(normalizeLocale(value)); }
  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = localeDirection(locale);
    try { localStorage.setItem(KEY, locale); } catch { /* Language remains available in this session. */ }
  }, [locale]);
  const value = useMemo(() => ({
    locale, changeLocale, t: (key, vars) => translate(locale, key, vars),
  }), [locale]);
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  return useContext(LanguageContext);
}
