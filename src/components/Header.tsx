/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Sparkles, Sun, Moon, Heart, Bell, ShoppingBag, User } from 'lucide-react';

interface HeaderProps {
  activeTab: 'home' | 'dashboard';
  setActiveTab: (tab: 'home' | 'dashboard') => void;
  favoritesCount: number;
  alertsCount: number;
  cartCount: number;
}

export default function Header({ activeTab, setActiveTab, favoritesCount, alertsCount, cartCount }: HeaderProps) {
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    // Check local storage or default to light mode
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('theme');
      return saved === 'dark' || (!saved && window.matchMedia('(prefers-color-scheme: dark)').matches);
    }
    return false;
  });

  useEffect(() => {
    const root = window.document.documentElement;
    if (isDarkMode) {
      root.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDarkMode]);

  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 dark:border-gray-800 bg-white/95 dark:bg-gray-950/95 backdrop-blur-md transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand Name */}
        <div 
          onClick={() => setActiveTab('home')}
          className="flex items-center space-x-2 cursor-pointer group"
          id="brand-logo"
        >
          <div className="bg-blue-600 dark:bg-blue-500 p-2 rounded-xl text-white shadow-md shadow-blue-500/20 group-hover:scale-105 transition-transform duration-200">
            <ShoppingBag className="h-5 w-5" />
          </div>
          <div>
            <span className="text-xl font-bold tracking-tight bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400 bg-clip-text text-transparent">
              SmartCart
            </span>
            <span className="hidden sm:inline-block text-[10px] ml-1 px-1.5 py-0.5 font-semibold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/50 rounded-full border border-blue-100 dark:border-blue-900">
              v1.0
            </span>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center space-x-3 sm:space-x-4">
          <nav className="flex space-x-1">
            <button
              id="nav-home"
              onClick={() => setActiveTab('home')}
              className={`px-3 py-2 text-sm font-medium rounded-lg transition-colors duration-200 ${
                activeTab === 'home'
                  ? 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/40 font-semibold'
                  : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'
              }`}
            >
              Discover
            </button>
            <button
              id="nav-dashboard"
              onClick={() => setActiveTab('dashboard')}
              className={`px-3 py-2 text-sm font-medium rounded-lg transition-colors duration-200 flex items-center space-x-1.5 ${
                activeTab === 'dashboard'
                  ? 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/40 font-semibold'
                  : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'
              }`}
            >
              <span>Dashboard</span>
              {(favoritesCount > 0 || alertsCount > 0) && (
                <span className="w-2 h-2 bg-rose-500 rounded-full animate-pulse" />
              )}
            </button>
          </nav>

          <div className="h-6 w-px bg-gray-200 dark:bg-gray-800" />

          {/* Theme Toggler */}
          <button
            id="theme-toggler"
            onClick={() => setIsDarkMode(!isDarkMode)}
            aria-label="Toggle Theme"
            className="p-2 rounded-lg text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-900 transition-colors duration-200"
          >
            {isDarkMode ? <Sun className="h-5 w-5 text-amber-400" /> : <Moon className="h-5 w-5 text-indigo-600" />}
          </button>

          {/* Smart Cart shortcut */}
          <button
            onClick={() => setActiveTab('dashboard')}
            className="relative p-2 rounded-lg text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-900 transition-colors duration-200"
            aria-label="Smart Cart"
          >
            <ShoppingBag className="h-5 w-5 hover:text-emerald-500 transition-colors duration-150" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-emerald-500 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>

          {/* Favorites shortcut */}
          <button
            onClick={() => setActiveTab('dashboard')}
            className="relative p-2 rounded-lg text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-900 transition-colors duration-200"
            aria-label="Saved products"
          >
            <Heart className="h-5 w-5 hover:text-rose-500 transition-colors duration-150" />
            {favoritesCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-rose-500 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                {favoritesCount}
              </span>
            )}
          </button>

          {/* Notifications / Alerts shortcut */}
          <button
            onClick={() => setActiveTab('dashboard')}
            className="relative p-2 rounded-lg text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-900 transition-colors duration-200"
            aria-label="Price alerts"
          >
            <Bell className="h-5 w-5 hover:text-blue-500 transition-colors duration-150" />
            {alertsCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-blue-600 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                {alertsCount}
              </span>
            )}
          </button>

          <button 
            onClick={() => setActiveTab('dashboard')}
            className="hidden md:flex items-center space-x-1 px-3 py-1.5 rounded-lg border border-gray-200 dark:border-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-900 text-xs font-semibold"
          >
            <User className="h-3.5 w-3.5" />
            <span>My Space</span>
          </button>
        </div>
      </div>
    </header>
  );
}
