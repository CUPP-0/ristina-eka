export const VSCODE_SETTINGS_JSON = `{
  "editor.fontFamily": "Consolas, 'Courier New', monospace",
  "editor.fontSize": 8,
  "editor.lineHeight": 8,
  "editor.wordWrap": "off",
  "editor.minimap.enabled": false
}`;

/**
 * File hadiah yang disimpan di folder /public.
 * Jika kamu menaruh file lain di folder /public (misal: public/kado.zip),
 * cukup ubah GIFT_FILE_PATH menjadi '/kado.zip' dan GIFT_DOWNLOAD_FILENAME menjadi 'kado.zip'.
 */
export const GIFT_FILE_PATH = '/hadiah-ulang-tahun.txt';
export const GIFT_DOWNLOAD_FILENAME = 'hadiah-ulang-tahun.txt';

export interface GiftConfig {
  recipientName: string;
  githubRepoUrl: string;
  birthdayNote: string;
}

export const DEFAULT_GIFT_CONFIG: GiftConfig = {
  recipientName: 'Sahabat Terbaik',
  githubRepoUrl: 'https://github.com',
  birthdayNote:
    'Semoga tahun barumu penuh kode yang bersih tanpa bug, tawa yang hangat, dan mimpi-mimpi besar yang terwujud!',
};

export function sanitizeUrl(raw: string): string {
  try {
    const parsed = new URL(raw);
    if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
      return parsed.toString();
    }
  } catch {
    // Fallback below
  }
  return 'https://github.com';
}

export function loadGiftConfig(): GiftConfig {
  if (typeof window === 'undefined') return DEFAULT_GIFT_CONFIG;

  const params = new URLSearchParams(window.location.search);
  const urlName = params.get('to')?.trim();
  const urlRepo = params.get('repo')?.trim();
  const urlNote = params.get('note')?.trim();

  return {
    recipientName: urlName || DEFAULT_GIFT_CONFIG.recipientName,
    githubRepoUrl: sanitizeUrl(urlRepo || DEFAULT_GIFT_CONFIG.githubRepoUrl),
    birthdayNote: urlNote || DEFAULT_GIFT_CONFIG.birthdayNote,
  };
}

export function triggerGiftDownload(): void {
  const anchor = document.createElement('a');
  anchor.href = GIFT_FILE_PATH;
  anchor.download = GIFT_DOWNLOAD_FILENAME;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
}
