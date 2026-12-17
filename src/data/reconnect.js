export const STORAGE_KEY = 'asl-wa-zad.saved-businesses.v1';
export const PUBLIC_ORIGIN = 'https://asl-wa-zad.vercel.app';
export function businessKey(name) { return String(name ?? '').trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }
export function businessDirectory(products) { return Object.fromEntries(products.filter(p => p.reviewStatus === 'conditional' && businessKey(p.sellerName)).map(p => [businessKey(p.sellerName), p.sellerName])); }
export function businessFromSearch(search, directory) { const key = new URLSearchParams(search).get('business'); return key && Object.hasOwn(directory, key) ? key : ''; }
export function businessLink(key, directory) { if (!Object.hasOwn(directory, key)) throw new Error('Unknown business'); return `${PUBLIC_ORIGIN}/?business=${encodeURIComponent(key)}#catalogue`; }
export function readSaved(raw, directory) { try { const parsed = JSON.parse(raw ?? '[]'); return Array.isArray(parsed) ? [...new Set(parsed.filter(k => typeof k === 'string' && Object.hasOwn(directory, k)))] : []; } catch { return []; } }
export function toggleSaved(saved, key, directory) { if (!Object.hasOwn(directory, key)) return saved; return saved.includes(key) ? saved.filter(k => k !== key) : [...saved, key]; }
export function sellerEnquiry(seller, lines) { return `Hello ${seller}, I found your business through Asl wa Zad. Could you please confirm current prices, availability and pack sizes for:\n${lines.map(l => `- ${l.name} × ${l.quantity}${l.weight ? ` (${l.weight}g per pack)` : ''}`).join('\n')}\nPlease confirm delivery or pickup options, fees, minimum order and final total. Thank you.`; }
