import { Check, Copy, MousePointerClick, RotateCcw, Sparkles } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { useEffect, useState } from 'react';
import { VSCODE_SETTINGS_JSON } from '../utils/giftPayload';

interface IllustrationProps {
  isActive: boolean;
  onInteractSound: () => void;
}

/* Slide 1: Buka VS Code */
export function VsCodeMascotVisual({ isActive, onInteractSound }: IllustrationProps) {
  const [winked, setWinked] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const handleWave = () => {
    onInteractSound();
    setWinked(true);
    setTimeout(() => setWinked(false), 750);
  };

  return (
    <div className="flex flex-col items-center">
      <motion.button
        type="button"
        onClick={handleWave}
        aria-label="Sapa jendela VS Code"
        animate={
          isActive && !shouldReduceMotion
            ? { y: [0, -7, 0], rotate: winked ? [0, -3, 3, 0] : 0 }
            : undefined
        }
        transition={{
          y: { duration: 3.2, repeat: Infinity, ease: 'easeInOut' },
          rotate: { duration: 0.45 },
        }}
        whileHover={shouldReduceMotion ? undefined : { scale: 1.03 }}
        whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
        className="w-full max-w-[340px] cursor-pointer rounded-3xl border-2 border-[#2B213A] bg-[#E8F4FF] p-5 text-left shadow-[0_8px_0_#2B213A] focus:outline-none focus-visible:ring-4 focus-visible:ring-[#FF8FAB]"
      >
        {/* Window Top Bar */}
        <div className="mb-4 flex items-center justify-between border-b-2 border-[#2B213A]/15 pb-3">
          <div className="flex items-center gap-2">
            <span className="h-3.5 w-3.5 rounded-full border-2 border-[#2B213A] bg-[#FF8FAB]" />
            <span className="h-3.5 w-3.5 rounded-full border-2 border-[#2B213A] bg-[#FFD166]" />
            <span className="h-3.5 w-3.5 rounded-full border-2 border-[#2B213A] bg-[#A0E7E5]" />
          </div>
          <span className="font-mono text-xs font-semibold text-[#5C4E70]">Visual Studio Code</span>
        </div>

        {/* Cute Editor Character */}
        <div className="flex flex-col items-center rounded-2xl border-2 border-[#2B213A] bg-white px-6 py-7">
          <svg width="104" height="84" viewBox="0 0 104 84" fill="none">
            {/* VS Code pastel ribbon logo shape */}
            <path
              d="M72 10L90 19V65L72 74L32 48L18 59L10 54L24 42L10 30L18 25L32 36L72 10Z"
              fill="#90CAF9"
              stroke="#2B213A"
              strokeWidth="3.5"
              strokeLinejoin="round"
            />
            <path
              d="M72 10V74L90 65V19L72 10Z"
              fill="#64B5F6"
              stroke="#2B213A"
              strokeWidth="3.5"
              strokeLinejoin="round"
            />
            {/* Kawaii Eyes */}
            {winked ? (
              <path
                d="M52 38C54 35 58 35 60 38"
                stroke="#2B213A"
                strokeWidth="3"
                strokeLinecap="round"
              />
            ) : (
              <circle cx="56" cy="37" r="3.2" fill="#2B213A" />
            )}
            <circle cx="72" cy="37" r="3.2" fill="#2B213A" />
            <path
              d="M61 45C63 48 66 48 68 45"
              stroke="#2B213A"
              strokeWidth="2.8"
              strokeLinecap="round"
            />
          </svg>
          <p className="mt-3 text-center text-sm font-semibold text-[#2B213A]">
            {winked ? 'Hai! Ayo kita mulai!' : 'Klik aku untuk menyapa'}
          </p>
        </div>
      </motion.button>
    </div>
  );
}

