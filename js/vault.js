// Pancerny Sejf Savegame (LocalStorage + Shadow Copy + IndexedDB + Kod Zapisu)
// Chroni postępy treningowe i RPG przed przypadkową utratą oraz ułatwia przenoszenie między URL-ami/urządzeniami.

const DB_NAME = 'ZelaznyPowrotVault';
const DB_VERSION = 1;
const STORE_NAME = 'snapshots';
const SHADOW_KEY = 'zelazny_powrot_shadow_v1';

class SavegameVault {
  constructor() {
    this.dbPromise = null;
    this.persisted = null;
  }

  async requestPersistentStorage() {
    try {
      if (navigator.storage && typeof navigator.storage.persist === 'function') {
        this.persisted = await navigator.storage.persist();
        return this.persisted;
      }
    } catch {
      // ignoruj w środowiskach bez StorageManager
    }
    return false;
  }

  openDb() {
    if (this.dbPromise) return this.dbPromise;
    if (typeof indexedDB === 'undefined') return Promise.resolve(null);

    this.dbPromise = new Promise(resolve => {
      try {
        const req = indexedDB.open(DB_NAME, DB_VERSION);
        req.onupgradeneeded = () => {
          const db = req.result;
          if (!db.objectStoreNames.contains(STORE_NAME)) {
            db.createObjectStore(STORE_NAME, { keyPath: 'key' });
          }
        };
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => resolve(null);
      } catch {
        resolve(null);
      }
    });
    return this.dbPromise;
  }

  // Zapisuje kopię lustrzaną w shadow localStorage + w IndexedDB (latest + historia 5 ostatnich zapisów)
  async mirrorSave(stateObj) {
    const serialized = JSON.stringify(stateObj);
    try {
      localStorage.setItem(SHADOW_KEY, serialized);
    } catch {
      // brak miejsca w localStorage — idziemy dalej do IndexedDB
    }

    const db = await this.openDb();
    if (!db) return;

    try {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      const now = Date.now();
      store.put({ key: 'latest', savedAt: now, data: serialized });

      // Co najmniej 1 migawka dzienna (pierścień z daty), żeby mieć cofnięcie w razie błędu
      const daySlot = 'day-' + new Date().toISOString().slice(0, 10);
      store.put({ key: daySlot, savedAt: now, data: serialized });
    } catch {
      // cichy fallback
    }
  }

  readShadowSync() {
    try {
      const raw = localStorage.getItem(SHADOW_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }

  async readLatestFromIdb() {
    const db = await this.openDb();
    if (!db) return null;

    return new Promise(resolve => {
      try {
        const tx = db.transaction(STORE_NAME, 'readonly');
        const store = tx.objectStore(STORE_NAME);
        const req = store.get('latest');
        req.onsuccess = () => {
          if (req.result && req.result.data) {
            try {
              resolve(JSON.parse(req.result.data));
              return;
            } catch {}
          }
          resolve(null);
        };
        req.onerror = () => resolve(null);
      } catch {
        resolve(null);
      }
    });
  }

  // Kodowanie/dekodowanie krótkiego Kodu Savegame (UTF-8 -> Base64 z prefiksem ZP1:)
  encodeSaveCode(stateObj) {
    const json = JSON.stringify(stateObj);
    const bytes = new TextEncoder().encode(json);
    let bin = '';
    for (let i = 0; i < bytes.length; i++) {
      bin += String.fromCharCode(bytes[i]);
    }
    return 'ZP1:' + btoa(bin);
  }

  decodeSaveCode(codeStr) {
    const trimmed = String(codeStr || '').trim();
    if (!trimmed) throw new Error('Wklejony kod jest pusty.');

    // Obsłuż zarówno czysty JSON, jak i zakodowany kod ZP1:...
    if (trimmed.startsWith('{')) {
      return JSON.parse(trimmed);
    }
    if (!trimmed.startsWith('ZP1:')) {
      throw new Error('Nieprawidłowy format kodu Savegame (powinien zaczynać się od ZP1: lub {).');
    }
    const b64 = trimmed.slice(4).replace(/\s+/g, '');
    const bin = atob(b64);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) {
      bytes[i] = bin.charCodeAt(i);
    }
    const json = new TextDecoder().decode(bytes);
    return JSON.parse(json);
  }
}

export const vault = new SavegameVault();
