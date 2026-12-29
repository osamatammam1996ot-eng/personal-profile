import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from './utils';

/**
 * The hexagon is a ::before layer, so the button itself isn't clipped and the
 * keyboard focus outline (a slightly larger hexagon behind it, ::after) stays visible.
 */
const ctaButtonVariants = cva(
  'group relative isolate inline-flex items-center justify-center gap-3 whitespace-nowrap px-9 py-4 ' +
    'text-base font-semibold cursor-pointer outline-none transition-colors duration-200 [&_svg]:shrink-0 ' +
    'before:absolute before:inset-0 before:-z-10 before:clip-hex before:transition-[background-color,filter] before:duration-200 ' +
    'after:absolute after:-inset-[3px] after:-z-20 after:clip-hex focus-visible:after:bg-text-primary ' +
    'disabled:opacity-50 disabled:cursor-not-allowed',
  {
    variants: {
      variant: {
        /** Solid brand fill: the one main action in a view */
        primary: 'text-on-brand before:bg-brand enabled:hover:before:brightness-85',
        /** The quiet partner to the primary (e.g. Cancel next to Send). Same size, so a pair lines up. */
        secondary: 'text-text-secondary before:bg-surface-raised enabled:hover:text-text-primary',
      },
    },
    defaultVariants: { variant: 'primary' },
  },
);

type CTAButtonProps = React.ComponentProps<'button'> & VariantProps<typeof ctaButtonVariants>;

/** The big hexagon-cut call-to-action button. Pass text, plus an optional icon, as children. */
function CTAButton({ variant, className, ...props }: CTAButtonProps) {
  return <button className={cn(ctaButtonVariants({ variant }), className)} {...props} />;
}

export { CTAButton, ctaButtonVariants };
