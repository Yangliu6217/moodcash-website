'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import ScrollReveal from './ScrollReveal';
import MaterialIcon from './MaterialIcon';
import ProductFeatures from './ProductFeatures';
import SocialProof from './SocialProof';

function PhoneMockup() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40, rotateX: 10 }}
      animate={{ opacity: 1, y: 0, rotateX: 0 }}
      transition={{ duration: 0.8, delay: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="relative mx-auto w-[260px] md:w-[300px]"
      style={{ perspective: '1000px' }}
    >
      {/* Phone Frame */}
      <div className="relative bg-text-ink rounded-[36px] p-3 shadow-2xl shadow-text-ink/20">
        {/* Notch */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-28 h-7 bg-text-ink rounded-b-2xl z-10" />
        {/* Screen */}
        <div className="bg-surface rounded-[28px] overflow-hidden relative">
          {/* Status Bar */}
          <div className="flex justify-between items-center px-6 pt-10 pb-2">
            <span className="text-[10px] font-label-sm text-on-surface-variant">9:41</span>
            <div className="flex gap-1">
              <div className="w-3 h-2 bg-on-surface-variant/40 rounded-sm" />
              <div className="w-1 h-2 bg-on-surface-variant/40 rounded-sm" />
            </div>
          </div>

          {/* App Header */}
          <div className="px-5 pb-3">
            <p className="font-label-sm text-[10px] text-on-surface-variant/60 tracking-wider">今天 · 12月15日</p>
          </div>

          {/* Journal Card */}
          <div className="mx-4 mb-4 bg-white/80 backdrop-blur-sm rounded-2xl p-4 border border-white/60 shadow-sm">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center">
                <span className="text-sm">☕</span>
              </div>
              <div>
                <p className="font-label-sm text-[10px] text-on-surface-variant">午后时光</p>
                <p className="font-label-sm text-[9px] text-on-surface-variant/50">Coffee Shop</p>
              </div>
              <span className="ml-auto font-label-sm text-[11px] text-primary font-semibold">¥32</span>
            </div>
            <p className="font-body-md text-[11px] leading-relaxed text-text-ink/80">
              窗外微雨，一杯拿铁的温度刚好。看着路人匆匆，难得的片刻宁静。
            </p>
            <div className="mt-3 flex items-center gap-1">
              <div className="w-4 h-4 rounded-full bg-calm-green/40 flex items-center justify-center">
                <span className="text-[8px]">😌</span>
              </div>
              <span className="font-label-sm text-[8px] text-on-surface-variant/50">平静</span>
            </div>
          </div>

          {/* Second Card Preview */}
          <div className="mx-4 mb-4 bg-white/50 backdrop-blur-sm rounded-2xl p-4 border border-white/40 shadow-sm opacity-70">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-7 h-7 rounded-full bg-tertiary-container/10 flex items-center justify-center">
                <span className="text-sm">📚</span>
              </div>
              <div>
                <p className="font-label-sm text-[10px] text-on-surface-variant">晨间启示</p>
                <p className="font-label-sm text-[9px] text-on-surface-variant/50">Bookstore</p>
              </div>
              <span className="ml-auto font-label-sm text-[11px] text-tertiary-container font-semibold">¥58</span>
            </div>
            <p className="font-body-md text-[11px] leading-relaxed text-text-ink/60">
              买了一本期待已久的书。纸张的触感和墨香...
            </p>
          </div>

          {/* Bottom Nav */}
          <div className="flex justify-around items-center py-3 border-t border-surface-container-high/50">
            <div className="flex flex-col items-center gap-0.5">
              <MaterialIcon name="auto_stories" size={16} className="text-primary" />
              <span className="text-[7px] text-primary font-label-sm">记录</span>
            </div>
            <div className="flex flex-col items-center gap-0.5">
              <MaterialIcon name="public" size={16} className="text-on-surface-variant/40" />
              <span className="text-[7px] text-on-surface-variant/40 font-label-sm">星球</span>
            </div>
            <div className="flex flex-col items-center gap-0.5">
              <MaterialIcon name="bar_chart" size={16} className="text-on-surface-variant/40" />
              <span className="text-[7px] text-on-surface-variant/40 font-label-sm">回顾</span>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Emotion Bubble */}
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -right-6 top-16 w-14 h-14 rounded-2xl bg-white/80 backdrop-blur-md border border-white/60 shadow-lg flex flex-col items-center justify-center"
      >
        <span className="text-lg">😌</span>
        <span className="text-[7px] font-label-sm text-primary">平静</span>
      </motion.div>

      {/* Floating Amount Bubble */}
      <motion.div
        animate={{ y: [0, 6, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        className="absolute -left-8 bottom-24 w-20 h-12 rounded-xl bg-white/80 backdrop-blur-md border border-white/60 shadow-lg flex items-center justify-center"
      >
        <span className="font-amount-display text-sm text-primary">¥32</span>
      </motion.div>
    </motion.div>
  );
}

export default function HeroSection() {
  return (
    <>
      {/* Hero */}
      <section className="min-h-[85vh] flex flex-col items-center justify-center text-center relative pt-20 md:pt-0">
        {/* Headline */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="relative z-10 mb-6"
        >
          <h1 className="font-display-lg text-[40px] md:text-[56px] lg:text-[68px] text-text-ink leading-[1.15] mb-6">
            记下消费，
            <br />
            <span className="text-primary">也记下心情</span>
          </h1>
        </motion.div>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="font-body-lg text-body-lg text-on-surface-variant max-w-lg mx-auto mb-10 leading-relaxed"
        >
          每一笔消费背后，都藏着一个情绪故事。
          <br className="hidden md:block" />
          MoodCash 帮你记录生活的温度。
        </motion.p>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="flex flex-col sm:flex-row items-center gap-4 mb-16"
        >
          <Link
            href="/journaling"
            className="bg-primary text-on-primary px-8 py-3.5 rounded-full font-label-sm text-sm hover:scale-105 active:scale-95 transition-all shadow-[0_4px_24px_rgba(77,65,223,0.35)] flex items-center gap-2"
          >
            免费开始记录
            <MaterialIcon name="arrow_forward" size={18} />
          </Link>
        </motion.div>

        {/* Phone Mockup */}
        <PhoneMockup />
      </section>

      {/* Manifesto */}
      <section className="my-20 md:my-32">
        <ScrollReveal>
          <div className="glass-panel rounded-[32px] p-8 md:p-14 text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-tertiary-container/5" />
            <div className="relative z-10">
              <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-8">
                <MaterialIcon name="self_improvement" size={28} className="text-primary" />
              </div>
              <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-text-ink mb-6 leading-snug">
                这不是一本账单，
                <br />
                而是一面镜子。
              </h2>
              <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed max-w-xl mx-auto">
                传统财务应用追踪金钱，而我们记录瞬间。每一次消费都是情感的折射——是一刻惊喜、一份慰藉，或是一步迈向内心的宁静。
              </p>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* Product Features */}
      <ProductFeatures />

      {/* Journal Preview Cards */}
      <section className="flex flex-col gap-8 mb-16">
        <div className="text-center mb-4">
          <ScrollReveal>
            <p className="font-label-sm text-xs text-primary tracking-widest uppercase mb-3">生活片段</p>
            <h3 className="font-story-quote text-story-quote text-text-ink">
              每一笔记录都是一段记忆
            </h3>
          </ScrollReveal>
        </div>

        {[
          { emoji: '☕', label: '08:30 AM · Coffee Shop', amount: 32, desc: '"一杯温热的拿铁，内心平静。早晨的阳光刚好洒在桌上。"', dot: 'bg-joy-pink', iconBg: 'bg-primary/10' },
          { emoji: '🌿', label: '04:15 PM · Florist', amount: 88, desc: '"买了一束洋桔梗，送给疲惫的自己。生活需要一些无用的美好。"', dot: 'bg-calm-green', iconBg: 'bg-tertiary-container/10' },
        ].map((entry, index) => (
          <div key={index} className="relative border-l-[1px] border-primary/10 ml-6 md:ml-12 pl-8 pb-4">
            <div className={`absolute left-[-6px] top-6 w-3 h-3 rounded-full ${entry.dot}`} />
            <ScrollReveal delay={index * 0.15}>
              <div className="glass-panel p-6 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300 rounded-[24px] group">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className={`w-9 h-9 rounded-xl ${entry.iconBg} flex items-center justify-center`}>
                      <span className="text-base">{entry.emoji}</span>
                    </div>
                    <span className="font-label-sm text-xs text-on-surface-variant">
                      {entry.label}
                    </span>
                  </div>
                  <span className="font-amount-display text-xl text-text-ink group-hover:text-primary transition-colors">
                    ¥{entry.amount}
                  </span>
                </div>
                <p className="font-body-md text-sm text-on-surface-variant leading-relaxed">
                  {entry.desc}
                </p>
              </div>
            </ScrollReveal>
          </div>
        ))}
      </section>

      {/* Social Proof */}
      <SocialProof />
    </>
  );
}
