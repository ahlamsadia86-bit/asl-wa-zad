import { useLanguage } from "../context/Language.jsx";
import CopyText from "./CopyText.jsx";
import { businessLink } from "../data/reconnect.js";

export default function BusinessReconnect({ dialogRef, business, directory, onClose }) {
  const { t } = useLanguage();
  return <dialog ref={dialogRef} className="share-dialog" aria-labelledby="share-title" onClose={onClose}>
    {business && <>
      <div className="dialog-header">
        <h2 id="share-title">{t("Share {name}",{name:directory[business]})}</h2>
        <button type="button" className="button secondary" autoFocus onClick={() => dialogRef.current.close()}>{t("Close")}</button>
      </div>
      <p>{t("Open this business again using its link or QR code.")}</p>
      <CopyText key={business} text={businessLink(business, directory)} label={t("Copy business link")} />
      <div className="qr">
        <img src={`/business-qr/${business}.svg`} alt={t("QR code opening {name} on Asl wa Zad",{name:directory[business]})} width="192" height="192" />
        <a href={`/business-qr/${business}.svg`} download={`${business}-asl-wa-zad.svg`}>{t("Download QR code")}</a>
      </div>
      <small>{t("The QR code opens Asl wa Zad. Ask the seller before publicly distributing it on their behalf.")}</small>
    </>}
  </dialog>;
}
