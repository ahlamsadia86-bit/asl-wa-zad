import { useState } from "react";
export default function CopyText({ text, label, multiline = false }) {
  const [message, setMessage] = useState("");
  async function copy() { try { await navigator.clipboard.writeText(text); setMessage("Copied. You can paste it into a message."); } catch { setMessage("Automatic copying unavailable. Select and copy the text manually."); } }
  return <div className="final-copy">
    {multiline ? <textarea aria-label={label + " text"} readOnly rows={5} value={text} onFocus={e => e.target.select()} /> : <input aria-label={label + " text"} readOnly value={text} onFocus={e => e.target.select()} />}
    <button className="button secondary" type="button" onClick={copy}>{label}</button>
    {message && <p role="status" className="budget-note">{message}</p>}
  </div>;
}
