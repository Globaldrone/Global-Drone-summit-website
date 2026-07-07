'use client';

import { useState, useEffect } from 'react';
import LoadingScreen from '@/components/LoadingScreen';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import MissionStatement from '@/components/MissionStatement';
import GlobalImpact from '@/components/GlobalImpact';
import WhyAttend from '@/components/WhyAttend';
import DroneShowcase from '@/components/DroneShowcase';
import ConferenceTracks from '@/components/ConferenceTracks';
import Speakers from '@/components/Speakers';
import EventTimeline from '@/components/EventTimeline';
import StartupPavilion from '@/components/StartupPavilion';
import DroneDemonstrations from '@/components/DroneDemonstrations';
import Partners from '@/components/Partners';
import RegistrationCTA from '@/components/RegistrationCTA';
import Footer from '@/components/Footer';
import ParticleField from '@/components/ParticleField';
import GridOverlay from '@/components/GridOverlay';
import SmoothScroll from '@/components/SmoothScroll';

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 4000);
    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return <LoadingScreen onComplete={() => setIsLoading(false)} />;
  }

  return (
    <SmoothScroll>
      <main className="relative min-h-screen bg-midnight-black">
        <GridOverlay />
        <ParticleField />
        <Navbar />
        <HeroSection />
        <MissionStatement />
        <GlobalImpact />
        <WhyAttend />
        <DroneShowcase />
        <ConferenceTracks />
        <Speakers />
        <EventTimeline />
        <StartupPavilion />
        <DroneDemonstrations />
        <Partners />
        <RegistrationCTA />
        <Footer />
      </main>
    </SmoothScroll>
  );
}
