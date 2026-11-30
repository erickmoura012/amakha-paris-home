// Leitura e escrita seguras no localStorage (modo anônimo e cotas cheias não quebram a página).

export function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function writeJson(key: string, value: unknown): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // sem armazenamento disponível: a sessão segue só em memória
  }
}
