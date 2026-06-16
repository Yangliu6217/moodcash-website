'use client';

import Link from 'next/link';
import { NAV_LINKS } from '@/lib/constants';
import MaterialIcon from './MaterialIcon';

export default function Navbar() {
  return (
    <>
      {/* Desktop Nav */}
      <nav className="hidden md:flex fixed top-0 left-0 right-0 z-50 items-center justify-between px-8 py-3 glass-nav mt-6 mx-auto w-[90%] max-w-[800px]">
        <Link
          href="/"
          className="font-headline-lg text-headline-lg text-primary tracking-tight scale-95 active:scale-90 transition-all duration-200"
        >
          MoodCash
        </Link>
        <div className="flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="relative text-on-surface-variant/70 hover:text-primary transition-colors duration-300 font-body-md text-sm py-1 after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1.5px] after:bg-primary after:transition-all after:duration-300 hover:after:w-full"
            >
              {link.label}
            </Link>
          ))}
        </div>
        <Link
          href="/journaling"
          className="bg-primary text-on-primary px-6 py-2 rounded-full font-body-md text-sm font-medium hover:scale-105 active:scale-95 transition-all shadow-[0_0_20px_rgba(77,65,223,0.3)] flex items-center justify-center"
        >
          开始记录
        </Link>
      </nav>

      {/* Mobile Bottom Nav */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 flex justify-center pb-6">
        <div className="flex items-center bg-white/50 backdrop-blur-2xl rounded-full mx-auto w-fit border-[0.5px] border-glass-border shadow-xl px-2 py-2">
          <Link
            href="/"
            className="flex flex-col items-center justify-center text-on-surface-variant p-4 hover:bg-surface-variant/30 rounded-full transition-all"
          >
            <MaterialIcon name="auto_awesome" size={24} />
            <span className="font-label-sm text-[10px] mt-1">首页</span>
          </Link>
          <Link
            href="/journaling"
            className="flex flex-col items-center justify-center bg-primary-container text-on-primary-container rounded-full w-14 h-14 shadow-[0_0_20px_rgba(77,65,223,0.3)] mx-2 active:scale-90 transition-transform"
          >
            <MaterialIcon name="add" filled size={24} />
          </Link>
          <Link
            href="/soul"
            className="flex flex-col items-center justify-center text-on-surface-variant p-4 hover:bg-surface-variant/30 rounded-full transition-all"
          >
            <MaterialIcon name="public" size={24} />
            <span className="font-label-sm text-[10px] mt-1">星球</span>
          </Link>
        </div>
      </nav>
    </>
  );
}
