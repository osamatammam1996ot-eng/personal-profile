import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from './utils';

const ctaButtonVariants = cva(
  'group inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl border px-7 py-3.5 ' +
    'text-base font-medium cursor-pointer outline-none transition-colors duration-200 [&_svg]:shrink-0 ' +
    'focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-background ' +
    'disabled:opacity-50 disabled:cursor-not-allowed',
  {
    variants: {
      variant: {
        /** Solid brand fill: the one main action in a view */
        primary: 'bg-brand border-transparent text-on-brand enabled:hover:bg-brand/85',
        /** The quiet partner to the primary (e.g. Cancel next to Send). Same size, so a pair lines up. */
        secondary:
          'bg-transparent border-text-primary/15 text-text-secondary enabled:hover:text-text-primary enabled:hover:border-text-primary/30',
      },
    },
    defaultVariants: { variant: 'primary' },
  },
);

type CTAButtonProps = React.ComponentProps<'button'> & VariantProps<typeof ctaButtonVariants>;

/** The big call-to-action button. Pass text, plus an optional icon, as children. */
function CTAButton({ variant, className, ...props }: CTAButtonProps) {
  return <button className={cn(ctaButtonVariants({ variant }), className)} {...props} />;
}

export { CTAButton, ctaButtonVariants };
