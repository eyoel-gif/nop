
import React from 'react';

const About: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-6 lg:px-8 grid md:grid-cols-2 gap-16 items-center">
      <div className="order-2 md:order-1">
        <div className="relative">
          <img 
            src="https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&q=80&w=800" 
            alt="Coffee Plantation" 
            className="rounded-lg shadow-2xl"
          />
          <div className="absolute -bottom-6 -right-6 bg-nopGold p-8 hidden lg:block">
            <p className="text-4xl font-serif font-bold text-nopGreenDark mb-1">2100m</p>
            <p className="text-nopGreenDark/70 font-semibold uppercase text-xs tracking-widest">Max Altitude</p>
          </div>
        </div>
      </div>

      <div className="order-1 md:order-2">
        <h2 className="text-nopGold font-bold tracking-widest uppercase text-sm mb-4">Our Legacy</h2>
        <h3 className="text-4xl md:text-5xl font-serif text-nopGreenDark mb-8 leading-tight">
          Cultivating Excellence <br/>Since 2018
        </h3>
        <p className="text-gray-600 mb-6 leading-relaxed text-lg">
          NOP Agro-Industry PLC was established with a clear vision: to bridge the gap between Ethiopia's ancient coffee traditions and modern agricultural efficiency. Based in the Soloqa Kebele of Jimma Zone, we manage 108 hectares of prime Arabica estate.
        </p>
        <p className="text-gray-600 mb-8 leading-relaxed text-lg">
          Our commitment to quality starts with the soil and ends with the cup. By implementing year-round furrow irrigation and meticulous harvesting practices, we ensure consistency that few can match in the Jimma region.
        </p>
        
        <div className="grid grid-cols-2 gap-8">
          <div>
            <h4 className="font-bold text-nopGreenDark text-2xl">100%</h4>
            <p className="text-gray-500 text-sm">Traceable Origin</p>
          </div>
          <div>
            <h4 className="font-bold text-nopGreenDark text-2xl">Grade 1</h4>
            <p className="text-gray-500 text-sm">Specialty Quality</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
