export const VSCODE_SETTINGS_JSON = `{
  "editor.fontFamily": "Consolas, 'Courier New', monospace",
  "editor.fontSize": 8,
  "editor.lineHeight": 8,
  "editor.wordWrap": "off",
  "editor.minimap.enabled": false
}`;

export interface GiftConfig {
  recipientName: string;
  githubRepoUrl: string;
  birthdayNote: string;
}

const STORAGE_KEY = 'birthday_gift_config_v1';

export const DEFAULT_GIFT_CONFIG: GiftConfig = {
  recipientName: 'Sahabat Terbaik',
  githubRepoUrl: 'https://github.com',
  birthdayNote:
    'Semoga tahun barumu penuh kode yang bersih tanpa bug, tawa yang hangat, dan mimpi-mimpi besar yang terwujud!',
};

export function loadGiftConfig(): GiftConfig {
  if (typeof window === 'undefined') return DEFAULT_GIFT_CONFIG;

  const params = new URLSearchParams(window.location.search);
  const urlName = params.get('to')?.trim();
  const urlRepo = params.get('repo')?.trim();
  const urlNote = params.get('note')?.trim();

  let stored: Partial<GiftConfig> = {};
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      stored = JSON.parse(raw) as Partial<GiftConfig>;
    }
  } catch {
    stored = {};
  }

  return {
    recipientName: urlName || stored.recipientName || DEFAULT_GIFT_CONFIG.recipientName,
    githubRepoUrl: sanitizeUrl(urlRepo || stored.githubRepoUrl || DEFAULT_GIFT_CONFIG.githubRepoUrl),
    birthdayNote: urlNote || stored.birthdayNote || DEFAULT_GIFT_CONFIG.birthdayNote,
  };
}

export function saveGiftConfig(config: GiftConfig): GiftConfig {
  const clean: GiftConfig = {
    recipientName: config.recipientName.trim() || DEFAULT_GIFT_CONFIG.recipientName,
    githubRepoUrl: sanitizeUrl(config.githubRepoUrl.trim() || DEFAULT_GIFT_CONFIG.githubRepoUrl),
    birthdayNote: config.birthdayNote.trim() || DEFAULT_GIFT_CONFIG.birthdayNote,
  };
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(clean));
  } catch {
    // Ignore storage quota errors
  }
  return clean;
}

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

export function buildBirthdayGiftFileContent(config: GiftConfig): string {
  const safeName = config.recipientName.toUpperCase();
  return [
    '================================================================================',
    '  BUKA FILE INI DI VS CODE SETELAH MENGIKUTI KONFIGURASI SETTINGS.JSON TADI!    ',
    '  (editor.fontSize: 8 | editor.lineHeight: 8 | editor.wordWrap: "off")         ',
    '================================================================================',
    '',
    '                             *     *     *     *                                ',
    '                            ( )   ( )   ( )   ( )                               ',
    '                             |     |     |     |                                ',
    '                           __|_____|_____|_____|__                              ',
    '                          |  ~  *  ~  *  ~  *  ~  |                             ',
    '                          |_______________________|                             ',
    '                        __|  HAPPY BIRTHDAY TO    |__                           ',
    `                       |   ${safeName.padEnd(23, ' ').slice(0, 23)}  |                          `,
    '                       |   ~   ~   ~   ~   ~   ~   |                            ',
    '                     __|___________________________|__                          ',
    '                    |   *     *     *     *     *     |                         ',
    '                    |   SEMOGA PANJANG UMUR & BAHAGIA |                         ',
    '                    |_________________________________|                         ',
    '',
    '  _   _    _    ____  ____ __   __  ____  ___ ____ _____ _   _ ____    _ __   __',
    ' | | | |  / \\  |  _ \\|  _ \\\\ \\ / / | __ )|_ _|  _ \\_   _| | | |  _ \\  / \\\\ \\ / /',
    ' | |_| | / _ \\ | |_) | |_) |\\ V /  |  _ \\ | || |_) || | | |_| | | | |/ _ \\\\ V / ',
    ' |  _  |/ ___ \\|  __/|  __/  | |   | |_) || ||  _ < | | |  _  | |_| / ___ \\| |  ',
    ' |_| |_/_/   \\_\\_|   |_|     |_|   |____/|___|_| \\_\\|_| |_| |_|____/_/   \\_\\_|  ',
    '',
    '--------------------------------------------------------------------------------',
    `  Untuk   : ${config.recipientName}`,
    `  Pesan   : ${config.birthdayNote}`,
    `  Repo    : ${config.githubRepoUrl}`,
    '--------------------------------------------------------------------------------',
    '',
    '  Terima kasih sudah membuka hadiah ini sampai selesai!',
    '  Jangan lupa cek link repositori GitHub di halaman hadiahnya juga ya!',
    '================================================================================',
    '',
  ].join('\n');
}

export function triggerGiftDownload(config: GiftConfig): void {
  const content = buildBirthdayGiftFileContent(config);
  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = 'hadiah-ulang-tahun.txt';
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
