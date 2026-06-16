'use client';

import { JOURNAL_ENTRIES } from '@/lib/constants';
import ScrollReveal from '@/components/ScrollReveal';
import MaterialIcon from '@/components/MaterialIcon';
import BackButton from '@/components/BackButton';
import ScrollProgress from '@/components/ScrollProgress';

const colorMap: Record<string, { border: string; dot: string; text: string; amount: string }> = {
  primary: {
    border: 'border-primary',
    dot: 'bg-primary',
    text: 'text-primary',
    amount: 'text-primary',
  },
  tertiary: {
    border: 'border-tertiary-container',
    dot: 'bg-tertiary-container',
    text: 'text-tertiary-container',
    amount: 'text-tertiary-container',
  },
  outline: {
    border: 'border-outline-variant',
    dot: 'bg-outline-variant',
    text: 'text-on-surface-variant',
    amount: 'text-on-surface-variant',
  },
};

export default function JournalPage() {
  return (
    <>
      <ScrollProgress />
      {/* Ambient Background */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[60vw] h-[60vw] rounded-full aurora-1 blur-3xl mix-blend-multiply animate-drift-1" />
        <div className="absolute bottom-[20%] right-[-10%] w-[70vw] h-[70vw] rounded-full aurora-2 blur-3xl mix-blend-multiply animate-drift-2" />
        <div className="absolute top-[30%] left-[20%] w-[50vw] h-[50vw] rounded-full aurora-3 blur-3xl mix-blend-multiply animate-drift-3" />
      </div>

      {/* Header */}
      <header className="fixed top-0 w-full z-50 bg-white/50 backdrop-blur-[24px] border-b border-glass-border shadow-sm">
        <div className="flex justify-between items-center px-6 py-4 max-w-[800px] mx-auto">
          <div className="flex items-center gap-3">
            <BackButton />
            <h1 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg bg-clip-text text-transparent bg-gradient-to-r from-primary to-tertiary-container">
              生活瞬间
            </h1>
          </div>
          <div className="flex items-center gap-4">
            <MaterialIcon name="history" className="text-primary cursor-pointer hover:opacity-80 transition-opacity" />
            <MaterialIcon name="settings" className="text-primary cursor-pointer hover:opacity-80 transition-opacity" />
          </div>
        </div>
      </header>

      {/* Journal Feed */}
      <main className="relative z-10 max-w-[800px] mx-auto pt-28 pb-32 px-6">
        <div className="relative flex flex-col gap-4">
          {/* Timeline Line */}
          <div className="absolute left-[15px] md:left-[27px] top-4 bottom-0 w-[1px] story-thread z-0 opacity-40" />

          {JOURNAL_ENTRIES.map((entry, index) => {
            const colors = colorMap[entry.color];
            return (
              <div key={entry.id} className="relative pl-10 md:pl-16 group">
                {/* Timeline Dot */}
                <div
                  className={`absolute left-[9px] md:left-[21px] top-6 w-3.5 h-3.5 rounded-full bg-surface border-[0.5px] ${colors.border} flex items-center justify-center z-10`}
                  style={{ boxShadow: `0 0 8px var(--tw-shadow-color)` }}
                >
                  <div className={`w-1.5 h-1.5 rounded-full ${colors.dot}`} />
                </div>

                {/* Glass Card */}
                <ScrollReveal delay={index * 0.12}>
                  <div className="glass-card p-5 hover:bg-white/60 transition-colors duration-300 rounded-[24px]">
                    {/* Card Header */}
                    <div className="flex justify-between items-start mb-2">
                      <div className="flex items-center gap-2 bg-surface-container-high px-3 py-1.5 rounded-full border-[0.5px] border-glass-border">
                        <span className="text-base leading-none">{entry.emoji}</span>
                        <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wide">
                          {entry.category}
                        </span>
                      </div>
                      <div className="font-label-sm text-label-sm text-secondary pt-1">
                        {entry.time}
                      </div>
                    </div>

                    {/* Card Body */}
                    <div className="py-2">
                      <p className="font-body-md text-body-md text-text-ink leading-relaxed">
                        {entry.description}
                      </p>
                    </div>

                    {/* Card Footer */}
                    <div className={`flex justify-end items-baseline mt-2 border-t border-glass-border pt-2`}>
                      <span className={`font-label-sm text-label-sm ${colors.amount} mr-1 mb-1`}>¥</span>
                      <span className={`font-amount-display ${colors.amount} text-[32px]`}>{entry.amount}</span>
                    </div>
                  </div>
                </ScrollReveal>
              </div>
            );
          })}
        </div>
      </main>

      {/* Bottom Nav */}
      <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[90%] max-w-[400px] rounded-full z-50 bg-white/50 backdrop-blur-3xl border border-glass-border shadow-lg shadow-primary/10 md:hidden">
        <div className="flex justify-around items-center p-2">
          <a href="/journal" className="flex flex-col items-center justify-center bg-primary text-on-primary rounded-full w-12 h-12 transition-all duration-300 active:scale-90 shadow-[0_4px_12px_rgba(77,65,223,0.4)]">
            <MaterialIcon name="auto_stories" filled className="text-[24px]" />
          </a>
          <a href="/soul" className="flex flex-col items-center justify-center text-on-surface-variant w-12 h-12 hover:bg-primary-container/20 rounded-full active:scale-90 transition-transform duration-200">
            <MaterialIcon name="public" className="text-[24px]" />
          </a>
          <a href="/annual-review" className="flex flex-col items-center justify-center text-on-surface-variant w-12 h-12 hover:bg-primary-container/20 rounded-full active:scale-90 transition-transform duration-200">
            <MaterialIcon name="insights" className="text-[24px]" />
          </a>
          <a href="/journaling" className="flex flex-col items-center justify-center text-on-surface-variant w-12 h-12 hover:bg-primary-container/20 rounded-full active:scale-90 transition-transform duration-200">
            <MaterialIcon name="add" className="text-[24px]" />
          </a>
        </div>
      </nav>
    </>
  );
}
