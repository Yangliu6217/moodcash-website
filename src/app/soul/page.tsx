'use client';

import ScrollReveal from '@/components/ScrollReveal';
import MaterialIcon from '@/components/MaterialIcon';
import BackButton from '@/components/BackButton';
import AmbientBackground from '@/components/AmbientBackground';
import ScrollProgress from '@/components/ScrollProgress';
import Footer from '@/components/Footer';
import { CONSTELLATION_NODES } from '@/lib/constants';

export default function SoulPage() {
  return (
    <>
      <ScrollProgress />
      <AmbientBackground />

      {/* Header */}
      <header className="fixed top-0 w-full z-50 bg-white/50 backdrop-blur-[24px] border-b border-glass-border shadow-sm">
        <div className="flex items-center px-6 py-4 max-w-[800px] mx-auto gap-3">
          <BackButton />
          <h1 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg text-text-ink">
            情绪星球
          </h1>
        </div>
      </header>

      <main className="relative z-10 max-w-[800px] mx-auto pt-24 pb-32 px-6">
        {/* Header */}
        <ScrollReveal>
          <div className="text-center mb-12">
            <h1 className="font-headline-lg text-headline-lg text-text-ink mb-2">情绪星球</h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant">Emotional Constellations</p>
          </div>
        </ScrollReveal>

        {/* Constellation Visualization */}
        <ScrollReveal>
          <div className="relative w-full h-[400px] mb-12">
            {/* Connection Lines (SVG) with animated dashes */}
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
              <defs>
                <style>{`
                  @keyframes dash { to { stroke-dashoffset: -20; } }
                  .constellation-line { animation: dash 8s linear infinite; }
                `}</style>
              </defs>
              <line x1="30" y1="40" x2="70" y2="25" stroke="rgba(77,65,223,0.2)" strokeWidth="0.3" strokeDasharray="3,3" className="constellation-line" />
              <line x1="30" y1="40" x2="60" y2="55" stroke="rgba(77,65,223,0.2)" strokeWidth="0.3" strokeDasharray="3,3" className="constellation-line" style={{ animationDelay: '2s' }} />
              <line x1="70" y1="25" x2="60" y2="55" stroke="rgba(77,65,223,0.2)" strokeWidth="0.3" strokeDasharray="3,3" className="constellation-line" style={{ animationDelay: '4s' }} />
              <line x1="20" y1="60" x2="30" y2="40" stroke="rgba(77,65,223,0.12)" strokeWidth="0.2" strokeDasharray="2,4" className="constellation-line" style={{ animationDelay: '1s' }} />
              <line x1="60" y1="55" x2="80" y2="70" stroke="rgba(77,65,223,0.12)" strokeWidth="0.2" strokeDasharray="2,4" className="constellation-line" style={{ animationDelay: '3s' }} />
            </svg>

            {/* Nodes */}
            {CONSTELLATION_NODES.map((node, index) => {
              const sizeMap: Record<string, string> = {
                lg: 'w-28 h-28',
                md: 'w-20 h-20',
                sm: 'w-14 h-14',
                xs: 'w-6 h-6',
              };
              return (
                <div
                  key={node.id}
                  className={`absolute ${sizeMap[node.size]} rounded-full flex flex-col items-center justify-center animate-float ${
                    node.size === 'lg' ? 'shadow-lg shadow-primary/10' : node.size === 'md' ? 'shadow-md shadow-primary/5' : ''
                  }`}
                  style={{
                    left: `${node.x}%`,
                    top: `${node.y}%`,
                    transform: 'translate(-50%, -50%)',
                    backgroundColor: node.color,
                    animationDelay: `${(index * 1.2) % 3}s`,
                  }}
                >
                  {node.icon && (
                    <MaterialIcon
                      name={node.icon}
                      className={`text-primary ${node.size === 'lg' ? 'text-3xl' : node.size === 'md' ? 'text-xl' : 'text-sm'}`}
                    />
                  )}
                  {node.label && (
                    <span className={`font-label-sm text-label-sm text-text-ink ${node.size === 'lg' ? 'mt-1' : 'text-[8px] mt-0.5'}`}>
                      {node.label}
                    </span>
                  )}
                  {node.amount && (
                    <span className="font-amount-display text-sm text-text-ink">{node.amount}</span>
                  )}
                </div>
              );
            })}
          </div>
        </ScrollReveal>

        {/* Memory Cloud Card */}
        <ScrollReveal>
          <div className="glass-panel rounded-[24px] p-6 md:p-8">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 rounded-full bg-calm-green/30 flex items-center justify-center">
                <MaterialIcon name="water_drop" className="text-primary" />
              </div>
              <div>
                <h3 className="font-headline-lg text-lg text-text-ink">Memory Cloud</h3>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  本月主导情绪：内心平静 · 餐饮支出占比 42%
                </p>
              </div>
            </div>
            <div className="flex items-center gap-4 mt-4">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-calm-green" />
                <span className="font-label-sm text-label-sm text-on-surface-variant">Calm</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-joy-pink" />
                <span className="font-label-sm text-label-sm text-on-surface-variant">Joy</span>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </main>

      <Footer />
    </>
  );
}
