/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { Search, Mic, Sparkles, SlidersHorizontal, Smartphone, Laptop, Headphones, Watch, Tv, RefreshCcw, ShieldCheck, ArrowRight, Volume2 } from 'lucide-react';

interface HeroProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  selectedCategory: string;
  setSelectedCategory: (category: string) => void;
  onSearchSubmit: (query: string) => void;
}

export default function Hero({
  searchQuery,
  setSearchQuery,
  selectedCategory,
  setSelectedCategory,
  onSearchSubmit,
}: HeroProps) {
  const [isListening, setIsListening] = useState<boolean>(false);
  const [voiceStatus, setVoiceStatus] = useState<string>('Voice Search');
  const [activeCategoryNum, setActiveCategoryNum] = useState<number>(0);
  const recognitionRef = useRef<any>(null);

  // Define Category items
  const categories = [
    { id: 'all', name: 'All Categories', icon: SlidersHorizontal, count: 6 },
    { id: 'smartphones', name: 'Mobiles', icon: Smartphone, count: 2 },
    { id: 'laptops', name: 'Laptops', icon: Laptop, count: 2 },
    { id: 'headphones', name: 'Headphones', icon: Headphones, count: 1 },
    { id: 'smartwatches', name: 'Wearables', icon: Watch, count: 1 },
    { id: 'appliances', name: 'Appliances', icon: Tv, count: 1 },
  ];

  // Initialize Web Speech API
  useEffect(() => {
    // @ts-ignore
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.lang = 'en-US';
      recognition.interimResults = false;

      recognition.onstart = () => {
        setIsListening(true);
        setVoiceStatus('Listening actively...');
      };

      recognition.onresult = (event: any) => {
        const textResult = event.results[0][0].transcript;
        setSearchQuery(textResult);
        setVoiceStatus(`Searching for: "${textResult}"`);
        onSearchSubmit(textResult);
      };

      recognition.onerror = (e: any) => {
        console.error('Speech recognition error:', e);
        setVoiceStatus('Recognition error!');
        setTimeout(() => setVoiceStatus('Voice Search'), 2000);
        setIsListening(false);
      };

      recognition.onend = () => {
        setIsListening(false);
        setTimeout(() => setVoiceStatus('Voice Search'), 1500);
      };

      recognitionRef.current = recognition;
    }
  }, []);

  const handleVoiceButtonClick = () => {
    if (!recognitionRef.current) {
      setVoiceStatus('Not supported in this browser');
      setTimeout(() => setVoiceStatus('Voice Search'), 3000);
      return;
    }

    if (isListening) {
      recognitionRef.current.stop();
    } else {
      recognitionRef.current.start();
    }
  };

  const handleSearchKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      onSearchSubmit(searchQuery);
    }
  };

  return (
    <div className="relative overflow-hidden bg-slate-50 dark:bg-slate-900 border-b border-gray-200 dark:border-gray-800 py-12 sm:py-16 transition-colors duration-300">
      {/* Decorative ambient background blur lights */}
      <div className="absolute top-0 left-1/4 w-80 h-80 bg-blue-400/10 dark:bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-4 right-1/4 w-80 h-80 bg-indigo-400/10 dark:bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Sparkle Tag */}
        <div className="inline-flex items-center space-x-1.5 px-3 py-1.5 mb-5 rounded-full bg-blue-50 dark:bg-blue-950/50 border border-blue-100 dark:border-blue-900 text-xs font-semibold text-blue-600 dark:text-blue-400 animate-fade-in">
          <Sparkles className="h-3.5 w-3.5" />
          <span>Intelligent Pricing Engine Enabled</span>
        </div>

        {/* Display Headline */}
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight sm:leading-none">
          Stop Overpaying. <br className="hidden sm:inline" />
          <span className="bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400 bg-clip-text text-transparent">
            Instantly Analyze Prices
          </span>
        </h1>

        <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-400 max-w-xl mx-auto font-medium">
          Compare real-time prices, reviews count, and stock status across Amazon, Flipkart, Croma, Reliance Digital, and more with our custom smart value scorer.
        </p>

        {/* Comprehensive Search Bar Container */}
        <div className="mt-8 max-w-2xl mx-auto">
          <div className="relative flex items-center bg-white dark:bg-gray-950 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-xl shadow-slate-100 dark:shadow-none p-1.5 focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-100 dark:focus-within:ring-blue-950/50 transition-all duration-300">
            
            {/* Search Icon */}
            <div className="pl-3.5 text-gray-400">
              <Search className="h-5 w-5" />
            </div>

            {/* Input Element */}
            <input
              id="search-input"
              type="text"
              placeholder="Search smartphones, laptops, watches, Dyson..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={handleSearchKeyPress}
              className="w-full pl-3 pr-4 py-3 bg-transparent border-0 ring-0 focus:outline-none focus:ring-0 text-slate-800 dark:text-gray-100 text-sm placeholder-gray-400 dark:placeholder-gray-500"
            />

            {/* Voice Search Mic Button */}
            <button
              id="voice-search-btn"
              onClick={handleVoiceButtonClick}
              title={voiceStatus}
              className={`p-2.5 rounded-xl border transition-all duration-200 flex items-center justify-center relative ${
                isListening
                  ? 'bg-rose-500 text-white border-rose-500 animate-pulse scale-105 shadow-md shadow-rose-500/30'
                  : 'bg-slate-50 dark:bg-gray-900 border-gray-200 dark:border-gray-800 text-gray-500 dark:text-gray-400 hover:bg-slate-100 dark:hover:bg-gray-800/80'
              }`}
            >
              <Mic className="h-4 w-4" />
              {isListening && (
                <span className="absolute -top-1 -right-1 flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-rose-500"></span>
                </span>
              )}
            </button>

            {/* Submit Button */}
            <button
              id="search-submit-btn"
              onClick={() => onSearchSubmit(searchQuery)}
              className="ml-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs py-3 px-5 sm:px-6 rounded-xl transition-all duration-200 hover:shadow-lg hover:shadow-blue-600/20 active:translate-y-0.5"
            >
              Compare
            </button>
          </div>

          {voiceStatus !== 'Voice Search' && (
            <div className="text-center mt-2.5">
              <span className="inline-flex items-center space-x-1.5 text-xs text-rose-500 dark:text-rose-400 font-medium">
                <Volume2 className="h-3.5 w-3.5 animate-bounce" />
                <span>{voiceStatus}</span>
              </span>
            </div>
          )}
        </div>

        {/* Brand/Category Filter Chips Carousel */}
        <div className="mt-8 flex items-center justify-center flex-wrap gap-2 animate-fade-in" id="categories-container" style={{ animationDelay: '100ms' }}>
          {categories.map((cat) => {
            const IconComponent = cat.icon;
            const isSelected = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                id={`cat-chip-${cat.id}`}
                onClick={() => setSelectedCategory(cat.id)}
                className={`flex items-center space-x-2 px-4 py-2 text-xs sm:text-sm font-semibold rounded-full border transition-all duration-200 cursor-pointer ${
                  isSelected
                    ? 'bg-blue-600 text-white border-blue-600 shadow-md shadow-blue-600/25 scale-105'
                    : 'bg-white dark:bg-gray-950 border-gray-200 dark:border-gray-800 text-slate-600 dark:text-gray-400 hover:border-gray-300 dark:hover:border-gray-700 hover:bg-slate-50 dark:hover:bg-gray-900'
                }`}
              >
                <IconComponent className={`h-4 w-4 ${isSelected ? 'text-white' : 'text-slate-500 dark:text-slate-400'}`} />
                <span>{cat.name}</span>
                <span className={`text-[10px] ml-1 px-1.5 py-0.2 rounded-md ${isSelected ? 'bg-blue-500/50 text-white' : 'bg-gray-100 dark:bg-gray-900 text-gray-500'}`}>
                  {cat.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Premium Startup Advantages: "How We Work" Cards */}
        <div className="mt-14 grid grid-cols-1 sm:grid-cols-3 gap-4 text-left">
          <div className="bg-white dark:bg-gray-950 border border-gray-200/60 dark:border-gray-800/60 rounded-2xl p-5 shadow-sm transition-all duration-300 hover:shadow-md hover:-translate-y-1">
            <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950/50 flex items-center justify-center text-blue-600 dark:text-blue-400 mb-4 border border-blue-100 dark:border-blue-900">
              <RefreshCcw className="h-5 w-5" />
            </div>
            <h3 className="font-bold text-slate-900 dark:text-white text-sm">Instant Crawling</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5 leading-relaxed">
              We sync inventory from Amazon, Croma, Flipkart, and more, compiling active original prices and discounts.
            </p>
          </div>

          <div className="bg-white dark:bg-gray-950 border border-gray-200/60 dark:border-gray-800/60 rounded-2xl p-5 shadow-sm transition-all duration-300 hover:shadow-md hover:-translate-y-1">
            <div className="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-indigo-950/50 flex items-center justify-center text-indigo-600 dark:text-indigo-400 mb-4 border border-indigo-100 dark:border-indigo-900">
              <Sparkles className="h-5 w-5" />
            </div>
            <h3 className="font-bold text-slate-900 dark:text-white text-sm">Value Indexing</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5 leading-relaxed">
              Runs algorithms factoring shipping speed, discount ratings, price metrics, and store integrity to compute a value score out of 100.
            </p>
          </div>

          <div className="bg-white dark:bg-gray-950 border border-gray-200/60 dark:border-gray-800/60 rounded-2xl p-5 shadow-sm transition-all duration-300 hover:shadow-md hover:-translate-y-1">
            <div className="w-10 h-10 rounded-xl bg-violet-50 dark:bg-violet-950/50 flex items-center justify-center text-violet-600 dark:text-violet-400 mb-4 border border-violet-100 dark:border-violet-900">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <h3 className="font-bold text-slate-900 dark:text-white text-sm">Price-Drop Guard</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5 leading-relaxed">
              Set customized price alarm indexes. Get automatic visual notices when items dip below selected buy thresholds.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
