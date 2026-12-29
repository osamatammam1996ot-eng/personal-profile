import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from './utils';

const hexButtonVariants = cva(
  'hex-frame relative inline-flex h-11 items-center gap-2 px-7 [--hex-point:0.8rem] text-sm font-semibold ' +
    'cursor-pointer transition-colors [&_svg]:shrink-0',
  {
    variants: {
      tone: {
        /** Frosted, for actions floating over a section ("Add yours") */
        glass:
          'before:bg-surface-glass before:backdrop-blur-md after:bg-text-primary/15 text-text-primary hover:after:bg-brand/60 hover:text-brand-text',
        /** Brand outline, for quieter inline actions ("Request full portfolio") */
        outline: 'after:bg-brand/40 text-text-primary hover:before:bg-brand/10',
      },
    },
    defaultVariants: { tone: 'outline' },
  },
);

type HexButtonProps = React.ComponentProps<'button'> & VariantProps<typeof hexButtonVariants>;

/** Small hexagon secondary action with optional icon. The big primary action is CTAButton. */
function HexButton({ tone, className, type = 'button', ...props }: HexButtonProps) {
  return <button type={type} className={cn(hexButtonVariants({ tone }), className)} {...props} />;
}

export { HexButton, hexButtonVariants };