/* Slide 2: Tekan Ctrl + Shift + P */
export function ShortcutKeysVisual({ isActive, onInteractSound }: IllustrationProps) {
  const [pressed, setPressed] = useState(false);

  useEffect(() => {
    if (!isActive) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === 'p') {
        e.preventDefault();
        onInteractSound();
        setPressed(true);
        setTimeout(() => setPressed(false), 1100);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isActive, onInteractSound]);

  const triggerPress = () => {
    onInteractSound();
    setPressed(true);
    setTimeout(() => setPressed(false), 1100);
  };

  const keys = [
    { label: 'Ctrl', bg: 'bg-[#FFD6E4]' },
    { label: 'Shift', bg: 'bg-[#FFF0B5]' },
    { label: 'P', bg: 'bg-[#A0E7E5]' },
  ];

  return (
    <div className="flex w-full max-w-[380px] flex-col items-center rounded-3xl border-2 border-[#2B213A] bg-[#F6EEFF] p-6 shadow-[0_8px_0_#2B213A]">
      <div className="flex flex-wrap items-center justify-center gap-2.5">
        {keys.map((keyItem, index) => (
          <div key={keyItem.label} className="flex items-center gap-2.5">
            <motion.button
              type="button"
              onClick={triggerPress}
              animate={pressed ? { y: 5 } : { y: 0 }}
              transition={{ duration: 0.14 }}
              className={`font-mono cursor-pointer rounded-2xl border-2 border-[#2B213A] ${keyItem.bg} px-4 py-3 text-base font-bold text-[#2B213A] ${
                pressed ? 'shadow-[0_1px_0_#2B213A]' : 'shadow-[0_6px_0_#2B213A]'
              } focus:outline-none focus-visible:ring-4 focus-visible:ring-[#FF8FAB]`}
            >
              {keyItem.label}
            </motion.button>
            {index < keys.length - 1 && (
              <span className="font-display text-xl font-bold text-[#5C4E70]">+</span>
            )}
          </div>
        ))}
      </div>

      <motion.div
        animate={pressed ? { scale: 1.02, opacity: 1 } : { scale: 0.98, opacity: 0.92 }}
        transition={{ duration: 0.2 }}
        className="mt-6 w-full rounded-2xl border-2 border-[#2B213A] bg-white px-4 py-3 text-center"
      >
        <p className="font-mono text-xs font-medium text-[#2B213A]">
          {pressed ? '> Command Palette terbuka!' : 'Klik tombol di atas untuk mencoba'}
        </p>
      </motion.div>
    </div>
  );
}

/* Slide 3: Ketik Preferences: Open User Settings (JSON) */
const TARGET_QUERY = 'Preferences: Open User Settings (JSON)';

export function TypeCommandVisual({ isActive, onInteractSound }: IllustrationProps) {
  const [charCount, setCharCount] = useState(0);
  const [replayCount, setReplayCount] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!isActive) return;
    if (shouldReduceMotion) {
      setCharCount(TARGET_QUERY.length);
      return;
    }
    setCharCount(0);
    const interval = setInterval(() => {
      setCharCount((prev) => {
        if (prev >= TARGET_QUERY.length) {
          clearInterval(interval);
          return prev;
        }
        return prev + 1;
      });
    }, 45);
    return () => clearInterval(interval);
  }, [isActive, replayCount, shouldReduceMotion]);

  const handleReplay = () => {
    onInteractSound();
    setReplayCount((c) => c + 1);
  };

  return (
    <div className="w-full max-w-[400px] rounded-3xl border-2 border-[#2B213A] bg-[#ECFDF5] p-5 shadow-[0_8px_0_#2B213A]">
      <div className="rounded-2xl border-2 border-[#2B213A] bg-white p-3.5">
        <div className="flex items-center gap-2 rounded-xl border-2 border-[#2B213A] bg-[#FFF8F3] px-3 py-2.5">
          <span className="font-mono text-sm font-bold text-[#FF6B8B]">&gt;</span>
          <span className="font-mono truncate text-xs font-semibold text-[#2B213A] sm:text-sm">
            {TARGET_QUERY.slice(0, charCount)}
          </span>
          {charCount < TARGET_QUERY.length && (
            <span className="inline-block h-4 w-0.5 bg-[#2B213A]" />
          )}
        </div>
        <div className="mt-3 flex items-center justify-between text-xs text-[#5C4E70]">
          <span>Ketik persis seperti ini</span>
          <button
            type="button"
            onClick={handleReplay}
            className="inline-flex cursor-pointer items-center gap-1 rounded-lg px-2 py-1 font-semibold text-[#2B213A] hover:bg-[#D8F3DC] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2B213A]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Ulangi</span>
          </button>
        </div>
      </div>
    </div>
  );
}

