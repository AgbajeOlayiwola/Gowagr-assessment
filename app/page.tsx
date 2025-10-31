import Header from '@/components/Header';
import Hero from '@/components/Hero';
import WinSection from '@/components/WinSection';
import PlayerProjections from '@/components/PlayerProjections';
import BenefitsSection from '@/components/BenefitsSection';
import TestimonialsSection from '@/components/TestimonialsSection';
import EcosystemSection from '@/components/EcosystemSection';
import OnboardingSection from '@/components/OnboardingSection';
import BlogSection from '@/components/BlogSection';
import Footer from '@/components/Footer';
import { getPlayerProps } from '@/lib/api';

export default async function Home() {
  const playerPropsData = await getPlayerProps(30);

  return (
    <>
      <Header />
      <main className="pt-16">
        <Hero />
        <WinSection />
        <PlayerProjections props={playerPropsData.props} />
        <BenefitsSection />
        <TestimonialsSection />
        <EcosystemSection />
        <OnboardingSection />
        <BlogSection />
      </main>
      <Footer />
    </>
  );
}
