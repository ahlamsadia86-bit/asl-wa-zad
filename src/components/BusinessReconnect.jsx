import CopyText from "./CopyText.jsx";
import { businessLink } from "../data/reconnect.js";
export default function BusinessReconnect({ dialogRef, business, directory, saved, onToggle, storageMessage, onClose }) {
  return <dialog ref={dialogRef} className="evidence-dialog" aria-labelledby="reconnect-title" onClose={onClose}>
    {business && <>
      <div className="evidence-dialog-header"><h3 id="reconnect-title">Reconnect with {directory[business]}</h3><button type="button" autoFocus onClick={() => dialogRef.current.close()}>Close</button></div>
      <p>Keep this business link after your visit. It opens the regional catalogue filtered to this business.</p>
      <button type="button" className="button secondary" aria-pressed={saved.includes(business)} onClick={() => onToggle(business)}>{saved.includes(business) ? "Remove from saved businesses" : "Save business for later"}</button>
      <p className="budget-note">Saved on this browser only. No account or tracking required.</p>
      {storageMessage && <p role="status" className="budget-note">{storageMessage}</p>}
      <CopyText key={business} text={businessLink(business, directory)} label="Copy business link" />
      <div className="final-qr"><img src={`/business-qr/${business}.svg`} alt={`Scannable QR code for ${directory[business]}`} width="192" height="192" /><a href={`/business-qr/${business}.svg`} download={`${business}-asl-wa-zad.svg`}>Download QR code</a></div>
      <p className="budget-note">QR code links to Asl wa Zad, not an official seller page. Ask the business for permission before distributing it on their behalf.</p>
    </>}
  </dialog>;
}
