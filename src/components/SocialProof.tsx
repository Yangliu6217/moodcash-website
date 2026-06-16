'use client';

import ScrollReveal from './ScrollReveal';

const STATS = [
  { number: '50,000+', label: '情绪记录' },
  { number: '12,000+', label: '生活瞬间' },
  { number: '8,500+', label: '封存记忆' },
];

const TESTIMONIALS = [
  {
    text: '终于有一款记账App让我觉得记账不是负担，而是在和自己对话。',
    author: '小鹿',
    role: '设计师',
    emoji: '🦌',
  },
  {
    text: '每天记录一笔消费和心情，半年后回看，发现自己的情绪模式好有趣。',
    author: '阿树',
    role: '产品经理',
    emoji: '🌳',
  },
  {
    text: '年度回顾让我第一次认真审视自己一年的消费和情绪，很有仪式感。',
    author: '月光',
    role: '自由撰稿人',
    emoji: '🌙',
  },
];

export default function SocialProof() {
  return (
    <section className="my-20 md:my-28">
      {/* Stats */}
      <ScrollReveal>
        <div className="flex justify-center gap-8 md:gap-16 mb-16">
          {STATS.map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="font-amount-display text-2xl md:text-3xl text-primary mb-1">{stat.number}</p>
              <p className="font-label-sm text-xs text-on-surface-variant">{stat.label}</p>
            </div>
          ))}
        </div>
      </ScrollReveal>

      {/* Testimonials */}
      <ScrollReveal>
        <div className="text-center mb-8">
          <p className="font-label-sm text-xs text-primary tracking-widest uppercase mb-3">用户心声</p>
          <h3 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-text-ink">
            他们在用 MoodCash 记录生活
          </h3>
        </div>
      </ScrollReveal>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {TESTIMONIALS.map((t, index) => (
          <ScrollReveal key={t.author} delay={index * 0.1}>
            <div className="glass-panel rounded-[20px] p-5 h-full flex flex-col">
              <p className="font-body-md text-sm text-on-surface-variant leading-relaxed flex-1 mb-4">
                &ldquo;{t.text}&rdquo;
              </p>
              <div className="flex items-center gap-3 pt-3 border-t border-surface-container-high/50">
                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                  <span className="text-sm">{t.emoji}</span>
                </div>
                <div>
                  <p className="font-label-sm text-xs text-text-ink font-semibold">{t.author}</p>
                  <p className="font-label-sm text-[10px] text-on-surface-variant">{t.role}</p>
                </div>
              </div>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
