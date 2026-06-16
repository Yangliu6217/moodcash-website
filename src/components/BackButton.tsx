'use client';

import { useRouter, usePathname } from 'next/navigation';
import MaterialIcon from './MaterialIcon';

interface BackButtonProps {
  className?: string;
}

export default function BackButton({ className = '' }: BackButtonProps) {
  const router = useRouter();
  const pathname = usePathname();

  const handleClick = () => {
    if (pathname !== '/') {
      router.push('/');
    }
  };

  return (
    <button
      onClick={handleClick}
      className={`flex items-center gap-1 text-primary hover:opacity-80 active:scale-95 transition-all duration-200 ${className}`}
    >
      <MaterialIcon name="arrow_back" size={24} />
    </button>
  );
}
