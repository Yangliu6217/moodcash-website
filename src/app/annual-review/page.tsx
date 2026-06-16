'use client';

import { useRouter } from 'next/navigation';
import ScrollReveal from '@/components/ScrollReveal';
import MaterialIcon from '@/components/MaterialIcon';
import { useCountUp } from '@/hooks/useCountUp';
import { EMOTION_ORBIT, ANNUAL_MEMORIES } from '@/lib/constants';

export default function AnnualReviewPage() {
  const router = useRouter();
  const expense = useCountUp(142850, 2500);
  const income = useCountUp(215400, 2500);

  const goBack = () => {
    router.push('/');
  };

  return (
    <>
      {/* Ambient Background */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-[60vh] bg-gradient-to-b from-primary/5 to-transparent" />
        <div className="absolute top-[-10%] right-[-10%] w-[50vw] h-[50vw] rounded-full bg-joy-pink blur-[120px] animate-breathe mix-blend-multiply opacity-30" />
      </div>

      {/* Header */}
      <header className="fixed top-0 w-full z-50 bg-white/50 backdrop-blur-[24px] border-b border-glass-border shadow-sm">
        <div className="flex items-center px-6 py-4 max-w-[800px] mx-auto">
          <button onClick={goBack} className="text-primary hover:opacity-80 active:scale-95 transition-all mr-4">
            <MaterialIcon name="arrow_back" />
          </button>
          <h1 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg text-text-ink">
            2024 年度回顾
          </h1>
        </div>
      </header>

      <main className="relative z-10 max-w-[800px] mx-auto pt-24 pb-32 px-6">
        {/* Hero */}
        <ScrollReveal>
          <section className="text-center py-16">
            <div className="flex items-center justify-center gap-2 mb-4">
              <MaterialIcon name="auto_awesome" className="text-primary" size={20} />
              <span className="font-label-sm text-label-sm text-primary tracking-wider">年度生活回顾</span>
            </div>
            <h1 className="font-display-lg text-display-lg md:text-[64px] text-text-ink leading-tight mb-4">
              2024
            </h1>
            <h2 className="font-headline-lg text-headline-lg md:text-[40px] text-primary mb-8">
              年度生活回顾
            </h2>
            <p className="font-story-quote text-story-quote text-on-surface-variant">
              &ldquo;在数字与情绪之间，
              <br />
              寻找您一年的回响。&rdquo;
            </p>
            <MaterialIcon name="expand_more" className="text-on-surface-variant/50 mt-8 animate-bounce" size={32} />
          </section>
        </ScrollReveal>

        {/* Financial Summary */}
        <ScrollReveal>
          <section className="glass-panel rounded-[32px] p-8 md:p-12 text-center mb-16 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-tertiary-container/5" />
            <div className="relative z-10">
              <p className="font-label-sm text-label-sm text-on-surface-variant mb-2 tracking-wider">总计支出</p>
              <div ref={expense.ref} className="font-amount-display text-[48px] md:text-[64px] text-primary mb-6">
                ¥{expense.count.toLocaleString()}.00
              </div>
              <p className="font-label-sm text-label-sm text-on-surface-variant mb-2 tracking-wider">总计收入</p>
              <div ref={income.ref} className="font-amount-display text-[32px] md:text-[40px] text-text-ink">
                ¥{income.count.toLocaleString()}.00
              </div>
            </div>
          </section>
        </ScrollReveal>

        {/* Emotion Orbit */}
        <ScrollReveal>
          <section className="text-center mb-16">
            <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-text-ink mb-2">
              年度情绪轨道
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant mb-12">
              每一次消费，都是一次情绪的振荡。
            </p>

            {/* Orbit Visualization */}
            <div className="relative w-full h-[300px] mb-8">
              {/* Center Heart */}
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center z-10">
                <MaterialIcon name="favorite" className="text-primary" size={28} />
              </div>

              {/* Orbiting Emotions */}
              {EMOTION_ORBIT.map((emotion, index) => {
                const angles = [30, 150, 270];
                const radius = 100;
                const angle = (angles[index] * Math.PI) / 180;
                const x = Math.cos(angle) * radius;
                const y = Math.sin(angle) * radius;

                return (
                  <div
                    key={emotion.label}
                    className="absolute left-1/2 top-1/2 animate-float"
                    style={{
                      transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`,
                      animationDelay: `${index * 2}s`,
                    }}
                  >
                    <div
                      className="w-12 h-12 rounded-full flex items-center justify-center"
                      style={{ backgroundColor: `${emotion.color}30` }}
                    >
                      <div
                        className="w-4 h-4 rounded-full"
                        style={{ backgroundColor: emotion.color }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Legend */}
            <div className="flex items-center justify-center gap-6">
              {EMOTION_ORBIT.map((emotion) => (
                <div key={emotion.label} className="flex items-center gap-2">
                  <div
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: emotion.color }}
                  />
                  <span className="font-label-sm text-label-sm text-on-surface-variant">
                    {emotion.label} {emotion.percent}%
                  </span>
                </div>
              ))}
            </div>
          </section>
        </ScrollReveal>

        {/* Annual Memories */}
        <ScrollReveal>
          <section className="mb-16">
            <div className="text-center mb-8">
              <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-text-ink mb-2">
                年度瞬间
              </h2>
              <p className="font-body-md text-body-md text-on-surface-variant">
                那些闪光的记忆碎片。
              </p>
            </div>

            <div className="flex flex-col gap-6">
              {ANNUAL_MEMORIES.map((memory, index) => (
                <ScrollReveal key={memory.date} delay={index * 0.15}>
                  <div
                    className={`glass-panel rounded-[24px] overflow-hidden ${
                      index % 2 === 0 ? 'md:ml-16' : 'md:mr-16'
                    }`}
                  >
                    <div className="relative h-48 overflow-hidden">
                      <img
                        alt={memory.title}
                        className="w-full h-full object-cover"
                        src={memory.image}
                      />
                      <div
                        className="absolute top-4 left-4 text-white px-3 py-1 rounded-full font-label-sm text-label-sm"
                        style={{ backgroundColor: memory.tagColor }}
                      >
                        {memory.tag}
                      </div>
                    </div>
                    <div className="p-6">
                      <p className="font-label-sm text-label-sm text-on-surface-variant mb-2">
                        {memory.date}
                      </p>
                      <h3 className="font-headline-lg text-lg text-text-ink mb-2">
                        {memory.title}
                      </h3>
                      <p className="font-body-md text-body-md text-on-surface-variant mb-4">
                        {memory.description}
                      </p>
                      <span className="font-amount-display text-amount-display text-primary">
                        ¥{memory.amount.toLocaleString()}
                      </span>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </section>
        </ScrollReveal>

        {/* Footer */}
        <ScrollReveal>
          <footer className="text-center py-12">
            <MaterialIcon name="bookmark" className="text-primary/30 mb-4" size={32} />
            <p className="font-headline-lg text-headline-lg text-text-ink mb-2">
              MoodCash, 记录生活的温度。
            </p>
            <p className="font-body-md text-body-md text-on-surface-variant opacity-60">
              © 2024 MoodCash. Cultivating financial mindfulness.
            </p>
          </footer>
        </ScrollReveal>
      </main>
    </>
  );
}
