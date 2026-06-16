import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="w-full py-16 px-6 relative z-0 mt-20">
      <div className="max-w-[800px] mx-auto">
        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-surface-container-high to-transparent mb-12" />

        {/* Top Row */}
        <div className="flex flex-col md:flex-row justify-between items-start gap-8 mb-10">
          {/* Brand */}
          <div>
            <Link href="/" className="font-headline-lg text-xl text-primary hover:opacity-80 transition-opacity inline-block mb-3">
              MoodCash
            </Link>
            <p className="font-body-md text-sm text-on-surface-variant/60 max-w-xs">
              你的故事，值得被温柔记录。
            </p>
          </div>

          {/* Links Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-x-12 gap-y-3">
            <Link href="/story" className="font-body-md text-sm text-on-surface-variant hover:text-primary transition-colors">
              品牌故事
            </Link>
            <Link href="/journal" className="font-body-md text-sm text-on-surface-variant hover:text-primary transition-colors">
              生活瞬间
            </Link>
            <Link href="/soul" className="font-body-md text-sm text-on-surface-variant hover:text-primary transition-colors">
              情绪星球
            </Link>
            <Link href="#" className="font-body-md text-sm text-on-surface-variant hover:text-primary transition-colors">
              隐私政策
            </Link>
            <Link href="#" className="font-body-md text-sm text-on-surface-variant hover:text-primary transition-colors">
              服务条款
            </Link>
            <Link href="#" className="font-body-md text-sm text-on-surface-variant hover:text-primary transition-colors">
              帮助中心
            </Link>
          </div>
        </div>

        {/* Bottom Row */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 pt-6 border-t border-surface-container-high/50">
          <p className="font-label-sm text-xs text-on-surface-variant/40">
            © 2026 MoodCash. 记录生活的温度。
          </p>
          <div className="flex items-center gap-4">
            <span className="font-label-sm text-xs text-on-surface-variant/40">用 ❤️ 制作</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
