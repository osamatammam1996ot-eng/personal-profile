'use client';

import { motion, useReducedMotion } from 'motion/react';
import { ResumeButton } from './ResumeButton';

const ENTRY = { type: 'spring', stiffness: 380, damping: 24, delay: 1.2 } as const;

/**
 * Floating "dynamic island" pinned to the bottom of the page. Tablets and up only: on phones it
 * would cover the text, so the Hero and Contact sections show the ResumeButton in the page instead.
 */
export function ResumeIsland() {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={reduceMotion ? false : { y: 96, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={ENTRY}
      className="pointer-events-none fixed inset-x-0 bottom-[max(1.25rem,env(safe-area-inset-bottom))] z-[100] flex justify-center px-4 max-md:hidden"
    >
      <ResumeButton className="pointer-events-auto" />
    </motion.div>
  );
}
