import { useLanguage } from "../context/Language.jsx";
export default function Footer() {
  const { t } = useLanguage();
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div>
          <h2><bdi lang="en">Asl wa Zad</bdi> | <bdi lang="ar">أصل وزاد</bdi></h2>
          <p>{t("Know the origin. Support the community.")}</p>
          <details className="footer-privacy">
            <summary>{t("Privacy and your saved businesses")}</summary>
            <p>{t("Saved businesses and your language preference are stored on this browser. Remove saved businesses here or clear this site's browser storage.")}</p>
            <p>{t("Asl wa Zad has no customer account, payment or checkout. Seller links open third-party websites with their own privacy and purchasing terms.")}</p>
          </details>
        </div>

        <div>
          <p>{t("Tatweer Hackathon 2026 — Edition 2")}</p>
          <p>{t("Community Track · Al Dhafra, UAE")}</p>

          <a
            href="https://github.com/ahlamsadia86-bit/asl-wa-zad"
            target="_blank"
            rel="noopener noreferrer"
          >
            {t("View open-source project")}
          </a>
          <p><a href="https://github.com/ahlamsadia86-bit/asl-wa-zad/issues/new?title=Business%20listing%20correction" target="_blank" rel="noopener noreferrer">{t("Correct or remove a listing")}</a></p>
          <small>{t("Public GitHub form (sign-in required). Share public listing details only, not personal information.")}</small>
        </div>
      </div>
    </footer>
  );
}
