import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

import Hero from '../components/Hero/Hero';
import EngagementSection from '../components/EngagementSection/EngagementSection';
import HowItWorksSection from '../components/HowItWorksSection/HowItWorksSection';
import OnboardingSection from '../components/OnboardingSection/OnboardingSection';
import CtaBannerSection from '../components/CtaBannerSection/CtaBannerSection';
import ProofSection from '../components/ProofSection/ProofSection';
import TestimonialsSection from '../components/TestimonialsSection/TestimonialsSection';
import FaqSection from '../components/FaqSection/FaqSection';
import BottomCtaSection from '../components/BottomCtaSection/BottomCtaSection';
import ConsultationSection from '../components/ConsultationSection/ConsultationSection';
import Footer from '../components/Footer/Footer';

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  const mainRef = useRef(null);

  useEffect(() => {
    // Initialize Lenis Smooth Scroll
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 2,
    });

    lenis.on('scroll', ScrollTrigger.update);

    const updateLenis = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(updateLenis);
    gsap.ticker.lagSmoothing(0);

    const ctx = gsap.context(() => {
      // Lenis smooth scroll active with GSAP ScrollTrigger
    }, mainRef);

    return () => {
      ctx.revert();
      gsap.ticker.remove(updateLenis);
      lenis.destroy();
    };
  }, []);

  return (
    <main ref={mainRef} className="home-page-main">
      <Hero />
      <EngagementSection />
      <HowItWorksSection />
      <OnboardingSection />
      <CtaBannerSection />
      <ProofSection />
      <TestimonialsSection />
      <FaqSection />
      <BottomCtaSection />
      <ConsultationSection />
      <Footer />
    </main>
  );
}
