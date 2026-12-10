import { motion, useReducedMotion } from 'motion/react';
import { useMemo } from 'react';

interface PastelConfettiProps {
  burstKey: number;
  intensity?: 'normal' | 'celebration';
}

const PASTEL_COLORS = [
  '#FF8FAB', // pastel strawberry
  '#FFD166', // sunny butter
  '#A0E7E5', // pastel mint
  '#CDB4DB', // pastel lavender
  '#B5E48C', // spring pistachio
  '#FFADAD', // soft peach
];

interface Piece {
  id: number;
  xStart: number;
  xDrift: number;
  yEnd: number;
  rotate: number;
  size: number;
  delay: number;
  duration: number;
  color: string;
  shape: 'rect' | 'circle' | 'star';
}

export function PastelConfetti({ burstKey, intensity = 'normal' }: PastelConfettiProps) {
  const shouldReduceMotion = useReducedMotion();

  const pieces = useMemo<Piece[]>(() => {
    const count = intensity === 'celebration' ? 42 : 26;
    return Array.from({ length: count }, (_, idx) => {
      const seed = (idx + 1) * 137.5 + burstKey * 29;
      const rand = (offset: number) => {
        const val = Math.sin(seed + offset) * 10000;
        return val - Math.floor(val);
      };
      const shapes: Array<'rect' | 'circle' | 'star'> = ['rect', 'circle', 'star'];
      return {
        id: idx,
        xStart: 10 + rand(1) * 80,
        xDrift: (rand(2) - 0.5) * 160,
        yEnd: 260 + rand(3) * 320,
        rotate: (rand(4) - 0.5) * 540,
        size: 8 + rand(5) * 8,
        delay: rand(6) * 0.35,
        duration: 1.5 + rand(7) * 0.9,
        color: PASTEL_COLORS[idx % PASTEL_COLORS.length],
        shape: shapes[idx % shapes.length],
      };
    });
  }, [burstKey, intensity]);

  if (shouldReduceMotion || burstKey === 0) return null;

  return (
    <div
      key={burstKey}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-40 overflow-hidden"
    >
      {pieces.map((p) => (
        <motion.div
          key={p.id}
          initial={{
            opacity: 1,
            x: `${p.xStart}vw`,
            y: '35vh',
            scale: 0.4,
            rotate: 0,
          }}
          animate={{
            opacity: [1, 1, 0],
            x: `calc(${p.xStart}vw + ${p.xDrift}px)`,
            y: `calc(35vh + ${p.yEnd}px)`,
            scale: [0.4, 1.15, 0.9],
            rotate: p.rotate,
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            ease: [0.16, 1, 0.3, 1],
          }}
          style={{ position: 'absolute', top: 0, left: 0 }}
        >
          {p.shape === 'circle' ? (
            <div
              style={{
                width: p.size,
                height: p.size,
                backgroundColor: p.color,
                borderRadius: '9999px',
                border: '1.5px solid #2B213A',
              }}
            />
          ) : p.shape === 'star' ? (
            <svg width={p.size + 4} height={p.size + 4} viewBox="0 0 24 24" fill="none">
              <path
                d="M12 2L14.9 8.6L22 9.3L16.6 14L18.2 21L12 17.3L5.8 21L7.4 14L2 9.3L9.1 8.6L12 2Z"
                fill={p.color}
                stroke="#2B213A"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
            </svg>
          ) : (
            <div
              style={{
                width: p.size * 1.25,
                height: p.size * 0.72,
                backgroundColor: p.color,
                borderRadius: '3px',
                border: '1.5px solid #2B213A',
              }}
            />
          )}
        </motion.div>
      ))}
    </div>
  );
}
