import Navbar from '@/components/Navbar';
import AmbientBackground from '@/components/AmbientBackground';
import ScrollProgress from '@/components/ScrollProgress';
import BackToTop from '@/components/BackToTop';
import HeroSection from '@/components/HeroSection';
import WeChatSection from '@/components/WeChatSection';
import Footer from '@/components/Footer';

export default function HomePage() {
  return (
    <>
      <AmbientBackground />
      <ScrollProgress />
      <BackToTop />
      <Navbar />
      <main className="w-full max-w-[800px] mx-auto pt-32 pb-48 px-6 relative z-10 flex flex-col md:gap-32 gap-4">
        <HeroSection />
      </main>
      <WeChatSection />
      <Footer />
    </>
  );
}