/* Slide 4: Pilih menu tersebut */
export function SelectMenuVisual({ isActive, onInteractSound }: IllustrationProps) {
  const [selected, setSelected] = useState(false);

  useEffect(() => {
    if (!isActive) {
      setSelected(false);
    }
  }, [isActive]);

  const handleSelect = () => {
    onInteractSound();
    setSelected(true);
  };

  return (
    <div className="w-full max-w-[400px] rounded-3xl border-2 border-[#2B213A] bg-[#FFF3D6] p-5 shadow-[0_8px_0_#2B213A]">
      <div className="overflow-hidden rounded-2xl border-2 border-[#2B213A] bg-white">
        <div className="border-b-2 border-[#2B213A]/10 bg-[#FFF8F3] px-4 py-2.5">
          <span className="font-mono text-xs text-[#5C4E70]">&gt; Preferences: Open User Settings (JSON)</span>
        </div>
        <div className="space-y-1.5 p-2.5">
          <button
            type="button"
            onClick={handleSelect}
            className={`flex w-full cursor-pointer items-center justify-between rounded-xl border-2 px-3 py-2.5 text-left transition-colors ${
              selected
                ? 'border-[#2B213A] bg-[#A0E7E5]'
                : 'border-[#2B213A] bg-[#FFD6E4] hover:bg-[#FFC2D6]'
            } focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2B213A]`}
          >
            <span className="font-mono truncate text-xs font-semibold text-[#2B213A]">
              Preferences: Open User Settings (JSON)
            </span>
            {selected ? (
              <Check className="h-4 w-4 shrink-0 text-[#2B213A]" />
            ) : (
              <MousePointerClick className="h-4 w-4 shrink-0 text-[#2B213A]" />
            )}
          </button>
          <div className="rounded-xl px-3 py-2 text-left opacity-55">
            <span className="font-mono block truncate text-xs text-[#5C4E70]">
              Preferences: Open Default Settings (JSON)
            </span>
          </div>
        </div>
      </div>
      <p className="mt-3 text-center text-xs font-semibold text-[#2B213A]">
        {selected ? 'Sip! File settings.json terbuka!' : 'Klik baris yang disorot di atas'}
      </p>
    </div>
  );
}

/* Slide 5: Tambahkan konfigurasi berikut */
export function JsonConfigVisual({ onInteractSound }: IllustrationProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    onInteractSound();
    try {
      await navigator.clipboard.writeText(VSCODE_SETTINGS_JSON);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback copy method
      const textarea = document.createElement('textarea');
      textarea.value = VSCODE_SETTINGS_JSON;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="w-full max-w-[560px] rounded-3xl border-2 border-[#2B213A] bg-[#F5F0FF] p-4 shadow-[0_8px_0_#2B213A] sm:p-5">
      <div className="flex items-center justify-between border-b-2 border-[#2B213A]/15 pb-3">
        <div className="flex items-center gap-2">
          <span className="font-mono text-xs font-bold text-[#2B213A]">settings.json</span>
          <span aria-hidden="true" className="text-[#7B5EA7]">·</span>
          <span className="text-xs font-medium text-[#5C4E70]">JSON</span>
        </div>
        <button
          type="button"
          onClick={handleCopy}
          className={`inline-flex cursor-pointer items-center gap-1.5 rounded-xl border-2 border-[#2B213A] px-3 py-1.5 text-xs font-bold whitespace-nowrap transition-transform duration-150 hover:-translate-y-0.5 active:translate-y-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8FAB] ${
            copied ? 'bg-[#A0E7E5] text-[#2B213A]' : 'bg-white text-[#2B213A]'
          }`}
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5" />
              <span>Tersalin!</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" />
              <span>Salin Kode</span>
            </>
          )}
        </button>
      </div>

      <pre className="font-mono mt-3 overflow-x-auto rounded-2xl border-2 border-[#2B213A] bg-white p-4 text-left text-xs leading-relaxed text-[#2B213A] sm:text-sm">
        <code>
          <span className="text-[#5C4E70]">{'{'}</span>
          {'\n'}
          {'  '}
          <span className="text-[#A23E66]">&quot;editor.fontFamily&quot;</span>
          {': '}
          <span className="text-[#1B6B58]">&quot;Consolas, &apos;Courier New&apos;, monospace&quot;</span>
          {',\n'}
          {'  '}
          <span className="text-[#A23E66]">&quot;editor.fontSize&quot;</span>
          {': '}
          <span className="font-semibold text-[#8A4FFF]">8</span>
          {',\n'}
          {'  '}
          <span className="text-[#A23E66]">&quot;editor.lineHeight&quot;</span>
          {': '}
          <span className="font-semibold text-[#8A4FFF]">8</span>
          {',\n'}
          {'  '}
          <span className="text-[#A23E66]">&quot;editor.wordWrap&quot;</span>
          {': '}
          <span className="text-[#1B6B58]">&quot;off&quot;</span>
          {',\n'}
          {'  '}
          <span className="text-[#A23E66]">&quot;editor.minimap.enabled&quot;</span>
          {': '}
          <span className="font-semibold text-[#C2410C]">false</span>
          {'\n'}
          <span className="text-[#5C4E70]">{'}'}</span>
        </code>
      </pre>
    </div>
  );
}

