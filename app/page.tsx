import type { Metadata } from 'next';
import { Navigation } from '@/components/Navigation';
import { Footer } from '@/components/Footer';
import { HeroSection } from '@/components/HeroSection';
import { FeaturesSection } from '@/components/FeaturesSection';
import { PipelineSection } from '@/components/PipelineSection';
import { PricingSection } from '@/components/PricingSection';
import { CTASection } from '@/components/CTASection';

export const metadata: Metadata = {
  title: 'RecruiterAI - AI-Powered Recruitment Platform',
  description:
    'Transform your hiring process with AI-powered CV analysis, instant ranking, and smart candidate screening. Reduce hiring time by 80%.',
};

export default function Home() {
  return (
    <>
      <Navigation />
      <main>
        <HeroSection />
        <FeaturesSection />
        <PipelineSection />
        <PricingSection />
        <CTASection />
      </main>
      <Footer />
    </>
  );
}
