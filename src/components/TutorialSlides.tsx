import {
  ArrowDown,
  ArrowUp,
  Check,
  Download,
  ExternalLink,
  Gift,
  Github,
  Sparkles,
} from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { GiftConfig, triggerGiftDownload } from '../utils/giftPayload';
import {
  BirthdayCakeIllustration,
  JsonConfigVisual,
  SelectMenuVisual,
  ShortcutKeysVisual,
  TypeCommandVisual,
  VsCodeMascotVisual,
} from './SlideIllustrations';

interface TutorialSlidesProps {
  config: GiftConfig;
  onTriggerCelebration: () => void;
  onStepChangeSound: () => void;
  onInteractSound: () => void;
  onBackToGift: () => void;
}

interface TutorialStepMeta {
  stepNumber: number;
  title: string;
  inlineCode?: string;
  afterCode?: string;
  subtitle: string;
  accentBg: string;
}

const TUTORIAL_STEPS: TutorialStepMeta[] = [
  {
    stepNumber: 1,
    title: 'Buka VS Code.',
    subtitle: 'Jalankan aplikasi Visual Studio Code di perangkat kamu terlebih dahulu.',
    accentBg: 'bg-[#FFF0F5]',
  },
  {
    stepNumber: 2,
    title: 'Tekan',
    inlineCode: 'Ctrl + Shift + P',
    afterCode: '.',
    subtitle: 'Kombinasi tombol ini membuka Command Palette untuk mencari perintah dengan cepat.',
    accentBg: 'bg-[#F6EEFF]',
  },
  {
    stepNumber: 3,
    title: 'Ketik',
    inlineCode: 'Preferences: Open User Settings (JSON)',
    afterCode: '.',
    subtitle: 'Masukkan perintah tersebut di kolom pencarian Command Palette yang muncul.',
    accentBg: 'bg-[#ECFDF5]',
  },
  {
    stepNumber: 4,
    title: 'Pilih menu tersebut.',
    subtitle: 'Klik atau tekan Enter pada menu Preferences: Open User Settings (JSON).',
    accentBg: 'bg-[#FFF8E1]',
  },
  {
    stepNumber: 5,
    title: 'Tambahkan konfigurasi berikut:',
    subtitle: 'Salin konfigurasi JSON di samping ini ke dalam file settings.json lalu simpan.',
    accentBg: 'bg-[#F3EFFE]',
  },
];

const TOTAL_SLIDES = TUTORIAL_STEPS.length + 1; // 5 tutorial slides + 1 final reveal slide

