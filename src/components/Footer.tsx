/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ShoppingBag, Github, Twitter, Linkedin, Mail, Heart } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white dark:bg-gray-950 border-t border-gray-200 dark:border-gray-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Logo brand and message */}
          <div className="md:col-span-1.5 space-y-4">
            <div className="flex items-center space-x-2">
              <div className="bg-blue-600 dark:bg-blue-500 p-1.5 rounded-lg text-white">
                <ShoppingBag className="h-4 w-4" />
              </div>
              <span className="text-lg font-black tracking-tight text-slate-900 dark:text-white">
                SmartCart
              </span>
            </div>
            <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed font-semibold">
              India's premium intelligent product catalog analyzer. We crawl 7+ largest e-commerce retailers daily, utilizing custom value score algorithms to keep your spending smart.
            </p>
          </div>

          {/* Quick Categories list */}
          <div>
            <h4 className="text-slate-900 dark:text-white text-xs font-bold uppercase tracking-widest">Platform Core</h4>
            <ul className="mt-3.5 space-y-2 text-xs font-semibold text-gray-500 dark:text-gray-400">
              <li><span className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors cursor-pointer">Mobiles Catalog</span></li>
              <li><span className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors cursor-pointer">Laptops Comparison</span></li>
              <li><span className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors cursor-pointer">Audio & Speakers</span></li>
              <li><span className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors cursor-pointer">Smart Wearables</span></li>
            </ul>
          </div>

          {/* Core policy items */}
          <div>
            <h4 className="text-slate-900 dark:text-white text-xs font-bold uppercase tracking-widest">Resources</h4>
            <ul className="mt-3.5 space-y-2 text-xs font-semibold text-gray-500 dark:text-gray-400">
              <li><span className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors cursor-pointer">How We Price</span></li>
              <li><span className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors cursor-pointer">Merchant Terms</span></li>
              <li><span className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors cursor-pointer">API Integration</span></li>
              <li><span className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors cursor-pointer">Contact Support</span></li>
            </ul>
          </div>

          {/* Socials connections */}
          <div>
            <h4 className="text-slate-900 dark:text-white text-xs font-bold uppercase tracking-widest">Subscribing Channels</h4>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-3 leading-relaxed font-semibold">
              Get weekly roundups on major tech price drops directly to your space.
            </p>
            <div className="flex space-x-3.5 mt-3.5">
              <span className="p-2 text-gray-400 hover:text-blue-500 hover:bg-slate-50 dark:hover:bg-gray-900/60 rounded-lg transition-colors cursor-pointer"><Twitter className="h-4 w-4" /></span>
              <span className="p-2 text-gray-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-gray-900/60 rounded-lg transition-colors cursor-pointer"><Github className="h-4 w-4" /></span>
              <span className="p-2 text-gray-400 hover:text-blue-700 hover:bg-slate-50 dark:hover:bg-gray-900/60 rounded-lg transition-colors cursor-pointer"><Linkedin className="h-4 w-4" /></span>
              <span className="p-2 text-gray-400 hover:text-rose-500 hover:bg-slate-50 dark:hover:bg-gray-900/60 rounded-lg transition-colors cursor-pointer"><Mail className="h-4 w-4" /></span>
            </div>
          </div>

        </div>

        {/* Lower credit bar */}
        <div className="mt-10 pt-6 border-t border-gray-100 dark:border-gray-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-semibold text-gray-405 dark:text-gray-500">
          <p>© {currentYear} SmartCart Inc. All crawled merchant trademarks belong to respective entities.</p>
          <p className="flex items-center">
            <span>Built with</span>
            <Heart className="h-3.5 w-3.5 text-rose-500 fill-rose-500 mx-1.5" />
            <span>as a modern premium fullstack experience.</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
