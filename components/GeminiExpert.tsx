
import React, { useState } from 'react';
import { askCoffeeExpert } from '../services/geminiService';

const GeminiExpert: React.FC = () => {
  const [question, setQuestion] = useState('');
  const [response, setResponse] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!question.trim()) return;
    
    setIsLoading(true);
    const result = await askCoffeeExpert(question);
    setResponse(result || "Error connecting to expert.");
    setIsLoading(false);
  };

  return (
    <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
      <h2 className="text-nopGold font-bold tracking-widest uppercase text-sm mb-4">Interactive Assistant</h2>
      <h3 className="text-4xl font-serif mb-8 text-white">Ask the NOP Expert</h3>
      <p className="text-white/70 mb-10 max-w-2xl mx-auto">
        Curious about Jimma Grade 1, our irrigation methods, or the history of Ethiopian coffee? Ask our AI expert trained on NOP's unique estate profiles.
      </p>

      <form onSubmit={handleSubmit} className="mb-12">
        <div className="flex flex-col md:flex-row gap-4 bg-white/5 p-2 rounded-lg border border-white/10">
          <input 
            type="text" 
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="e.g., What makes Soloqa coffee unique?"
            className="flex-grow bg-transparent text-white px-6 py-4 focus:outline-none placeholder-white/30"
          />
          <button 
            type="submit"
            disabled={isLoading}
            className="bg-nopGold text-nopGreenDark font-bold px-8 py-4 rounded-sm hover:bg-nopGoldLight transition-all disabled:opacity-50"
          >
            {isLoading ? 'Consulting...' : 'Ask Expert'}
          </button>
        </div>
      </form>

      {response && (
        <div className="bg-white text-nopGreenDark p-8 rounded-lg shadow-2xl text-left animate-fade-in">
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-8 h-8 bg-nopGreenDark rounded-full flex items-center justify-center text-nopGold text-xs font-bold">EX</div>
            <span className="font-bold text-sm uppercase tracking-widest">Expert Response</span>
          </div>
          <p className="leading-relaxed text-lg text-gray-700 whitespace-pre-wrap">
            {response}
          </p>
        </div>
      )}
    </div>
  );
};

export default GeminiExpert;
