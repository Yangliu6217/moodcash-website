'use client';

import { motion } from 'framer-motion';
import ScrollReveal from './ScrollReveal';
import MaterialIcon from './MaterialIcon';

const FEATURES = [
  {
    icon: 'auto_stories',
    title: '情绪日记',
    description: '每一笔消费都配一段心情文字，让记账变成写日记。',
    color: '#4d41df',
    bgColor: 'rgba(77,65,223,0.08)',
    mockContent: (
      <div className="bg-white/60 rounded-xl p-3 border border-white/40">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-xs">☕</span>
          <span className="text-[9px] text-on-surface-variant/60 font-label-sm">午后时光</span>
          <span className="ml-auto text-[9px] text-primary font-label-sm">¥32</span>
        </div>
        <p className="text-[9px] text-text-ink/60 leading-relaxed">窗外微雨，拿铁温度刚好...</p>
      </div>
    ),
  },
  {
    icon: 'public',
    title: '情绪星球',
    description: '用星座图可视化你的情绪消费，发现生活的模式。',
    color: '#a16823',
    bgColor: 'rgba(161,104,35,0.08)',
    mockContent: (
      <div className="relative h-16 flex items-center justify-center">
        <div className="w-8 h-8 rounded-full bg-calm-green/30 absolute left-4 top-2" />
        <div className="w-6 h-6 rounded-full bg-joy-pink/30 absolute right-6 top-0" />
        <div className="w-10 h-10 rounded-full bg-sad-blue/20 absolute bottom-0 left-1/2 -translate-x-1/2" />
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 40">
          <line x1="25" y1="15" x2="50" y2="30" stroke="rgba(77,65,223,0.15)" strokeWidth="0.5" strokeDasharray="2,2" />
          <line x1="75" y1="10" x2="50" y2="30" stroke="rgba(77,65,223,0.15)" strokeWidth="0.5" strokeDasharray="2,2" />
        </svg>
      </div>
    ),
  },
  {
    icon: 'calendar_month',
    title: '年度回顾',
    description: '用数据和故事回顾一年的情绪轨迹，看见成长。',
    color: '#4d41df',
    bgColor: 'rgba(77,65,223,0.08)',
    mockContent: (
      <div className="text-center">
        <p className="text-[8px] text-on-surface-variant/50 font-label-sm mb-1">年度支出</p>
        <p className="text-[14px] font-amount-display text-primary">¥142,850</p>
        <div className="flex justify-center gap-2 mt-2">
          {['45%', '35%', '20%'].map((p, i) => (
            <div key={i} className="flex items-center gap-1">
              <div className={`w-1.5 h-1.5 rounded-full ${['bg-[#ffb86c]', 'bg-[#6bcb77]', 'bg-[#a1c4fd]'][i]}`} />
              <span className="text-[7px] text-on-surface-variant/40">{p}</span>
            </div>
          ))}
        </div>
      </div>
    ),
  },
  {
    icon: 'lock',
    title: '封存记忆',
    description: '为每段回忆设定金额，锁住那些值得珍藏的瞬间。',
    color: '#a16823',
    bgColor: 'rgba(161,104,35,0.08)',
    mockContent: (
      <div className="text-center">
        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-2">
          <MaterialIcon name="lock" size={16} className="text-primary" />
        </div>
        <p className="text-[10px] text-primary font-amount-display">¥88.00</p>
        <p className="text-[7px] text-on-surface-variant/50 mt-1">已封存 · 2024.12.15</p>
      </div>
    ),
  },
];

export default function ProductFeatures() {
  return (
    <section className="my-20 md:my-28">
      <ScrollReveal>
        <div className="text-center mb-12">
          <p className="font-label-sm text-xs text-primary tracking-widest uppercase mb-3">核心功能</p>
          <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-text-ink mb-4">
            不只是记账，更是生活
          </h2>
          <p className="font-body-md text-sm text-on-surface-variant max-w-md mx-auto">
            四个核心功能，帮你记录消费背后的情绪故事
          </p>
        </div>
      </ScrollReveal>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {FEATURES.map((feature, index) => (
          <ScrollReveal key={feature.title} delay={index * 0.1}>
            <motion.div
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              className="glass-panel rounded-[24px] p-6 group cursor-default"
            >
              <div className="flex items-start gap-4">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                  style={{ backgroundColor: feature.bgColor }}
                >
                  <MaterialIcon name={feature.icon} size={20} style={{ color: feature.color }} />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-headline-lg text-base text-text-ink mb-1">{feature.title}</h3>
                  <p className="font-body-md text-xs text-on-surface-variant leading-relaxed">{feature.description}</p>
                </div>
              </div>
              <div className="mt-4 bg-surface-container-low/50 rounded-xl p-3 border border-surface-container-high/30">
                {feature.mockContent}
              </div>
            </motion.div>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
