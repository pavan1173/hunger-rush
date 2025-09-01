import React, { useState } from 'react';
import { useCanteen } from '../context/CanteenContext';
import { getMealSuggestion } from '../services/geminiService';
import { SparklesIcon } from './icons/SparklesIcon';

const MealSuggester: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [craving, setCraving] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const { menuItems } = useCanteen();

  const handleSuggestion = async () => {
    if (!craving.trim()) return;
    setIsLoading(true);
    setSuggestions([]);
    try {
      const result = await getMealSuggestion(menuItems, craving);
      setSuggestions(result);
    } catch (error) {
      console.error("Failed to get suggestions", error);
      setSuggestions(["Sorry, couldn't get a suggestion right now."]);
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) {
    return (
      <div className="text-center my-8">
        <button
          onClick={() => setIsOpen(true)}
          className="inline-flex items-center gap-2 bg-gradient-to-r from-pink-500 to-yellow-500 text-white font-bold py-3 px-6 rounded-full shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-300"
        >
          <SparklesIcon />
          Not sure what to eat? Get an AI suggestion!
        </button>
      </div>
    );
  }

  return (
    <div className="my-8 p-6 bg-white rounded-xl shadow-2xl border border-gray-200">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
            <SparklesIcon /> AI Meal Suggester
        </h2>
        <button onClick={() => setIsOpen(false)} className="text-gray-400 hover:text-gray-600">&times;</button>
      </div>
      <p className="text-gray-600 mb-4">Describe what you're in the mood for, and I'll suggest something from the menu!</p>
      <div className="flex flex-col sm:flex-row gap-2">
        <input
          type="text"
          value={craving}
          onChange={(e) => setCraving(e.target.value)}
          placeholder="e.g., 'Something spicy and filling'"
          className="flex-grow p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition"
          disabled={isLoading}
        />
        <button
          onClick={handleSuggestion}
          disabled={isLoading}
          className="bg-teal-600 text-white font-semibold px-6 py-3 rounded-lg hover:bg-teal-700 transition-colors duration-300 disabled:bg-teal-300 disabled:cursor-not-allowed flex items-center justify-center"
        >
          {isLoading ? (
            <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
          ) : 'Suggest'}
        </button>
      </div>
      {suggestions.length > 0 && (
        <div className="mt-6">
          <h3 className="font-semibold text-gray-700">Here are my suggestions:</h3>
          <ul className="list-disc list-inside mt-2 space-y-1 text-gray-600">
            {suggestions.map((s, i) => (
              <li key={i}>{s}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default MealSuggester;