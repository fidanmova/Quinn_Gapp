import type { ReactNode } from 'react';

import { cn } from '@/utils/cn';

/** Small uppercase label above headlines. */
export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={cn('mb-4 text-label md:mb-5', className)}>{children}</p>;
}
