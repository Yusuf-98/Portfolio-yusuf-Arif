'use client';

import { type CSSProperties } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

// --- Rating card ---
type RatingCardProps = {
  className?: string;
  style?: CSSProperties;
  introDelay?: number;
};

const SCORE_TEXT = 'Available';
const TAGS = ['Remote', 'Full-time', 'Contract'];
const CAPTION_TEXT = 'Worldwide, any time zone';

export function RatingCard({
  className,
  style,
  introDelay = 0,
}: RatingCardProps) {
  return (
    <motion.div
      className={cn(
        'absolute flex flex-col items-start gap-2 rounded-2xl md:rounded-[20px] overflow-hidden bg-base-black border border-neutral-800',
        className
      )}
      style={style}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{
        duration: 1,
        ease: [0.42, 0, 0.58, 1],
        delay: introDelay / 1000,
      }}
    >
      {/* Score */}
      <p
        className='font-bold text-neutral-25 min-h-[1.5em]'
        style={{ fontSize: 'clamp(24px, 5.714px + 2.3810vw, 40px)' }}
      >
        {SCORE_TEXT}
      </p>

      {/* Tags */}
      <div
        className='flex w-full items-center gap-1.5'
        style={{ height: 'clamp(24px, 14.857px + 1.1905vw, 32px)' }}
      >
        {TAGS.map((tag, i) => (
          <span
            key={tag}
            className='font-medium text-[#FFC933]'
            style={{ fontSize: 'clamp(11px, 9.2px + 0.24vw, 13px)' }}
          >
            {i > 0 && (
              <span aria-hidden className='mr-1.5'>
                ·
              </span>
            )}
            {tag}
          </span>
        ))}
      </div>

      {/* Caption */}
      <p
        className='font-semibold text-neutral-25 min-h-[1.5em]'
        style={{ fontSize: 'clamp(16px, 11.429px + 0.5952vw, 20px)' }}
      >
        {CAPTION_TEXT}
      </p>
    </motion.div>
  );
}