/* Final Slide: Cute Animated Birthday Cake */
export function BirthdayCakeIllustration({ isActive }: { isActive: boolean }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={{ scale: 0.85, opacity: 0 }}
      animate={isActive ? { scale: 1, opacity: 1 } : { scale: 0.9, opacity: 0.8 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className="relative flex items-center justify-center"
    >
      <svg width="168" height="148" viewBox="0 0 168 148" fill="none">
        {/* Decorative sparkles */}
        <path
          d="M22 36L25 42L31 45L25 48L22 54L19 48L13 45L19 42L22 36Z"
          fill="#FFD166"
          stroke="#2B213A"
          strokeWidth="2"
        />
        <path
          d="M146 30L149 36L155 39L149 42L146 48L143 42L137 39L143 36L146 30Z"
          fill="#A0E7E5"
          stroke="#2B213A"
          strokeWidth="2"
        />

        {/* Candles */}
        <rect x="56" y="34" width="10" height="24" rx="4" fill="#A0E7E5" stroke="#2B213A" strokeWidth="3" />
        <rect x="79" y="28" width="10" height="30" rx="4" fill="#CDB4DB" stroke="#2B213A" strokeWidth="3" />
        <rect x="102" y="34" width="10" height="24" rx="4" fill="#FFD6E4" stroke="#2B213A" strokeWidth="3" />

        {/* Candle Flames */}
        <motion.path
          animate={shouldReduceMotion ? undefined : { scaleY: [1, 1.18, 0.95, 1] }}
          transition={{ duration: 1.1, repeat: Infinity }}
          style={{ originX: '61px', originY: '32px' }}
          d="M61 18C61 18 66 24 66 28C66 30.8 63.8 33 61 33C58.2 33 56 30.8 56 28C56 24 61 18 61 18Z"
          fill="#FFD166"
          stroke="#2B213A"
          strokeWidth="2.5"
        />
        <motion.path
          animate={shouldReduceMotion ? undefined : { scaleY: [1, 0.92, 1.2, 1] }}
          transition={{ duration: 0.95, repeat: Infinity }}
          style={{ originX: '84px', originY: '26px' }}
          d="M84 12C84 12 89 18 89 22C89 24.8 86.8 27 84 27C81.2 27 79 24.8 79 22C79 18 84 12 84 12Z"
          fill="#FFD166"
          stroke="#2B213A"
          strokeWidth="2.5"
        />
        <motion.path
          animate={shouldReduceMotion ? undefined : { scaleY: [1, 1.15, 0.94, 1] }}
          transition={{ duration: 1.25, repeat: Infinity }}
          style={{ originX: '107px', originY: '32px' }}
          d="M107 18C107 18 112 24 112 28C112 30.8 109.8 33 107 33C104.2 33 102 30.8 102 28C102 24 107 18 107 18Z"
          fill="#FFD166"
          stroke="#2B213A"
          strokeWidth="2.5"
        />

        {/* Cake Top Tier */}
        <rect x="40" y="56" width="88" height="34" rx="12" fill="#FFB3C6" stroke="#2B213A" strokeWidth="3.5" />
        <path
          d="M42 68C50 76 58 64 66 72C74 80 82 64 90 72C98 80 106 64 114 72C120 77 124 72 126 68"
          stroke="#FFF8F3"
          strokeWidth="6"
          strokeLinecap="round"
        />

        {/* Cake Bottom Tier */}
        <rect x="28" y="88" width="112" height="40" rx="14" fill="#FFF0B5" stroke="#2B213A" strokeWidth="3.5" />
        {/* Cute Face */}
        <circle cx="64" cy="108" r="3.5" fill="#2B213A" />
        <circle cx="104" cy="108" r="3.5" fill="#2B213A" />
        <path d="M79 112C82 116 86 116 89 112" stroke="#2B213A" strokeWidth="3" strokeLinecap="round" />

        {/* Plate */}
        <rect x="18" y="128" width="132" height="10" rx="5" fill="#A0E7E5" stroke="#2B213A" strokeWidth="3" />
      </svg>
      <Sparkles className="sr-only" />
    </motion.div>
  );
}
