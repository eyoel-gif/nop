
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-nopGreenDark text-white py-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-12 border-b border-white/10 pb-16 mb-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-10 h-10 bg-nopGold rounded-full flex items-center justify-center font-bold text-nopGreenDark">N</div>
              <div>
                <h2 className="font-serif font-bold text-xl leading-none">NOP Agro-Industry</h2>
                <p className="text-nopGoldLight text-[10px] tracking-widest uppercase">PLC Ethiopia</p>
              </div>
            </div>
            <p className="text-white/60 max-w-sm mb-6">
              Leading the evolution of Ethiopian specialty coffee through technology, irrigation, and sustainable estate management in the heart of the Jimma region.
            </p>
          </div>

          <div>
            <h4 className="font-bold mb-6 text-nopGold uppercase text-xs tracking-widest">Navigation</h4>
            <ul className="space-y-4 text-white/70">
              <li><a href="#about" className="hover:text-white transition-colors">Our Story</a></li>
              <li><a href="#farm" className="hover:text-white transition-colors">The Farm</a></li>
              <li><a href="#products" className="hover:text-white transition-colors">Product Grades</a></li>
              <li><a href="#expert" className="hover:text-white transition-colors">AI Expert</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6 text-nopGold uppercase text-xs tracking-widest">Connect</h4>
            <ul className="space-y-4 text-white/70">
              <li><a href="#" className="hover:text-white transition-colors">LinkedIn</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Instagram</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Jimma Coffee Union</a></li>
              <li><a href="#" className="hover:text-white transition-colors">ECX Partnership</a></li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center text-white/40 text-xs">
          <p>© {new Date().getFullYear()} NOP Agro-Industry PLC. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Export Terms</a>
            <a href="#" className="hover:text-white">Ethical Sourcing</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
