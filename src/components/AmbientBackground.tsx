'use client';

export default function AmbientBackground() {
  return (
    <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden">
      {/* Top-left warm glow */}
      <div
        className="absolute -top-[20%] -left-[15%] w-[50vw] h-[50vw] rounded-full opacity-30"
        style={{
          background: 'radial-gradient(circle, rgba(255,182,130,0.4) 0%, rgba(255,154,158,0.15) 40%, transparent 70%)',
          animation: 'breathe 12s ease-in-out infinite alternate',
        }}
      />
      {/* Bottom-right cool glow */}
      <div
        className="absolute -bottom-[15%] -right-[10%] w-[45vw] h-[45vw] rounded-full opacity-25"
        style={{
          background: 'radial-gradient(circle, rgba(196,192,255,0.5) 0%, rgba(107,203,119,0.15) 40%, transparent 70%)',
          animation: 'breathe 15s ease-in-out infinite alternate-reverse',
        }}
      />
      {/* Center subtle pulse */}
      <div
        className="absolute top-[30%] left-[10%] w-[35vw] h-[35vw] rounded-full opacity-15"
        style={{
          background: 'radial-gradient(circle, rgba(255,220,188,0.4) 0%, transparent 60%)',
          animation: 'float 20s ease-in-out infinite',
        }}
      />
    </div>
  );
}
