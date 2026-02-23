import React from 'react';

import HeaderSection from '../components/HeaderSection';
import HeroMedia from '../components/HeroMedia';
import LatestProjectsSection from '../components/LatestProjectsSection';
import InspoLoop from '../components/InspoLoop';
import ContactSection from '../components/ContactSection';
import PlaygroundSection from '../components/PlaygroundSection';
import AboutSection from '../components/AboutSection';

const Home: React.FC = () => {
  return (
    <main className="min-h-screen flex flex-col bg-white relative overflow-x-hidden">



      {/* Content above video */}
      <div className="relative z-10">
        <HeaderSection />
      </div>
      {/* Fixed Fullscreen Background Video */}
      <HeroMedia />

      <div className="relative z-10">
        <LatestProjectsSection />
      </div>

      <AboutSection />
      
      <InspoLoop />


      <ContactSection />

      <PlaygroundSection />

    </main>
  );
};

export default Home;