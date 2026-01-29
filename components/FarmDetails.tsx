
import React from 'react';

const FarmDetails: React.FC = () => {
  const stats = [
    { label: 'Estate Size', value: '108 Hectares' },
    { label: 'Altitude Range', value: '1,700 - 2,100 masl' },
    { label: 'Region', value: 'Soloqa, Jimma Zone' },
    { label: 'System', value: 'Furrow Irrigation' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 lg:px-8">
      <div className="text-center mb-16">
        <h2 className="text-nopGold font-bold tracking-widest uppercase text-sm mb-4">The Terroir</h2>
        <h3 className="text-4xl font-serif text-nopGreenDark">Engineered for Perfection</h3>
      </div>

      <div className="grid md:grid-cols-4 gap-8 mb-20">
        {stats.map((stat, idx) => (
          <div key={idx} className="bg-white p-8 border-b-4 border-nopGold shadow-sm hover:shadow-md transition-shadow">
            <p className="text-gray-400 text-xs uppercase tracking-widest mb-2">{stat.label}</p>
            <p className="text-nopGreenDark font-bold text-xl">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="bg-nopGreenDark text-white rounded-lg overflow-hidden flex flex-col lg:flex-row">
        <div className="lg:w-1/2 p-12 flex flex-col justify-center">
          <h4 className="text-3xl font-serif mb-6 text-nopGold">Sustainable Irrigation</h4>
          <p className="text-white/80 text-lg mb-8 leading-relaxed">
            While most coffee farms in Jimma rely solely on seasonal rains, NOP utilizes advanced furrow irrigation systems. This allows us to maintain tree health through the dry season, ensuring larger, denser, and more flavorful cherries.
          </p>
          <ul className="space-y-4">
            <li className="flex items-center space-x-3">
              <div className="w-1.5 h-1.5 bg-nopGold rounded-full"></div>
              <span>Controlled Water Distribution</span>
            </li>
            <li className="flex items-center space-x-3">
              <div className="w-1.5 h-1.5 bg-nopGold rounded-full"></div>
              <span>Higher Bean Density (STH)</span>
            </li>
            <li className="flex items-center space-x-3">
              <div className="w-1.5 h-1.5 bg-nopGold rounded-full"></div>
              <span>Consistent Harvest Cycles</span>
            </li>
          </ul>
        </div>
        <div className="lg:w-1/2 relative h-64 lg:h-auto">
          <img 
            src="https://images.unsplash.com/photo-1524350300060-93708a4aaa9c?auto=format&fit=crop&q=80&w=1000" 
            alt="Irrigation" 
            className="absolute inset-0 w-full h-full object-cover"
          />
        </div>
      </div>
    </div>
  );
};

export default FarmDetails;
