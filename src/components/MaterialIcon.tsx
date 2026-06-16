'use client';

import clsx from 'clsx';
import { CSSProperties } from 'react';

interface MaterialIconProps {
  name: string;
  filled?: boolean;
  className?: string;
  size?: number;
  style?: CSSProperties;
}

export default function MaterialIcon({ name, filled = false, className, size = 24, style }: MaterialIconProps) {
  return (
    <span
      className={clsx('material-symbols-outlined', filled && 'filled', className)}
      style={{
        fontVariationSettings: `'FILL' ${filled ? 1 : 0}, 'wght' ${filled ? 400 : 300}, 'GRAD' 0, 'opsz' 24`,
        fontSize: size,
        lineHeight: 1,
        ...style,
      }}
    >
      {name}
    </span>
  );
}
