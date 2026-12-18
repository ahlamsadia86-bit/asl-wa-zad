import { useLanguage } from "../context/Language.jsx";
import { useState } from "react";
export default function CopyText({ text, label, multiline = false }) {
  const { t } = useLanguage();
  const [message, setMessage] = useState("");
  async function copy() { try { await navigator.clipboard.writeText(text); setMessage("Copied. You can paste it into a message."); } catch { setMessage("Automatic copying unavailable. Select and copy the text manually."); } }
  return <div className="final-copy">
    {multiline ? <textarea aria-label={t("{label} text",{label})} readOnly dir="ltr" lang="en" rows={5} value={text} onFocus={e => e.target.select()} /> : <input aria-label={t("{label} text",{label})} readOnly dir="ltr" value={text} onFocus={e => e.target.select()} />}
    <button className="button secondary" type="button" onClick={copy}>{label}</button>
    {message && <p role="status" className="budget-note">{t(message)}</p>}
  </div>;
}
