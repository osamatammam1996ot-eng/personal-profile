import * as React from 'react';
import { motion } from 'motion/react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from './utils';

const iconButtonVariants = cva(
  'hex-frame relative inline-flex aspect-[1.155] shrink-0 items-center justify-center [--hex-point:25%] cursor-pointer ' +
    'transition-[color,transform] duration-200 disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      tone: {
        /** Frosted chip floating over content (hero avatar play/pause) */
        glass:
          'before:bg-surface-glass before:backdrop-blur-md after:bg-text-primary/15 text-text-secondary ' +
          'hover:text-text-primary hover:after:bg-text-primary/30',
        /** Brand-tinted control (carousel arrows) */
        brand: 'before:bg-brand/5 after:bg-brand/20 text-text-primary hover:before:bg-brand/20 hover:after:bg-brand hover:scale-[1.08]',
        /** Over photos and video (case study viewer) */
        media: 'before:bg-scrim/50 before:backdrop-blur-md after:bg-on-media/10 text-on-media hover:before:bg-on-media/10',
        /** No chrome until hovered (dialog close, copy) */
        ghost: 'text-text-muted hover:text-text-primary hover:before:bg-text-primary/5',
        /** Header toolbar: quiet fill */
        toolbar: 'before:bg-foreground/6 text-foreground',
      },
      size: {
        sm: 'h-9',
        md: 'h-10',
        lg: 'h-11',
        xl: 'h-12 md:h-14',
      },
    },
    defaultVariants: { tone: 'ghost', size: 'sm' },
  },
);

type IconButtonProps = React.ComponentProps<'button'> &
  VariantProps<typeof iconButtonVariants> & {
    /** Icon-only, so the label is what screen readers announce */
    'aria-label': string;
  };

/** Hexagon, icon-only button. Pass the icon as the child. */
function IconButton({ tone, size, className, type = 'button', ...props }: IconButtonProps) {
  return <button type={type} className={cn(iconButtonVariants({ tone, size }), className)} {...props} />;
}

/** IconButton that also takes motion props (whileHover, initial, …) */
const MotionIconButton = motion.create(IconButton);

export { IconButton, MotionIconButton, iconButtonVariants };
