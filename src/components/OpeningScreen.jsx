// Decorative, non-interactive first-render introduction. CSS handles timing.
export default function OpeningScreen() {
  return (
    <div className="az-opening" aria-hidden="true">
      <div className="az-opening-identity">
        <div className="az-opening-emblem">
          <img src="/asl-wa-zad-mark.svg" width="96" height="96" alt="" />
        </div>
        <div className="az-opening-wordmark">
          <span lang="en" dir="ltr">Asl wa Zad</span>
          <span lang="ar" dir="rtl">أصل وزاد</span>
        </div>
      </div>
    </div>
  );
}
