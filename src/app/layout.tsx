import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'MoodCash - 记录生活的温度',
  description:
    '并非冰冷的记账工具，而是感知生活的温度。在每一笔账单背后，发现灵魂的回响。MoodCash 帮你记录消费背后的情绪故事。',
  keywords: ['MoodCash', '情绪记账', '生活记录', '情感日记', '消费记录', '心情追踪'],
  authors: [{ name: 'MoodCash' }],
  icons: {
    icon: '/favicon.svg',
  },
  openGraph: {
    title: 'MoodCash - 记录生活的温度',
    description: '记下消费，也记下心情。并非冰冷的记账工具，而是感知生活的温度。',
    type: 'website',
    locale: 'zh_CN',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN" className="light">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Noto+Sans+SC:wght@300;400;500;600;700&family=Noto+Serif+SC:wght@400;500;600;700&family=DM+Serif+Display:ital@0;1&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-background text-on-background min-h-screen relative overflow-x-hidden antialiased">
        {children}
      </body>
    </html>
  );
}
