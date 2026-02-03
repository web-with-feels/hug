import React from 'react';
import Hero from './components/Hero';
import FloatingParticles from './components/FloatingParticles';
import StorySection from './components/StorySection';
import HugButton from './components/HugButton';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="relative bg-soft-midnight min-h-screen text-soft-lavender selection:bg-soft-lavender/30 selection:text-white">
      
      {/* Global Ambience */}
      <FloatingParticles />
      
      {/* Main Content */}
      <main className="relative z-10">
        <Hero />
        
        <div className="space-y-0 md:space-y-12 pb-24">
            <StorySection 
                title="Warmth" 
                text="Like sunlight touching your skin on a cold morning, a hug starts with a spark of warmth that melts away the chill of the world."
                theme="warmth"
                alignment="right"
            />
            
            <StorySection 
                title="Connection" 
                text="In the silence of an embrace, souls whisper to each other. No words are needed when hearts beat in the same rhythm."
                theme="connection"
                alignment="left"
            />
            
            <StorySection 
                title="Comfort" 
                text="A sanctuary built for two. In these arms, the noise fades, the worry dissolves, and for a moment, everything is okay."
                theme="comfort"
                alignment="right"
            />
            
            <StorySection 
                title="Forever" 
                text="The feeling lingers long after we let go. A memory imprinted on the soul, a promise that you are never truly alone."
                theme="forever"
                alignment="left"
            />
        </div>

        <section className="min-h-[60vh] flex flex-col items-center justify-center relative">
            <div className="absolute inset-0 bg-gradient-to-t from-soft-rose/10 to-transparent pointer-events-none" />
            <h2 className="font-script text-5xl md:text-6xl text-center mb-4 text-white">This one is just for you</h2>
            <p className="font-sans text-white/50 mb-8 max-w-md text-center px-6">
                A whisper of affection, specifically for your heart.
            </p>
            <HugButton />
        </section>

      </main>

      <Footer />
    </div>
  );
};

export default App;