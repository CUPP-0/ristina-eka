import { Volume2, VolumeX } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { GiftBoxStage } from './components/GiftBoxStage';
import { GiftChallenges } from './components/GiftChallenges';
import { PastelConfetti } from './components/PastelConfetti';
import { TutorialSlides } from './components/TutorialSlides';
import { GiftConfig, loadGiftConfig } from './utils/giftPayload';
import {
  playCelebrationFanfare,
  playGiftOpenSound,
  playKeyClickSound,
  playStepPopSound,
} from './utils/sound';

export default function App() {
  const [challengeStarted, setChallengeStarted] = useState(false);
  const [showJumpscare, setShowJumpscare] = useState(false);
  const jumpscareTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const jumpscareAudio = useRef<HTMLAudioElement | null>(null);
  const [giftOpened, setGiftOpened] = useState(false);
  const [muted, setMuted] = useState(false);
  const [confettiKey, setConfettiKey] = useState(0);
  const [confettiIntensity, setConfettiIntensity] = useState<'normal' | 'celebration'>('normal');
  const [config] = useState<GiftConfig>(() => loadGiftConfig());

  // Load the scare sound before the gift is opened, so playback doesn't wait for a network request.
  useEffect(() => {
    const audio = new Audio('/sounds/jumpscare.mp3');
    audio.preload = 'auto';
    audio.load();
    jumpscareAudio.current = audio;

    return () => {
      audio.pause();
      jumpscareAudio.current = null;
    };
  }, []);

  const handleStartChallenges = useCallback(() => {
    if (!muted && jumpscareAudio.current) {
      // Start audio directly in the click gesture, at the same moment the image is shown.
      const audio = jumpscareAudio.current;
      audio.pause();
      audio.currentTime = 0;
      audio.volume = 1;
      void audio.play().catch((error) => {
        console.warn('Audio jumpscare gagal diputar:', error);
      });
    }
    setShowJumpscare(true);
    jumpscareTimer.current = setTimeout(() => {
      setShowJumpscare(false);
      setConfettiIntensity('normal');
      setConfettiKey((k) => k + 1);
      setChallengeStarted(true);
    }, 3000);
  }, [muted]);

  useEffect(() => () => {
    if (jumpscareTimer.current) clearTimeout(jumpscareTimer.current);
  }, []);

  const handleDodgeSound = useCallback(() => {
    if (muted) return;
    const audio = new Audio('/sounds/eh-gak-kena.mp3');
    audio.volume = 0.9;
    audio.play().catch(() => {});
  }, [muted]);

  const handleBackToGift = useCallback(() => {
    playStepPopSound(muted);
    setGiftOpened(false);
    setChallengeStarted(false);
  }, [muted]);

  const handleTriggerCelebration = useCallback(() => {
    playCelebrationFanfare(muted);
    setConfettiIntensity('celebration');
    setConfettiKey((k) => k + 1);
  }, [muted]);

  const handleStepChangeSound = useCallback(() => {
    playStepPopSound(muted);
  }, [muted]);

  const handleInteractSound = useCallback(() => {
    playKeyClickSound(muted);
  }, [muted]);

  return (
    <main className="pastel-dots-bg relative min-h-dvh w-full overflow-hidden">
      <PastelConfetti burstKey={confettiKey} intensity={confettiIntensity} />

      <AnimatePresence mode="wait">
        {showJumpscare ? (
          <motion.div
            key="jumpscare"
            initial={{ opacity: 0, scale: 1.18 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.045, ease: 'linear' }}
            className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-black"
          >
            <img src="/images/hantu.png" alt="Kejutan" className="h-full w-full object-cover" />
          </motion.div>
        ) : !challengeStarted ? (
          <motion.div
            key="gift-stage"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          >
            <GiftBoxStage
              recipientName={config.recipientName}
              onOpenGift={handleStartChallenges}
              onDodgeSound={handleDodgeSound}
            />
          </motion.div>
        ) : !giftOpened ? (
          <motion.div
            key="challenge-stage"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          >
            <GiftChallenges
              onComplete={() => {
                playGiftOpenSound(muted);
                setGiftOpened(true);
                setConfettiIntensity('normal');
                setConfettiKey((k) => k + 1);
              }}
              onInteractSound={handleInteractSound}
            />
          </motion.div>
        ) : (
          <motion.div
            key="tutorial-stage"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          >
            <TutorialSlides
              config={config}
              onTriggerCelebration={handleTriggerCelebration}
              onStepChangeSound={handleStepChangeSound}
              onInteractSound={handleInteractSound}
              onBackToGift={handleBackToGift}
            />
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setMuted((m) => !m)}
        aria-label={muted ? 'Aktifkan efek suara' : 'Matikan efek suara'}
        title={muted ? 'Aktifkan suara' : 'Matikan suara'}
        className="fixed bottom-4 left-4 z-30 flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border-2 border-[#2B213A] bg-white text-[#2B213A] shadow-[0_3px_0_#2B213A] transition-transform duration-150 hover:-translate-y-0.5 hover:bg-[#FFF0B5] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8FAB]"
      >
        {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
      </button>
    </main>
  );
}
