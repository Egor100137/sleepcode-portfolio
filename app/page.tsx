"use client";
import { useState } from 'react';
import Preloader from '@/components/Preloader';
import SmoothScroll from '@/components/SmoothScroll';
import CursorTrail from '@/components/CursorTrail';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Approach from '@/components/Approach';
import ServicesGlow from '@/components/ServicesGlow';
import Works from '@/components/Works';
import Pricing from '@/components/Pricing';
import Process from '@/components/Process';
import Reviews from '@/components/Reviews';
import FinalCTA from '@/components/FinalCTA';
import Footer from '@/components/Footer';

export default function Home() {
  const [loaded, setLoaded] = useState(false);
  if (!loaded) return <Preloader onDone={() => setLoaded(true)} />;
  return (
    <div className="grain">
      <SmoothScroll />
      <CursorTrail />
      <Header />
      <main>
        <Hero />
        <Approach />
        <ServicesGlow />
        <Works />
        <Pricing />
        <Process />
        <Reviews />
        <FinalCTA />
    </main>
      <Footer />
    </div>
  );
}