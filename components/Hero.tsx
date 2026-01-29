
import React from 'react';

const Hero: React.FC = () => {
  return (
    <div className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Video or Image Background Placeholder */}
      <div 
        className="absolute inset-0 bg-cover bg-center" 
        style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&q=80&w=1920)' }}
      >
        <div className="absolute inset-0 gradient-overlay"></div>
      </div>

      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <div className="flex items-center justify-center space-x-3 mb-6">
          <div className="h-px w-12 bg-nopGold"></div>
          <span className="text-nopGold font-medium tracking-widest uppercase text-sm">Nono Benja, Jimma Zone</span>
          <div className="h-px w-12 bg-nopGold"></div>
        </div>

        <h1 className="text-5xl md:text-8xl font-serif text-white mb-6 leading-tight">
          Modern <span className="gold-gradient-text">Tradition</span>
        </h1>

        <p className="text-lg md:text-xl text-white/80 mb-10 max-w-2xl mx-auto leading-relaxed">
          The birth-place of coffee meets precision agriculture. 
          108 hectares of irrigated excellence in the heart of Ethiopia.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
          <a href="#products" className="w-full sm:w-auto bg-nopGold text-nopGreenDark px-8 py-4 font-bold text-lg hover:bg-nopGoldLight transition-all shadow-xl">
            Explore Offerings
          </a>
          <a href="#farm" className="w-full sm:w-auto border border-white/30 bg-white/5 backdrop-blur-sm text-white px-8 py-4 font-bold text-lg hover:bg-white/10 transition-all">
            Our Estate
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
        <svg className="w-6 h-6 text-white/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </div>
  );
};

export default Hero;