export function TutorialSlides({
  config,
  onTriggerCelebration,
  onStepChangeSound,
  onInteractSound,
  onBackToGift,
}: TutorialSlidesProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const slideRefs = useRef<Array<HTMLElement | null>>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [downloaded, setDownloaded] = useState(false);
  const hasCelebratedRef = useRef(false);
  const prevIndexRef = useRef(0);
  const shouldReduceMotion = useReducedMotion();

  const scrollToSlide = useCallback((index: number) => {
    const clamped = Math.max(0, Math.min(TOTAL_SLIDES - 1, index));
    const target = slideRefs.current[clamped];
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  // Track active slide via IntersectionObserver
  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.55) {
            const idx = Number((entry.target as HTMLElement).dataset.slideIndex);
            if (!Number.isNaN(idx)) {
              setActiveIndex(idx);
            }
          }
        });
      },
      { root, threshold: [0.55, 0.75] }
    );

    slideRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  // Audio & celebration reactions on slide changes
  useEffect(() => {
    if (activeIndex !== prevIndexRef.current) {
      prevIndexRef.current = activeIndex;
      if (activeIndex === TOTAL_SLIDES - 1) {
        if (!hasCelebratedRef.current) {
          hasCelebratedRef.current = true;
          onTriggerCelebration();
        }
      } else {
        onStepChangeSound();
      }
    }
  }, [activeIndex, onStepChangeSound, onTriggerCelebration]);

  // Keyboard navigation (ArrowDown / ArrowUp / PageDown / PageUp)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) return;

      if (e.key === 'ArrowDown' || e.key === 'PageDown') {
        e.preventDefault();
        scrollToSlide(activeIndex + 1);
      } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
        e.preventDefault();
        scrollToSlide(activeIndex - 1);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex, scrollToSlide]);

  const handleDownloadGift = () => {
    triggerGiftDownload(config);
    setDownloaded(true);
    onTriggerCelebration();
    setTimeout(() => setDownloaded(false), 3000);
  };

  return (
    <div className="relative h-dvh w-full overflow-hidden">

      {/* Right Side Step Progress Rail */}
      <aside
        aria-label="Penunjuk slide"
        className="fixed top-1/2 right-3 z-20 hidden -translate-y-1/2 flex-col items-center gap-2.5 sm:right-6 sm:flex"
      >
        {Array.from({ length: TOTAL_SLIDES }, (_, idx) => {
          const isCurrent = activeIndex === idx;
          const label = idx < 5 ? `Langkah ${idx + 1}` : 'Hadiah Akhir';
          return (
            <button
              key={label}
              type="button"
              onClick={() => scrollToSlide(idx)}
              aria-label={`Pergi ke ${label}`}
              aria-current={isCurrent ? 'step' : undefined}
              title={label}
              className={`cursor-pointer rounded-full border-2 border-[#2B213A] transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8FAB] ${
                isCurrent ? 'h-7 w-3.5 bg-[#FF8FAB]' : 'h-3.5 w-3.5 bg-white hover:bg-[#FFD6E4]'
              }`}
            />
          );
        })}
      </aside>

      {/* Scroll-Snap Slide Container */}
      <div
        ref={containerRef}
        className="snap-container h-dvh w-full overflow-y-auto focus:outline-none"
        tabIndex={0}
      >
        {TUTORIAL_STEPS.map((step, idx) => {
          const isActive = activeIndex === idx;
          return (
            <section
              key={step.stepNumber}
              ref={(el) => {
                slideRefs.current[idx] = el;
              }}
              data-slide-index={idx}
              aria-label={`Langkah ${step.stepNumber}`}
              className="flex h-dvh w-full snap-start snap-always flex-col items-center justify-between px-5 pt-8 pb-6 sm:px-10 sm:pt-10 sm:pb-8"
            >
              <div aria-hidden="true" />

              {/* Main Slide Card */}
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, y: 26, scale: 0.97 }}
                animate={
                  isActive
                    ? { opacity: 1, y: 0, scale: 1 }
                    : { opacity: 0.45, y: 12, scale: 0.97 }
                }
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className={`w-full max-w-4xl rounded-[2rem] border-2 border-[#2B213A] ${step.accentBg} p-6 shadow-[0_10px_0_#2B213A] sm:p-10`}
              >
                <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12">
                  {/* Text Instruction Column */}
                  <div className="md:col-span-6">
                    <p className="text-xs font-bold tracking-wide text-[#7B5EA7] tabular-nums">
                      Tutorial VS Code · Langkah {step.stepNumber} dari {TUTORIAL_STEPS.length}
                    </p>

                    <h2
                      className="font-display mt-3 text-2xl leading-snug font-bold text-[#2B213A] sm:text-3xl lg:text-4xl"
                      style={{ textWrap: 'balance' }}
                    >
                      <span className="mr-2 tabular-nums">{step.stepNumber}.</span>
                      <span>{step.title}</span>
                      {step.inlineCode && (
                        <>
                          {' '}
                          <code className="font-mono mt-1 inline-block rounded-xl border-2 border-[#2B213A] bg-white px-2.5 py-1 text-base font-semibold break-all text-[#2B213A] sm:text-lg">
                            {step.inlineCode}
                          </code>
                        </>
                      )}
                      {step.afterCode && <span>{step.afterCode}</span>}
                    </h2>

                    <p className="mt-4 max-w-md text-sm leading-relaxed text-[#5C4E70] sm:text-base">
                      {step.subtitle}
                    </p>
                  </div>

                  {/* Interactive Illustration Column */}
                  <div className="flex justify-center md:col-span-6">
                    {idx === 0 && (
                      <VsCodeMascotVisual isActive={isActive} onInteractSound={onInteractSound} />
                    )}
                    {idx === 1 && (
                      <ShortcutKeysVisual isActive={isActive} onInteractSound={onInteractSound} />
                    )}
                    {idx === 2 && (
                      <TypeCommandVisual isActive={isActive} onInteractSound={onInteractSound} />
                    )}
                    {idx === 3 && (
                      <SelectMenuVisual isActive={isActive} onInteractSound={onInteractSound} />
                    )}
                    {idx === 4 && (
                      <JsonConfigVisual isActive={isActive} onInteractSound={onInteractSound} />
                    )}
                  </div>
                </div>
              </motion.div>

              {/* Bottom Scroll Navigation Prompt */}
              <div className="flex items-center gap-3">
                {idx > 0 && (
                  <button
                    type="button"
                    onClick={() => scrollToSlide(idx - 1)}
                    aria-label="Kembali ke langkah sebelumnya"
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border-2 border-[#2B213A] bg-white px-3.5 py-2 text-xs font-bold whitespace-nowrap text-[#2B213A] hover:bg-[#FFF0B5] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8FAB]"
                  >
                    <ArrowUp className="h-3.5 w-3.5" />
                    <span>Sebelumnya</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => scrollToSlide(idx + 1)}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-xl border-2 border-[#2B213A] bg-white px-4 py-2 text-xs font-bold whitespace-nowrap text-[#2B213A] shadow-[0_3px_0_#2B213A] transition-transform duration-150 hover:-translate-y-0.5 hover:bg-[#FFD6E4] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8FAB]"
                >
                  <span>
                    {idx === TUTORIAL_STEPS.length - 1
                      ? 'Scroll lagi untuk lihat hadiah'
                      : 'Scroll ke bawah untuk lanjut'}
                  </span>
                  <ArrowDown className="h-3.5 w-3.5" />
                </button>
              </div>
            </section>
          );
        })}

        {/* Final Slide (Index 5): Scroll past last tutorial slide -> Download Gift + GitHub Repo Link */}
        <section
          ref={(el) => {
            slideRefs.current[TOTAL_SLIDES - 1] = el;
          }}
          data-slide-index={TOTAL_SLIDES - 1}
          aria-label="Hadiah Ulang Tahun Siap Diunduh"
          className="flex h-dvh w-full snap-start snap-always flex-col items-center justify-between px-5 pt-8 pb-6 sm:px-10 sm:pt-10 sm:pb-8"
        >
          <div aria-hidden="true" />

          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 28, scale: 0.96 }}
            animate={
              activeIndex === TOTAL_SLIDES - 1
                ? { opacity: 1, y: 0, scale: 1 }
                : { opacity: 0.5, y: 14, scale: 0.96 }
            }
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="flex w-full max-w-3xl flex-col items-center rounded-[2rem] border-2 border-[#2B213A] bg-white p-7 text-center shadow-[0_12px_0_#2B213A] sm:p-11"
          >
            <BirthdayCakeIllustration isActive={activeIndex === TOTAL_SLIDES - 1} />

            <p className="mt-4 text-xs font-bold tracking-wide text-[#7B5EA7]">
              Langkah Selesai · Kejutan Terakhir
            </p>

            <h2
              className="font-display mt-2 text-3xl leading-tight font-bold text-[#2B213A] sm:text-4xl md:text-5xl"
              style={{ textWrap: 'balance' }}
            >
              Selamat Ulang Tahun, {config.recipientName}!
            </h2>

            <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#5C4E70] sm:text-base">
              {config.birthdayNote}
            </p>

            {/* Side-by-side Download Hadiah button + GitHub Repo link button */}
            <div className="mt-8 flex w-full flex-col items-center justify-center gap-4 sm:w-auto sm:flex-row">
              <button
                type="button"
                onClick={handleDownloadGift}
                className="inline-flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-2xl border-2 border-[#2B213A] bg-[#FFD166] px-7 py-4 text-base font-bold whitespace-nowrap text-[#2B213A] shadow-[0_5px_0_#2B213A] transition-transform duration-150 hover:-translate-y-0.5 hover:bg-[#FFE08A] active:translate-y-1 active:shadow-[0_1px_0_#2B213A] focus:outline-none focus-visible:ring-4 focus-visible:ring-[#FF8FAB] sm:w-auto"
              >
                {downloaded ? (
                  <>
                    <Check className="h-5 w-5" />
                    <span>Hadiah Terunduh!</span>
                  </>
                ) : (
                  <>
                    <Download className="h-5 w-5" />
                    <span>Download Hadiah</span>
                  </>
                )}
              </button>

              <a
                href={config.githubRepoUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={onInteractSound}
                className="inline-flex w-full items-center justify-center gap-2.5 rounded-2xl border-2 border-[#2B213A] bg-[#A0E7E5] px-7 py-4 text-base font-bold whitespace-nowrap text-[#2B213A] shadow-[0_5px_0_#2B213A] transition-transform duration-150 hover:-translate-y-0.5 hover:bg-[#BDF2F0] active:translate-y-1 active:shadow-[0_1px_0_#2B213A] focus:outline-none focus-visible:ring-4 focus-visible:ring-[#FF8FAB] sm:w-auto"
              >
                <Github className="h-5 w-5" />
                <span>Buka Repo GitHub</span>
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </motion.div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => scrollToSlide(TUTORIAL_STEPS.length - 1)}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border-2 border-[#2B213A] bg-white px-3.5 py-2 text-xs font-bold whitespace-nowrap text-[#2B213A] hover:bg-[#FFF0B5] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8FAB]"
            >
              <ArrowUp className="h-3.5 w-3.5" />
              <span>Lihat Tutorial Lagi</span>
            </button>
            <button
              type="button"
              onClick={onBackToGift}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border-2 border-[#2B213A] bg-[#FFD6E4] px-3.5 py-2 text-xs font-bold whitespace-nowrap text-[#2B213A] hover:bg-[#FFC2D6] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8FAB]"
            >
              <Gift className="h-3.5 w-3.5" />
              <span>Tutup Kado</span>
            </button>
          </div>
        </section>
      </div>
      <Sparkles className="sr-only" />
    </div>
  );
}
