'use client';

import { motion } from 'framer-motion';

// --- GridLine ---
interface GridLineProps {
  direction: 'vertical' | 'horizontal';
  length: number;
  delay?: number;
}

export function GridLine({ direction, length, delay = 0 }: GridLineProps) {
  const isVertical = direction === 'vertical';
  const drawDuration = isVertical ? length / 300 : length / 400;

  return (
    <motion.div
      className='absolute inset-0 pointer-events-none bg-neutral-800'
      initial={
        isVertical
          ? { clipPath: 'inset(0 0 100% 0)' }
          : { clipPath: 'inset(0 100% 0 0)' }
      }
      animate={
        isVertical
          ? { clipPath: 'inset(0 0 0% 0)' }
          : { clipPath: 'inset(0 0% 0 0)' }
      }
      transition={{
        duration: drawDuration,
        ease: 'easeInOut',
        delay,
      }}
    />
  );
}
