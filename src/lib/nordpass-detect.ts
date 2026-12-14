/*
 * NordPass browser-extension detection (experimental).
 *
 * There is no documented public API for saving a password to NordPass from a
 * website: nordpass.com does not publish a `nordpass://` deep link or a
 * content-script bridge that a web page can call. Best-effort detection probes
 * globals that some extensions inject into the page, and is labelled as an
 * experiment — it is not guaranteed to work and must not be treated as a
 * documented path.
 */

export function detectNordPassExtension(): boolean {
  if (typeof window === 'undefined') return false;
  const w: Record<string, unknown> = window as unknown as Record<string, unknown>;
  const candidates = [
    'nordpass',
    'NordPass',
    'nordPass',
    'nordpassExtension',
    'nordpassExtensionObject',
  ];
  for (const name of candidates) {
    const value = w[name];
    if (value && (typeof value === 'object' || typeof value === 'function')) {
      return true;
    }
  }
  return false;
}

/**
 * Experimental: trigger the NordPass browser extension's save capability via
 * a custom protocol URI. Undocumented by NordPass; no guarantee it reaches the
 * extension. Fail-soft: never throws.
 */
export function attemptNordPassSave(password: string, title?: string): void {
  if (typeof window === 'undefined') return;
  const params = new URLSearchParams({ pw: password });
  if (title) params.set('title', title);
  try {
    window.location.href = `nordpass://save?${params.toString()}`;
  } catch {
    /* never throw */
  }
}
