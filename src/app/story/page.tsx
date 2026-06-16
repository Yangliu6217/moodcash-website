'use client';

import Link from 'next/link';
import ScrollReveal from '@/components/ScrollReveal';
import MaterialIcon from '@/components/MaterialIcon';
import BackButton from '@/components/BackButton';
import AmbientBackground from '@/components/AmbientBackground';
import ScrollProgress from '@/components/ScrollProgress';
import Footer from '@/components/Footer';
import { STORY_BELIEFS } from '@/lib/constants';

export default function StoryPage() {
  return (
    <>
      <ScrollProgress />
      <AmbientBackground />
      <div className="fixed inset-0 aurora-bg z-[-2]" />
      <div className="fixed inset-0 bg-white/30 backdrop-blur-[60px] z-[-1]" />

      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-3 bg-white/50 backdrop-blur-3xl rounded-full mt-6 mx-auto w-[90%] max-w-[800px] border-[0.5px] border-glass-border shadow-[0_8px_32px_rgba(0,0,0,0.04)]">
        <div className="flex items-center gap-3">
          <BackButton />
          <Link href="/" className="font-headline-lg text-headline-lg text-primary tracking-tight drop-shadow-sm">
            MoodCash
          </Link>
        </div>
        <Link
          href="/journaling"
          className="bg-gradient-to-r from-primary to-surface-tint text-on-primary px-6 py-2 rounded-full font-label-sm text-label-sm shadow-[0_4px_12px_rgba(77,65,223,0.3)] hover:scale-105 active:scale-95 transition-all duration-300 hidden md:flex items-center justify-center"
        >
          Begin Journal
        </Link>
      </header>

      <main className="w-full max-w-[800px] mx-auto px-6 pt-32 pb-8 relative flex flex-col gap-8">
        {/* Hero Quote */}
        <section className="min-h-[614px] flex flex-col justify-center items-center text-center relative mb-12">
          <ScrollReveal>
            <div className="glass-panel rounded-[32px] p-12 max-w-[600px] relative overflow-hidden">
              <div className="absolute inset-0 bg-primary/5 blur-3xl rounded-full mix-blend-multiply" />
              <h1
                className="font-display-lg text-display-lg text-text-ink relative z-10 mb-6"
                style={{ fontSize: '48px', lineHeight: 1.4, letterSpacing: '-0.01em' }}
              >
                &ldquo;因为每一笔消费，都藏着一个未被听见的故事。&rdquo;
              </h1>
              <p className="font-story-quote text-story-quote text-on-surface-variant relative z-10">
                我们不只记录数字，我们倾听生活。
              </p>
            </div>
          </ScrollReveal>
        </section>

        {/* Origin Story */}
        <ScrollReveal>
          <section className="flex flex-col gap-4 glass-panel rounded-[24px] p-8 md:p-12 mb-12 transform hover:translate-y-[-4px] transition-transform duration-500">
            <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-primary mb-4">
              源起：寻找灵魂的镜子
            </h2>
            <div className="space-y-6 font-body-lg text-body-lg text-on-surface-variant">
              <p>
                无数次，我们在冰冷的表格和刺眼的赤字中感到疲惫。传统的记账工具像是一位严厉的审计员，只关心结果，不问缘由。
              </p>
              <p>
                我们——一群设计师与心理学者——开始反思：为什么人们总是放弃记账？因为那些数字无法反映我们购买一杯咖啡时的疲惫，也无法映射为心爱之人挑选礼物时的喜悦。
              </p>
              <p>
                MoodCash 由此诞生。它不是一本账簿，而是一本日记。它以柔和的光影和安静的陪伴，成为你审视内心的温暖镜面。
              </p>
            </div>
            <div className="mt-8 rounded-2xl overflow-hidden h-64 relative glass-panel rotate-1">
              <img
                alt="记录的过程"
                className="w-full h-full object-cover opacity-80 mix-blend-luminosity"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDsPCBjm0E437GN1zzvwNpTu5Iz5ZIBW8iDRk3d3ZTO5kdVeeFinV6VtyF2m_5sGhCIDDLjd4ve_KC56xp9MCdHpqnNqsEc1PdX_kDRBQvMp9F8Emzz9fx2pkSo343dsWSkjQ6v57TK1Z9_K--mUeiflanqFVUHCsYY1Sm6sXvZNjG-mkn7CjMhotxX3kVWTE4jK__N3c8DMYECKvNf5lUzatS8PYZ3wNm2W1pPwZZbLuC0ho4SWHQqAaD1eMBNRXF_udAA0C-5hUIN"
              />
            </div>
          </section>
        </ScrollReveal>

        {/* Philosophy Bento Grid */}
        <section className="mb-12">
          <ScrollReveal>
            <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-text-ink text-center mb-8">
              我们的信念
            </h2>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {STORY_BELIEFS.map((belief, index) => (
              <ScrollReveal key={belief.title} delay={index * 0.1}>
                <div
                  className={`glass-panel rounded-[24px] p-6 flex flex-col gap-4 relative overflow-hidden group ${
                    belief.span || ''
                  }`}
                >
                  <div
                    className="absolute -right-8 -top-8 w-32 h-32 rounded-full blur-2xl opacity-50 group-hover:opacity-80 transition-opacity"
                    style={{ backgroundColor: belief.glowColor }}
                  />
                  <MaterialIcon
                    name={belief.icon}
                    filled={belief.filled}
                    className="text-primary text-3xl"
                    size={32}
                  />
                  <h3 className="font-headline-lg text-2xl text-text-ink">{belief.title}</h3>
                  <p className="font-body-md text-body-md text-on-surface-variant">
                    {belief.description}
                  </p>
                  {belief.span && (
                    <div className="flex-grow rounded-xl overflow-hidden mt-4 bg-white/20 relative rotate-1">
                      <img
                        alt="抽象倒影"
                        className="absolute inset-0 w-full h-full object-cover mix-blend-overlay opacity-60"
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuD3hOQbEWIO7_rKHa0QZ6e9OcDFSVXdYfBkxFQhVaxotIDTh-2jtrqjzyzsHrFHO7cu_mt-PB9Eyrn12ep2a69qMV1bNgDTDhfRXcpM_QJWdUXJzrkAmkvzqX7ZWPht5fE4jt3iFMRuUZ5XH7zd-wmWYwm-ZmfvQCAnlbZJAmfTcuob8a4kcOQCLXh085r2YiktlUYt1kCzS90QeatiNx-PnsHglr45p4Rr5Prz6W9Fkvp1AFn2f12bm_3gWa1Nbqbo9wxPzApZeA8F"
                      />
                    </div>
                  )}
                </div>
              </ScrollReveal>
            ))}
          </div>
        </section>

        {/* CTA */}
        <ScrollReveal>
          <section className="text-center mb-12">
            <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-text-ink mb-6">
              准备好书写你的故事了吗？
            </h2>
            <Link
              href="/journaling"
              className="inline-flex bg-gradient-to-r from-primary to-surface-tint text-on-primary px-8 py-3 rounded-full font-label-sm text-label-sm shadow-[0_4px_12px_rgba(77,65,223,0.3)] hover:scale-105 active:scale-95 transition-all duration-300"
            >
              Begin Journaling
            </Link>
          </section>
        </ScrollReveal>
      </main>

      <Footer />
    </>
  );
}
