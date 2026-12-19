import { useLanguage } from "../context/Language.jsx";
export default function Header({ page, savedCount }) {
  const { t, locale, changeLocale } = useLanguage();
  const links = [
    ["catalogue", t("Shop")],
    ["optimizer", t("Plan a basket")],
    ["saved", t("Saved ({count})",{count:savedCount})],
    ["simulation", t("Simulation")],
  ];
  const active = ["home", "business"].includes(page) ? "catalogue" : page;
  return (
    <header className="site-header">
      <div className="container header-inner">
        <a href="/#home" className="brand" aria-label={t("Asl wa Zad home")}>
          <img className="brand-mark" src="/asl-wa-zad-mark.svg" width="48" height="48" alt="" />
          <span className="brand-wordmark">
            <span lang="en" dir="ltr" className="brand-english">Asl wa Zad</span>
            <span lang="ar" dir="rtl" className="brand-arabic">أصل وزاد</span>
          </span>
        </a>
        <nav aria-label={t("Main navigation")} className="navigation">
          {links.map(([key, label]) => (
            <a key={key} href={`/#${key}`} aria-current={active === key ? "page" : undefined}>{label}</a>
          ))}
        </nav>
        <button className="button language-switch" type="button" lang={locale === "ar" ? "en" : "ar"} dir={locale === "ar" ? "ltr" : "rtl"} onClick={() => changeLocale(locale === "ar" ? "en" : "ar")}>{locale === "ar" ? "English" : "العربية"}</button>
      </div>
    </header>
  );
}
