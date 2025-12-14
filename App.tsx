import React, { useState } from 'react';
import Hero from './components/Hero';
import Manifesto from './components/Manifesto';
import Clients from './components/Clients';
import WorkGrid from './components/WorkGrid';
import Services from './components/Services';
import Reviews from './components/Reviews';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Navbar from './components/Navbar';
import LoadingScreen from './components/LoadingScreen';
import FloatingCTA from './components/FloatingCTA';

const App: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <div className="w-full min-h-screen bg-white text-black font-sans selection:bg-brand-lime selection:text-black">
      
      {/* Loading Screen Overlay */}
      {isLoading && <LoadingScreen onComplete={() => setIsLoading(false)} />}

      <Navbar />
      <Hero startAnimation={!isLoading} />
      
      <Manifesto />
      
      <Clients />
      
      {/* WorkGrid handles its own reveals to preserve sticky positioning */}
      <WorkGrid />
      
      <Services />

      <Reviews />
      
      <Contact />
      
      <Footer />
      
      <FloatingCTA />
    </div>
  );
};

export default App;