import Link from 'next/link';
import type { ComponentPropsWithoutRef, ReactNode } from 'react';

import { cn } from '@/utils/cn';

import { ArrowIcon } from './ArrowIcon';

/**
 * `outline-ink` is for use on the accent background, where an accent border would vanish.
 * `solid` is a lime fill for the one primary action on dark sections.
 */
type Variant = 'outline' | 'outline-ink' | 'solid' | 'text';

type CommonProps = {
  children: ReactNode;
  variant?: Variant;
  /** Show the sliding arrow. */
  arrow?: boolean;
  className?: string;
};

type CtaProps =
  | (CommonProps & { href: string } & Omit<
        ComponentPropsWithoutRef<'a'>,
        'href' | 'children' | 'className'
      >)
  | (CommonProps & { href?: never; as?: 'button' } & Omit<
        ComponentPropsWithoutRef<'button'>,
        'children' | 'className'
      >)
  | (CommonProps & { href?: never; as: 'span' });

/**
 * The single call-to-action style: square, 1px accent outline, uppercase label
 * and an arrow that slides through on hover.
 * - `href` → link (external URLs open in a new tab)
 * - `as="span"` → visual only, for use inside a card that is itself a link
 *   (`group/card` on the card triggers the hover state)
 * - otherwise → `<button>`
 */
export function Cta(props: CtaProps) {
  const { children, variant = 'outline', arrow = true, className } = props;

  const classes = cn(
    'group/cta inline-flex items-center gap-3 text-label transition-colors duration-300 ease-standard',
    variant === 'outline' &&
      'min-h-12 border border-accent px-6 py-3 text-foreground hover:border-lime hover:bg-lime hover:text-ink group-hover/card:border-lime group-hover/card:bg-lime group-hover/card:text-ink',
    variant === 'outline-ink' &&
      'min-h-12 border border-ink px-6 py-3 text-ink hover:bg-ink hover:text-paper',
    variant === 'solid' &&
      'min-h-12 border border-lime bg-lime px-6 py-3 text-ink hover:bg-transparent hover:text-foreground',
    variant === 'text' && 'py-2 text-foreground',
    className,
  );

  const content = (
    <>
      <span
        className={cn(variant === 'text' && 'underline-offset-[6px] group-hover/cta:underline')}
      >
        {children}
      </span>
      {arrow && <SlidingArrow tone={variant} />}
    </>
  );

  if ('href' in props && props.href !== undefined) {
    const {
      href,
      children: _children,
      variant: _variant,
      arrow: _arrow,
      className: _className,
      ...rest
    } = props;
    const isExternal = /^https?:\/\//.test(href);
    return isExternal ? (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes} {...rest}>
        {content}
      </a>
    ) : (
      <Link href={href} className={classes} {...rest}>
        {content}
      </Link>
    );
  }

  if ('as' in props && props.as === 'span') {
    return <span className={classes}>{content}</span>;
  }

  const {
    children: _children,
    variant: _variant,
    arrow: _arrow,
    className: _className,
    as: _as,
    ...rest
  } = props as CommonProps & { as?: 'button' } & ComponentPropsWithoutRef<'button'>;
  return (
    <button type="button" className={classes} {...rest}>
      {content}
    </button>
  );
}

function SlidingArrow({ tone }: { tone: Variant }) {
  const color = {
    outline: 'text-accent group-hover/cta:text-ink group-hover/card:text-ink',
    'outline-ink': 'text-ink group-hover/cta:text-paper',
    solid: 'text-ink group-hover/cta:text-lime',
    text: 'text-accent',
  }[tone];
  const motionClasses = 'absolute inset-0 size-4 transition-transform duration-500 ease-out';

  return (
    <span className={cn('relative block size-4 shrink-0 overflow-hidden', color)}>
      <ArrowIcon
        className={cn(
          motionClasses,
          'group-hover/card:translate-x-full group-hover/cta:translate-x-full',
        )}
      />
      <ArrowIcon
        className={cn(
          motionClasses,
          '-translate-x-full group-hover/card:translate-x-0 group-hover/cta:translate-x-0',
        )}
      />
    </span>
  );
}
