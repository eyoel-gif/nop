
import React from 'react';

const Products: React.FC = () => {
  const grades = [
    {
      name: 'Jimma Grade 1',
      profile: 'Floral, citric acidity, honey sweetness, and complex spice notes.',
      process: 'Washed / Natural',
      altitude: '1,900 - 2,100 masl',
      image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?auto=format&fit=crop&q=80&w=400'
    },
    {
      name: 'Soloqa Reserve',
      profile: 'Intense berry aromas, creamy body, and a chocolatey finish.',
      process: 'Natural',
      altitude: '2,100 masl',
      image: 'https://images.unsplash.com/photo-1511537190424-bbbab87ac5eb?auto=format&fit=crop&q=80&w=400'
    },
    {
      name: 'NOP Commercial Selection',
      profile: 'Balanced, nutty, and consistent high-quality export grade.',
      process: 'Washed',
      altitude: '1,700 - 1,850 masl',
      image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=400'
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 lg:px-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
        <div>
          <h2 className="text-nopGold font-bold tracking-widest uppercase text-sm mb-4">Offerings</h2>
          <h3 className="text-4xl font-serif text-nopGreenDark">From Our Estate to Your Cup</h3>
        </div>
        <a href="#contact" className="text-nopGreenDark font-bold flex items-center group">
          Request Full Catalog 
          <svg className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </a>
      </div>

      <div className="grid md:grid-cols-3 gap-12">
        {grades.map((grade, idx) => (
          <div key={idx} className="group cursor-pointer">
            <div className="relative overflow-hidden mb-6 aspect-[4/5]">
              <img 
                src={grade.image} 
                alt={grade.name} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-nopGreen/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </div>
            <h4 className="text-2xl font-serif text-nopGreenDark mb-3">{grade.name}</h4>
            <div className="flex items-center space-x-4 mb-4 text-xs font-bold uppercase tracking-wider text-nopGold">
              <span>{grade.altitude}</span>
              <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
              <span>{grade.process}</span>
            </div>
            <p className="text-gray-500 leading-relaxed italic">"{grade.profile}"</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Products;
