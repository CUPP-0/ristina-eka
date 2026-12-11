import { Gift, Sparkles } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useState } from 'react';

interface GiftBoxStageProps {
  recipientName: string;
  onOpenGift: () => void;
  onDodgeSound: () => void;
}

const DODGE_STEPS = [
  { xFactor: 1, y: -34 },
  { xFactor: -1, y: 26 },
  { xFactor: 0.85, y: 40 },
  { xFactor: -0.9, y: -38 },
  { xFactor: 1.05, y: 8 },
  { xFactor: -0.7, y: 34 },
];

export function GiftBoxStage({
  recipientName,
  onOpenGift,
  onDodgeSound,
}: GiftBoxStageProps) {
  const [isOpening, setIsOpening] = useState(false);
  const [dodgeCount, setDodgeCount] = useState(0);
  const [dodgeOffset, setDodgeOffset] = useState({ x: 0, y: 0 });
  const [showNot12Message, setShowNot12Message] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const isBefore12th = () => {
  const now = new Date();
  const unlockDate = new Date(2026, 10, 12, 0, 0, 0, 0); // 12 Desember 2026

  return now < unlockDate;
};

  const triggerDodge = () => {
    onDodgeSound();
    setShowNot12Message(true);

    const nextIndex = dodgeCount % DODGE_STEPS.length;
    const step = DODGE_STEPS[nextIndex];
    const maxHorizontal =
      typeof window !== 'undefined' ? Math.min(130, Math.max(64, window.innerWidth * 0.22)) : 90;

    setDodgeOffset({
      x: Math.round(step.xFactor * maxHorizontal),
      y: step.y,
    });
    setDodgeCount((c) => c + 1);
  };

  const handleTriggerOpen = () => {
    if (isOpening) return;
    if (isBefore12th()) {
      triggerDodge();
      return;
    }

    setIsOpening(true);
    setTimeout(() => {
      onOpenGift();
    }, shouldReduceMotion ? 150 : 680);
  };

  return (
    <section
      aria-label="Buka Hadiah Ulang Tahun"
      className="relative flex min-h-dvh w-full flex-col items-center justify-center overflow-hidden px-6 py-12"
    >
      {/* Decorative pastel floating shapes */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <motion.div
          animate={shouldReduceMotion ? undefined : { y: [-8, 10, -8], rotate: [-4, 4, -4] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-[12%] left-[8%] hidden h-20 w-20 rounded-full border-2 border-[#2B213A] bg-[#FFD6E4] opacity-85 md:block"
        />
        <motion.div
          animate={shouldReduceMotion ? undefined : { y: [10, -10, 10], rotate: [3, -5, 3] }}
          transition={{ duration: 6.2, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-[18%] right-[10%] hidden h-16 w-16 rounded-2xl border-2 border-[#2B213A] bg-[#D8F3DC] opacity-85 md:block"
        />
        <motion.div
          animate={shouldReduceMotion ? undefined : { y: [-6, 12, -6] }}
          transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-[16%] left-[12%] hidden h-14 w-14 rotate-12 rounded-2xl border-2 border-[#2B213A] bg-[#FFF0B5] opacity-85 md:block"
        />
        <motion.div
          animate={shouldReduceMotion ? undefined : { y: [8, -8, 8], scale: [1, 1.06, 1] }}
          transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute right-[14%] bottom-[18%] hidden h-20 w-20 rounded-full border-2 border-[#2B213A] bg-[#E5D4FF] opacity-85 md:block"
        />
      </div>

      <div className="relative z-10 flex w-full max-w-2xl flex-col items-center text-center">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="mb-3 text-sm font-semibold tracking-wide text-[#7B5EA7]"
        >
          Untuk {recipientName} · Kejutan Spesial
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
          className="font-display max-w-xl text-4xl leading-tight font-bold tracking-tight text-[#2B213A] sm:text-5xl md:text-6xl"
          style={{ textWrap: 'balance' }}
        >
          Selamat Ulang Tahun!
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
          className="mt-4 max-w-md text-base leading-relaxed text-[#5C4E70] sm:text-lg"
        >
          Ada kado kecil yang lucu buat kamu. Klik kotak kadonya untuk buka isinya!
        </motion.p>

        {/* Interactive Cute Pastel Gift Box */}
        <motion.button
          type="button"
          onClick={handleTriggerOpen}
          disabled={isOpening}
          aria-label="Klik untuk membuka kado ulang tahun"
          whileHover={shouldReduceMotion || isOpening ? undefined : { scale: 1.05, rotate: -1.5 }}
          whileTap={shouldReduceMotion || isOpening ? undefined : { scale: 0.96 }}
          animate={
            isOpening
              ? { scale: [1, 1.12, 0.96], opacity: [1, 1, 0] }
              : dodgeCount > 0 && !shouldReduceMotion
                ? { x: [0, -8, 8, -5, 5, 0], y: [0, -6, 0] }
                : shouldReduceMotion
                  ? undefined
                  : { y: [0, -8, 0] }
          }
          transition={
            isOpening
              ? { duration: 0.65, ease: [0.16, 1, 0.3, 1] }
              : dodgeCount > 0
                ? { duration: 0.4, ease: 'easeOut' }
                : { duration: 2.8, repeat: Infinity, ease: 'easeInOut' }
          }
          key={dodgeCount > 0 ? `dodge-box-${dodgeCount}` : 'idle-box'}
          className="group relative mt-8 cursor-pointer rounded-3xl p-4 focus:outline-none focus-visible:ring-4 focus-visible:ring-[#FF8FAB]"
        >
          <svg
            width="230"
            height="220"
            viewBox="0 0 230 220"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="drop-shadow-[0_12px_0_rgba(43,33,58,0.12)]"
          >
            {/* Floating sparkles around box */}
            <g>
              <path
                d="M28 54L32 62L40 66L32 70L28 78L24 70L16 66L24 62L28 54Z"
                fill="#FFD166"
                stroke="#2B213A"
                strokeWidth="2"
                strokeLinejoin="round"
              />
              <path
                d="M200 44L203 50L209 53L203 56L200 62L197 56L191 53L197 50L200 44Z"
                fill="#A0E7E5"
                stroke="#2B213A"
                strokeWidth="2"
                strokeLinejoin="round"
              />
              <circle cx="198" cy="144" r="6" fill="#CDB4DB" stroke="#2B213A" strokeWidth="2" />
              <circle cx="30" cy="136" r="5" fill="#FF8FAB" stroke="#2B213A" strokeWidth="2" />
            </g>

            {/* Box Base */}
            <rect
              x="44"
              y="96"
              width="142"
              height="102"
              rx="18"
              fill="#FFB3C6"
              stroke="#2B213A"
              strokeWidth="4"
            />
            <rect x="52" y="106" width="12" height="78" rx="6" fill="#FFD6E4" opacity="0.7" />
            <rect
              x="101"
              y="96"
              width="28"
              height="102"
              fill="#FFD166"
              stroke="#2B213A"
              strokeWidth="4"
            />

            {/* Cute Kawaii Face on Gift Box */}
            <circle cx="77" cy="146" r="4.5" fill="#2B213A" />
            <circle cx="153" cy="146" r="4.5" fill="#2B213A" />
            <ellipse cx="70" cy="155" rx="6" ry="3.5" fill="#FF6B8B" opacity="0.55" />
            <ellipse cx="160" cy="155" rx="6" ry="3.5" fill="#FF6B8B" opacity="0.55" />
            <path
              d="M110 154C112 158 118 158 120 154"
              stroke="#2B213A"
              strokeWidth="3.2"
              strokeLinecap="round"
            />

            {/* Animated Lid + Bow */}
            <motion.g
              animate={
                isOpening
                  ? { y: -56, rotate: -14, opacity: 0 }
                  : { y: 0, rotate: 0, opacity: 1 }
              }
              transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
              style={{ originX: '115px', originY: '80px' }}
            >
              <path
                d="M115 62C115 62 94 26 70 36C52 44 62 72 95 68L115 62Z"
                fill="#A0E7E5"
                stroke="#2B213A"
                strokeWidth="4"
                strokeLinejoin="round"
              />
              <path
                d="M115 62C115 62 136 26 160 36C178 44 168 72 135 68L115 62Z"
                fill="#A0E7E5"
                stroke="#2B213A"
                strokeWidth="4"
                strokeLinejoin="round"
              />
              <rect
                x="103"
                y="49"
                width="24"
                height="20"
                rx="8"
                fill="#FFD166"
                stroke="#2B213A"
                strokeWidth="4"
              />
              <rect
                x="34"
                y="66"
                width="162"
                height="36"
                rx="14"
                fill="#FF8FAB"
                stroke="#2B213A"
                strokeWidth="4"
              />
              <rect
                x="101"
                y="66"
                width="28"
                height="36"
                fill="#FFD166"
                stroke="#2B213A"
                strokeWidth="4"
              />
            </motion.g>
          </svg>
        </motion.button>

        {/* Teasing message when clicked before the 12th */}
        <div className="min-h-11 flex items-center justify-center">
          <AnimatePresence mode="wait">
            {showNot12Message && (
              <motion.p
                key={`msg-${dodgeCount}`}
                role="status"
                aria-live="polite"
                initial={{ opacity: 0, y: 8, scale: 0.92 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="font-display rounded-2xl border-2 border-[#2B213A] bg-[#FFD6E4] px-4 py-1.5 text-sm font-bold text-[#2B213A] shadow-[0_3px_0_#2B213A]"
              >
                ahh belum tanggal 12
              </motion.p>
            )}
          </AnimatePresence>
        </div>

        {/* Dodging Primary CTA Button */}
        <div className="mt-4 flex min-h-24 items-center justify-center">
          <motion.button
            type="button"
            onClick={handleTriggerOpen}
            disabled={isOpening}
            animate={
              shouldReduceMotion
                ? undefined
                : { x: dodgeOffset.x, y: dodgeOffset.y }
            }
            transition={{ type: 'spring', stiffness: 420, damping: 22 }}
            className="inline-flex cursor-pointer items-center gap-2.5 rounded-2xl border-2 border-[#2B213A] bg-[#FFD166] px-8 py-4 text-base font-bold whitespace-nowrap text-[#2B213A] shadow-[0_5px_0_#2B213A] transition-colors duration-150 hover:bg-[#FFE08A] active:shadow-[0_1px_0_#2B213A] focus:outline-none focus-visible:ring-4 focus-visible:ring-[#FF8FAB] disabled:opacity-70"
          >
            {isOpening ? (
              <>
                <Sparkles className="h-5 w-5" />
                <span>Membuka Hadiah...</span>
              </>
            ) : (
              <>
                <Gift className="h-5 w-5" />
                <span>Buka Hadiah</span>
              </>
            )}
          </motion.button>
        </div>
      </div>
    </section>
  );
}
