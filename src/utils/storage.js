import { DEFAULT_PORTFOLIO_DATA } from '../data/defaultPortfolio';

const DATA_KEY = 'karthik_portfolio_cms_v1';
const AUTH_HASH_KEY = 'karthik_portfolio_admin_hash_v1';
const AUTH_SESSION_KEY = 'karthik_portfolio_admin_session_v1';
const DEFAULT_ADMIN_PASSWORD = import.meta.env.VITE_ADMIN_PASSWORD || 'karthik@admin2026';

// IndexedDB for storing uploaded Resume PDFs (avoids localStorage 5MB limit)
const DB_NAME = 'karthik_portfolio_assets_db';
const STORE_NAME = 'files';
const RESUME_RECORD_ID = 'custom_resume_pdf';

function openAssetsDB() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, 1);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

export async function saveCustomResumePdf(file) {
  const buffer = await file.arrayBuffer();
  const db = await openAssetsDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    tx.objectStore(STORE_NAME).put(
      {
        name: file.name,
        type: file.type || 'application/pdf',
        size: file.size,
        updatedAt: new Date().toISOString(),
        buffer,
      },
      RESUME_RECORD_ID
    );
    tx.oncomplete = () => resolve(true);
    tx.onerror = () => reject(tx.error);
  });
}

export async function loadCustomResumeMeta() {
  try {
    const db = await openAssetsDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const req = tx.objectStore(STORE_NAME).get(RESUME_RECORD_ID);
      req.onsuccess = () => {
        const record = req.result;
        if (!record) return resolve(null);
        const blob = new Blob([record.buffer], { type: record.type || 'application/pdf' });
        const url = URL.createObjectURL(blob);
        resolve({
          name: record.name,
          size: record.size,
          updatedAt: record.updatedAt,
          url,
        });
      };
      req.onerror = () => reject(req.error);
    });
  } catch {
    return null;
  }
}

export async function clearCustomResumePdf() {
  const db = await openAssetsDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    tx.objectStore(STORE_NAME).delete(RESUME_RECORD_ID);
    tx.oncomplete = () => resolve(true);
    tx.onerror = () => reject(tx.error);
  });
}

export function loadPortfolioData() {
  try {
    const raw = localStorage.getItem(DATA_KEY);
    if (!raw) return structuredClone(DEFAULT_PORTFOLIO_DATA);
    const parsed = JSON.parse(raw);
    return {
      ...structuredClone(DEFAULT_PORTFOLIO_DATA),
      ...parsed,
      meta: { ...DEFAULT_PORTFOLIO_DATA.meta, ...(parsed.meta || {}) },
      profile: { ...DEFAULT_PORTFOLIO_DATA.profile, ...(parsed.profile || {}) },
      futurePlan: { ...DEFAULT_PORTFOLIO_DATA.futurePlan, ...(parsed.futurePlan || {}) },
    };
  } catch {
    return structuredClone(DEFAULT_PORTFOLIO_DATA);
  }
}

export function savePortfolioData(data) {
  const stamped = {
    ...data,
    meta: {
      ...data.meta,
      lastUpdated: new Date().toLocaleDateString('en-US', { month: 'short', year: 'numeric' }),
    },
  };
  localStorage.setItem(DATA_KEY, JSON.stringify(stamped));
  window.dispatchEvent(new CustomEvent('portfolio-data-updated', { detail: stamped }));
  return stamped;
}

export function resetPortfolioData() {
  localStorage.removeItem(DATA_KEY);
  const fresh = structuredClone(DEFAULT_PORTFOLIO_DATA);
  window.dispatchEvent(new CustomEvent('portfolio-data-updated', { detail: fresh }));
  return fresh;
}

export async function sha256(text) {
  if (crypto && crypto.subtle) {
    const data = new TextEncoder().encode(text);
    const hashBuffer = await crypto.subtle.digest('SHA-256', data);
    return Array.from(new Uint8Array(hashBuffer))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
  }
  // Minimal fallback for non-secure contexts
  let hash = 0;
  for (let i = 0; i < text.length; i += 1) {
    hash = (hash << 5) - hash + text.charCodeAt(i);
    hash |= 0;
  }
  return `fb_${Math.abs(hash)}`;
}

export async function verifyAdminPassword(input) {
  const savedHash = localStorage.getItem(AUTH_HASH_KEY);
  const inputHash = await sha256(`karthik_salt_v1::${input}`);
  if (savedHash) return inputHash === savedHash;
  const defaultHash = await sha256(`karthik_salt_v1::${DEFAULT_ADMIN_PASSWORD}`);
  return inputHash === defaultHash;
}

export async function updateAdminPassword(newPassword) {
  const hash = await sha256(`karthik_salt_v1::${newPassword}`);
  localStorage.setItem(AUTH_HASH_KEY, hash);
  return true;
}

export function isAdminAuthenticated() {
  return sessionStorage.getItem(AUTH_SESSION_KEY) === 'active';
}

export function setAdminAuthenticated(val) {
  if (val) sessionStorage.setItem(AUTH_SESSION_KEY, 'active');
  else sessionStorage.removeItem(AUTH_SESSION_KEY);
}

export function isUsingDefaultPassword() {
  return !localStorage.getItem(AUTH_HASH_KEY);
}

export function getDefaultPasswordHint() {
  return import.meta.env.VITE_ADMIN_PASSWORD ? '(Configured via VITE_ADMIN_PASSWORD)' : DEFAULT_ADMIN_PASSWORD;
}

export function downloadJsonBackup(data) {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `karthik-portfolio-backup-${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  URL.revokeObjectURL(url);
}
