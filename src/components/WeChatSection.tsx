'use client';

import ScrollReveal from './ScrollReveal';
import MaterialIcon from './MaterialIcon';

export default function WeChatSection() {
  return (
    <section className="w-full max-w-[800px] mx-auto px-6 mb-20">
      <ScrollReveal>
        <div className="relative rounded-[32px] overflow-hidden">
          {/* Background Gradient */}
          <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary-container to-tertiary-container opacity-90" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.15)_0%,transparent_50%)]" />

          <div className="relative z-10 p-8 md:p-12 flex flex-col items-center gap-6 text-center">
            {/* Icon */}
            <div className="w-14 h-14 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center overflow-hidden">
              <img src="/favicon.svg" alt="MoodCash" className="w-10 h-10" />
            </div>

            {/* Text */}
            <div>
              <h3 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-white mb-2">
                在微信搜一搜
              </h3>
              <p className="font-body-md text-sm text-white/70">
                遇见更温情的自己
              </p>
            </div>

            {/* Search Bar Mock */}
            <div className="w-full max-w-sm bg-white/20 backdrop-blur-md rounded-full px-5 py-3 flex items-center gap-3 border border-white/20">
              <MaterialIcon name="search" size={20} className="text-white/80" />
              <span className="font-body-md text-sm text-white/90">MoodCash</span>
              <div className="ml-auto bg-white text-primary px-4 py-1.5 rounded-full font-label-sm text-xs font-semibold">
                搜索
              </div>
            </div>

            {/* Trust Badge */}
            <p className="font-label-sm text-[10px] text-white/50 tracking-wider">
              微信官方认证 · 安全可信
            </p>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
