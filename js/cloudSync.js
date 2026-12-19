// Prywatna synchronizacja Savegame z GitHubem (100% za darmo, bez własnego serwera!)
// Token zapisywany jest WYŁĄCZNIE lokalnie na iPhonie użytkownika (nigdy w pliku savegame.json ani w publicznym kodzie).

const SYNC_CFG_KEY = 'sc_github_sync_cfg_v1';

function utf8ToBase64(str) {
  const bytes = new TextEncoder().encode(str);
  let bin = '';
  for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
  return btoa(bin);
}

function base64ToUtf8(b64) {
  const clean = String(b64 || '').replace(/\s+/g, '');
  const bin = atob(clean);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return new TextDecoder().decode(bytes);
}

class CloudSync {
  constructor() {
    this.config = this.loadConfig();
    this.isSyncing = false;
  }

  loadConfig() {
    const defaults = {
      enabled: false,
      owner: 'rlysakowski',
      repo: 'strong-comeback-save',
      filePath: 'savegame.json',
      token: '',
      lastSyncAt: null,
      lastError: null
    };
    try {
      const raw = localStorage.getItem(SYNC_CFG_KEY);
      if (!raw) return defaults;
      return { ...defaults, ...JSON.parse(raw) };
    } catch {
      return defaults;
    }
  }

  saveConfig(patch) {
    this.config = { ...this.config, ...patch };
    try {
      localStorage.setItem(SYNC_CFG_KEY, JSON.stringify(this.config));
    } catch {}
    return this.config;
  }

  isConfigured() {
    return Boolean(this.config.enabled && this.config.owner && this.config.repo && this.config.token);
  }

  getApiUrl() {
    const { owner, repo, filePath } = this.config;
    return `https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/contents/${filePath}`;
  }

  headers() {
    return {
      'Accept': 'application/vnd.github+json',
      'Authorization': `Bearer ${this.config.token.trim()}`,
      'Content-Type': 'application/json',
      'X-GitHub-Api-Version': '2022-11-28'
    };
  }

  async testConnection() {
    const { owner, repo, token } = this.config;
    if (!owner || !repo || !token) {
      throw new Error('Wpisz nazwę prywatnego repozytorium i token GitHub.');
    }
    const res = await fetch(`https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}`, {
      headers: this.headers(),
      cache: 'no-store'
    });
    if (res.status === 404) {
      throw new Error(`Nie znaleziono repozytorium ${owner}/${repo}. Utwórz najpierw prywatne repozytorium o tej nazwie na GitHubie.`);
    }
    if (res.status === 401 || res.status === 403) {
      throw new Error('Token GitHub odrzucony — sprawdź czy ma uprawnienie „repo” i czy nie ma spacji.');
    }
    if (!res.ok) {
      throw new Error(`Błąd GitHub API (${res.status}).`);
    }
    const data = await res.json();
    return { privateRepo: Boolean(data.private), fullName: data.full_name };
  }

  async fetchRemoteSha() {
    const res = await fetch(this.getApiUrl(), {
      headers: this.headers(),
      cache: 'no-store'
    });
    if (res.status === 404) return null;
    if (!res.ok) throw new Error(`Nie udało się sprawdzić pliku w chmurze (${res.status}).`);
    const data = await res.json();
    return data.sha || null;
  }

  async pushSavegame(stateObj, reason = 'auto-sync') {
    if (!this.isConfigured()) return { skipped: true };
    if (this.isSyncing) return { skipped: true };
    this.isSyncing = true;
    try {
      const payload = {
        ...stateObj,
        syncedAt: new Date().toISOString()
      };
      const contentB64 = utf8ToBase64(JSON.stringify(payload, null, 2));

      const attemptPut = async () => {
        const sha = await this.fetchRemoteSha();
        const body = {
          message: `Savegame sync (${reason}) — ${new Date().toISOString().slice(0, 16).replace('T', ' ')}`,
          content: contentB64
        };
        if (sha) body.sha = sha;
        return fetch(this.getApiUrl(), {
          method: 'PUT',
          headers: this.headers(),
          body: JSON.stringify(body)
        });
      };

      let res = await attemptPut();
      if (res.status === 409) {
        // Konflikt SHA — powtórz raz ze świeżym SHA
        res = await attemptPut();
      }
      if (!res.ok) {
        const errBody = await res.text().catch(() => '');
        throw new Error(`Błąd zapisu do GitHub (${res.status}): ${errBody.slice(0, 120)}`);
      }
      const nowIso = new Date().toISOString();
      this.saveConfig({ lastSyncAt: nowIso, lastError: null });
      return { ok: true, syncedAt: nowIso };
    } catch (err) {
      this.saveConfig({ lastError: err.message });
      throw err;
    } finally {
      this.isSyncing = false;
    }
  }

  async pullSavegame() {
    if (!this.config.owner || !this.config.repo || !this.config.token) {
      throw new Error('Skonfiguruj najpierw token i repozytorium GitHub.');
    }
    const res = await fetch(this.getApiUrl(), {
      headers: this.headers(),
      cache: 'no-store'
    });
    if (res.status === 404) {
      throw new Error('W tym repozytorium nie ma jeszcze zapisanego pliku savegame.json.');
    }
    if (!res.ok) {
      throw new Error(`Błąd pobierania z GitHub (${res.status}).`);
    }
    const data = await res.json();
    const rawJson = base64ToUtf8(data.content || '');
    const parsed = JSON.parse(rawJson);
    this.saveConfig({ lastSyncAt: new Date().toISOString(), lastError: null });
    return parsed;
  }
}

export const cloudSync = new CloudSync();
