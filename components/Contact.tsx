
import React, { useState } from 'react';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Thank you for your interest. We will contact you shortly with our current offer sheet.');
    setFormData({ name: '', email: '', company: '', message: '' });
  };

  return (
    <div className="max-w-7xl mx-auto px-6 lg:px-8 grid md:grid-cols-2 gap-16">
      <div>
        <h2 className="text-nopGold font-bold tracking-widest uppercase text-sm mb-4">Get in Touch</h2>
        <h3 className="text-4xl font-serif text-nopGreenDark mb-8 leading-tight">Partner with the <br/>Pioneers of Jimma</h3>
        <p className="text-gray-600 mb-10 leading-relaxed text-lg">
          We are currently accepting inquiries for export partnerships, wholesale orders, and estate visits. Please fill out the form, and our representative will reach out within 24 hours.
        </p>

        <div className="space-y-6">
          <div className="flex items-start space-x-4">
            <div className="bg-nopGold/20 p-3 rounded-full text-nopGold">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            <div>
              <p className="font-bold text-nopGreenDark">Location</p>
              <p className="text-gray-500">Soloqa Kebele, Jimma Zone, Ethiopia</p>
            </div>
          </div>
          <div className="flex items-start space-x-4">
            <div className="bg-nopGold/20 p-3 rounded-full text-nopGold">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
            <div>
              <p className="font-bold text-nopGreenDark">Email</p>
              <p className="text-gray-500">info@nopagro.com</p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white p-10 shadow-2xl rounded-lg">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Full Name</label>
              <input 
                type="text" 
                required
                className="w-full bg-nopCream border-none p-4 focus:ring-2 focus:ring-nopGold"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Email Address</label>
              <input 
                type="email" 
                required
                className="w-full bg-nopCream border-none p-4 focus:ring-2 focus:ring-nopGold"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">Company / Organization</label>
            <input 
              type="text" 
              className="w-full bg-nopCream border-none p-4 focus:ring-2 focus:ring-nopGold"
              value={formData.company}
              onChange={(e) => setFormData({...formData, company: e.target.value})}
            />
          </div>
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">Inquiry Details</label>
            <textarea 
              rows={4}
              required
              placeholder="Tell us about your requirements..."
              className="w-full bg-nopCream border-none p-4 focus:ring-2 focus:ring-nopGold"
              value={formData.message}
              onChange={(e) => setFormData({...formData, message: e.target.value})}
            ></textarea>
          </div>
          <button 
            type="submit"
            className="w-full bg-nopGreenDark text-white font-bold py-5 rounded-sm hover:bg-nopGreen transition-all uppercase tracking-widest"
          >
            Request Offer
          </button>
        </form>
      </div>
    </div>
  );
};

export default Contact;
