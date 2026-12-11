import { BookOpen, Check, LockKeyhole, RefreshCw, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import { useEffect, useState, type FormEvent } from 'react';

interface GiftChallengesProps {
  onComplete: () => void;
  onInteractSound: () => void;
}

const SHUFFLED_TILES = [7, 2, 5, 0, 8, 3, 6, 1, 4];

export function GiftChallenges({ onComplete, onInteractSound }: GiftChallengesProps) {
  const [stage, setStage] = useState(0);
  const [secretNumber] = useState(() => String(Math.floor(1000 + Math.random() * 9000)));
  const [showBook, setShowBook] = useState(true);
  const [reopenUses, setReopenUses] = useState(0);
  const [numberInput, setNumberInput] = useState('');
  const [numberError, setNumberError] = useState('');
  const [tiles, setTiles] = useState(SHUFFLED_TILES);
  const [selectedTile, setSelectedTile] = useState<number | null>(null);
  const [password, setPassword] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [passwordAttempts, setPasswordAttempts] = useState(0);
  const [showPasswordHint, setShowPasswordHint] = useState(false);
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);

  useEffect(() => {
    if (!showBook) return;
    const timer = window.setTimeout(() => setShowBook(false), 100);
    return () => window.clearTimeout(timer);
  }, [showBook]);

  const reopenBook = () => {
    if (reopenUses >= 3 || showBook) return;
    onInteractSound();
    setReopenUses((count) => count + 1);
    setShowBook(true);
  };

  const submitNumber = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onInteractSound();
    if (numberInput === secretNumber) {
      setNumberError('');
      setStage(1);
      return;
    }
    setNumberError('Angkanya belum tepat. Coba ingat lagi, ya!');
    setNumberInput('');
  };

  const swapTiles = (from: number, to: number) => {
    if (from === to) return;
    setTiles((current) => {
      const next = [...current];
      [next[from], next[to]] = [next[to], next[from]];
      return next;
    });
    setSelectedTile(null);
    onInteractSound();
  };

  const handleTileClick = (index: number) => {
    if (selectedTile === null) {
      setSelectedTile(index);
      return;
    }
    swapTiles(selectedTile, index);
  };

  const submitPassword = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onInteractSound();
    if (password.trim().toUpperCase() === 'CUP') {
      setPasswordError('');
      onComplete();
      return;
    }
    const nextAttempts = passwordAttempts + 1;
    setPasswordAttempts(nextAttempts);
    setPasswordError('Password masih salah. Coba lagi!');
    if (nextAttempts >= 3) setShowPasswordHint(true);
    setPassword('');
  };

  return (
    <section className="relative flex min-h-dvh w-full flex-col items-center justify-center overflow-hidden px-5 py-10">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute left-[8%] top-[14%] h-16 w-16 rounded-full border-2 border-[#2B213A] bg-[#FFD6E4] opacity-80" />
        <div className="absolute right-[9%] top-[18%] h-14 w-14 rotate-12 rounded-2xl border-2 border-[#2B213A] bg-[#D8F3DC] opacity-80" />
        <div className="absolute bottom-[13%] left-[13%] h-12 w-12 rounded-2xl border-2 border-[#2B213A] bg-[#FFF0B5] opacity-80" />
        <div className="absolute bottom-[16%] right-[12%] h-16 w-16 rounded-full border-2 border-[#2B213A] bg-[#E5D4FF] opacity-80" />
      </div>

      <motion.div
        key={stage}
        initial={{ opacity: 0, y: 22, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 w-full max-w-xl rounded-[2rem] border-2 border-[#2B213A] bg-white p-6 text-center shadow-[0_10px_0_#2B213A] sm:p-9"
      >
        <p className="text-xs font-bold tracking-wider text-[#7B5EA7]">MISI MEMBUKA HADIAH · TANTANGAN {stage + 1} DARI 3</p>

        {stage === 0 && (
          <>
            <div className="mx-auto mt-5 flex h-16 w-16 items-center justify-center rounded-2xl border-2 border-[#2B213A] bg-[#FFD6E4]">
              <BookOpen className="h-8 w-8 text-[#2B213A]" />
            </div>
            <h1 className="font-display mt-4 text-3xl font-bold text-[#2B213A] sm:text-4xl">Ingat Angkanya!</h1>
            <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#5C4E70] sm:text-base">
              Buku terbuka hanya 0,3 detik. Hafalkan 4 angka di dalamnya! Kamu punya 3 kesempatan untuk membuka buku ulang.
            </p>

            <div className="relative mx-auto mt-7 flex h-36 w-full max-w-sm items-center justify-center">
              {showBook ? (
                <motion.div
                  initial={{ rotateY: -75, opacity: 0.2, scale: 0.9 }}
                  animate={{ rotateY: 0, opacity: 1, scale: 1 }}
                  className="relative flex h-32 w-64 items-center justify-center rounded-r-2xl border-2 border-[#2B213A] bg-[#FFF0B5] shadow-[0_5px_0_#2B213A]"
                >
                  <div className="absolute left-1/2 top-0 h-full border-l-2 border-[#2B213A]/30" />
                  <span className="font-display text-4xl font-bold tracking-[0.3em] text-[#2B213A]">{secretNumber}</span>
                  <span className="absolute bottom-2 text-[9px] font-bold tracking-widest text-[#7B5EA7]">RAHASIA</span>
                </motion.div>
              ) : (
                <div className="flex h-28 w-64 items-center justify-center rounded-2xl border-2 border-dashed border-[#B9A8C9] bg-[#FFF8F3]">
                  <span className="font-display text-lg font-bold text-[#7B5EA7]">Buku sudah tertutup!</span>
                </div>
              )}
            </div>

            <div className="mx-auto mt-4 flex w-full max-w-sm flex-col gap-2">
              <button type="button" onClick={reopenBook} disabled={showBook || reopenUses >= 3} className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-[#2B213A] bg-[#D8F3DC] px-5 py-2.5 text-sm font-bold text-[#2B213A] shadow-[0_3px_0_#2B213A] transition hover:bg-[#C4EBD0] active:translate-y-0.5 active:shadow-none disabled:cursor-not-allowed disabled:opacity-50">
                <RefreshCw className="h-4 w-4" /> {showBook ? 'Buku sedang terbuka...' : `Buka buku lagi (${3 - reopenUses} kesempatan)`}
              </button>
              <p className="text-xs font-semibold text-[#7B5EA7]">Kesempatan buka ulang tersisa: {3 - reopenUses}/3</p>
            </div>

            <form onSubmit={submitNumber} className="mx-auto mt-5 flex w-full max-w-sm flex-col gap-3">
              <label htmlFor="memory-number" className="text-sm font-bold text-[#2B213A]">Masukkan 4 angka tadi</label>
              <input
                id="memory-number"
                inputMode="numeric"
                autoComplete="off"
                maxLength={4}
                value={numberInput}
                onChange={(event) => setNumberInput(event.target.value.replace(/\D/g, '').slice(0, 4))}
                placeholder="Contoh: 1234"
                className="w-full rounded-xl border-2 border-[#2B213A] bg-[#FFF8F3] px-4 py-3 text-center font-mono text-2xl font-bold tracking-[0.35em] text-[#2B213A] outline-none focus:ring-4 focus:ring-[#FF8FAB]/50"
              />
              {numberError && <p role="alert" className="text-sm font-semibold text-rose-600">{numberError}</p>}
              <button type="submit" disabled={numberInput.length !== 4} className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-[#2B213A] bg-[#FFD166] px-6 py-3 font-bold text-[#2B213A] shadow-[0_4px_0_#2B213A] transition hover:bg-[#FFE08A] active:translate-y-1 active:shadow-none disabled:cursor-not-allowed disabled:opacity-50">
                Periksa Angka <Check className="h-4 w-4" />
              </button>
            </form>
          </>
        )}

        {stage === 1 && (
          <>
            <div className="mx-auto mt-5 flex h-16 w-16 items-center justify-center rounded-2xl border-2 border-[#2B213A] bg-[#D8F3DC]">
              <LockKeyhole className="h-8 w-8 text-[#2B213A]" />
            </div>
            <h1 className="font-display mt-4 text-3xl font-bold text-[#2B213A] sm:text-4xl">Susun Potongan Puzzle!</h1>
            <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#5C4E70] sm:text-base">
              Susun 9 kotak dengan menggeser atau mengetuk dua kotak untuk menukar posisinya hingga membentuk gambar gembok.
            </p>

            <div className="mx-auto mt-7 grid w-full max-w-[330px] grid-cols-3 gap-2 rounded-2xl border-2 border-[#2B213A] bg-[#FFF0B5] p-2">
              {tiles.map((tile, index) => (
                <button
                  key={tile}
                  type="button"
                  draggable
                  onClick={() => handleTileClick(index)}
                  onDragStart={() => setDraggedIndex(index)}
                  onDragOver={(event) => event.preventDefault()}
                  onDrop={(event) => {
                    event.preventDefault();
                    if (draggedIndex !== null) swapTiles(draggedIndex, index);
                    setDraggedIndex(null);
                  }}
                  onDragEnd={() => setDraggedIndex(null)}
                  aria-label={`Potongan puzzle ${tile + 1}`}
                  className={`aspect-square overflow-hidden rounded-lg border-2 bg-[#FFD6E4] transition ${selectedTile === index ? 'border-[#7B5EA7] ring-4 ring-[#CDB4DB]' : 'border-[#2B213A]'} ${draggedIndex === index ? 'opacity-40' : ''}`}
                >
                  <svg viewBox={`${(tile % 3) * 60} ${Math.floor(tile / 3) * 60} 60 60`} className="h-full w-full" aria-hidden="true">
                    <path d="M60 82V58C60 24 120 24 120 58V82" fill="none" stroke="#2B213A" strokeWidth="13" strokeLinecap="round" />
                    <rect x="38" y="75" width="104" height="90" rx="14" fill="#FFD166" stroke="#2B213A" strokeWidth="7" />
                    <circle cx="90" cy="111" r="9" fill="#2B213A" />
                    <path d="M90 118V137" stroke="#2B213A" strokeWidth="8" strokeLinecap="round" />
                    <path d="M47 84H133" stroke="#FFF0B5" strokeWidth="5" strokeLinecap="round" />
                  </svg>
                </button>
              ))}
            </div>
            <div className="mt-3 flex items-center justify-center gap-2 text-xs font-semibold text-[#7B5EA7]">
              <RefreshCw className="h-3.5 w-3.5" /> Ketuk satu potongan, lalu ketuk potongan lain untuk menukar.
            </div>
            <div className="mt-5 flex min-h-12 items-center justify-center">
              {tiles.every((tile, index) => tile === index) ? (
                <button type="button" onClick={() => { onInteractSound(); setStage(2); }} className="inline-flex items-center gap-2 rounded-xl border-2 border-[#2B213A] bg-[#A0E7E5] px-7 py-3 font-bold text-[#2B213A] shadow-[0_4px_0_#2B213A] hover:bg-[#BDF2F0]">
                  Puzzle Selesai <Check className="h-4 w-4" />
                </button>
              ) : (
                <p className="text-sm font-semibold text-[#5C4E70]">Susun kesembilan kotak hingga gambar gembok utuh.</p>
              )}
            </div>
          </>
        )}

        {stage === 2 && (
          <>
            <div className="mx-auto mt-5 flex h-16 w-16 items-center justify-center rounded-2xl border-2 border-[#2B213A] bg-[#E5D4FF]">
              <LockKeyhole className="h-8 w-8 text-[#2B213A]" />
            </div>
            <h1 className="font-display mt-4 text-3xl font-bold text-[#2B213A] sm:text-4xl">Masukkan Password</h1>
            <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#5C4E70] sm:text-base">
              Satu kunci terakhir untuk membuka kejutanmu. Password terdiri dari 3 huruf.
            </p>
            <form onSubmit={submitPassword} className="mx-auto mt-8 flex w-full max-w-sm flex-col gap-3">
              <label htmlFor="gift-password" className="text-sm font-bold text-[#2B213A]">Password 3 huruf</label>
              <input
                id="gift-password"
                autoComplete="off"
                maxLength={3}
                value={password}
                onChange={(event) => setPassword(event.target.value.toUpperCase().replace(/[^A-Z]/g, '').slice(0, 3))}
                placeholder="•••"
                className="w-full rounded-xl border-2 border-[#2B213A] bg-[#FFF8F3] px-4 py-4 text-center font-mono text-3xl font-bold tracking-[0.5em] text-[#2B213A] outline-none focus:ring-4 focus:ring-[#FF8FAB]/50"
              />
              {passwordError && <p role="alert" className="text-sm font-semibold text-rose-600">{passwordError}</p>}
              {showPasswordHint && (
                <div className="rounded-xl border-2 border-[#2B213A] bg-[#FFF0B5] px-4 py-3 shadow-[0_3px_0_#2B213A]">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#7B5EA7]">Clue buat kamu</p>
                  <p className="mt-1 font-display text-lg font-bold text-[#2B213A]">Ga kenal parah si</p>
                </div>
              )}
              <button type="submit" disabled={password.length !== 3} className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-[#2B213A] bg-[#FFD166] px-6 py-3 font-bold text-[#2B213A] shadow-[0_4px_0_#2B213A] transition hover:bg-[#FFE08A] active:translate-y-1 active:shadow-none disabled:cursor-not-allowed disabled:opacity-50">
                Buka Kunci <Sparkles className="h-4 w-4" />
              </button>
            </form>
          </>
        )}
      </motion.div>
      <p className="relative z-10 mt-7 text-center text-xs font-semibold text-[#7B5EA7]">Selesaikan semua tantangan untuk melihat hadiah spesial ✨</p>
    </section>
  );
}
