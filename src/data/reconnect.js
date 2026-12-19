export const STORAGE_KEY = "asl-wa-zad.saved-businesses.v1";
export const PUBLIC_ORIGIN = "https://asl-wa-zad.vercel.app";

export function businessKey(name) {
  return String(name ?? "").trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

export function businessDirectory(products) {
  const entries = products
    .filter(product => product.reviewStatus === "conditional")
    .map(product => [businessKey(product.sellerName), product.sellerName])
    .filter(([key]) => key);
  return Object.fromEntries(entries);
}

export function businessFromSearch(search, directory) {
  const key = new URLSearchParams(search).get("business");
  return key && Object.hasOwn(directory, key) ? key : "";
}

// Canonical path shared by internal navigation, copied links and QR destinations.
export function businessPath(key, directory) {
  if (!Object.hasOwn(directory, key)) throw new Error("Unknown business");
  return `/?business=${encodeURIComponent(key)}#catalogue`;
}

export function businessLink(key, directory) {
  return PUBLIC_ORIGIN + businessPath(key, directory);
}

export function readSaved(raw, directory) {
  try {
    const parsed = JSON.parse(raw ?? "[]");
    if (!Array.isArray(parsed)) return [];
    return [...new Set(parsed.filter(key => typeof key === "string" && Object.hasOwn(directory, key)))];
  } catch {
    return [];
  }
}

export function toggleSaved(saved, key, directory) {
  if (!Object.hasOwn(directory, key)) return saved;
  return saved.includes(key) ? saved.filter(item => item !== key) : [...saved, key];
}

export function sellerEnquiry(seller, lines) {
  const items = lines.map(line => `- ${line.name} × ${line.quantity}${line.weight ? ` (${line.weight}g per pack)` : ""}`);
  return [
    `Hello ${seller}, I found your business through Asl wa Zad. Could you please confirm current prices, availability and pack sizes for:`,
    ...items,
    "Please confirm delivery or pickup options, fees, minimum order and final total. Thank you.",
  ].join("\n");
}
