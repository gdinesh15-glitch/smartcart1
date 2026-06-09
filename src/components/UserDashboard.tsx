/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Bell, Heart, History, Trash2, Tag, ArrowRight, ExternalLink, Sliders, ToggleLeft, ToggleRight, Sparkles, Check, ShoppingBag } from 'lucide-react';
import { Product, PriceAlert, SavedComparison, RecentSearch } from '../types';

interface UserDashboardProps {
  favorites: string[];
  cartItems: string[];
  recentSearches: RecentSearch[];
  priceAlerts: PriceAlert[];
  savedComparisons: SavedComparison[];
  products: Product[];
  onSelectProduct: (product: Product) => void;
  onRemoveFavorite: (id: string) => void;
  onToggleCart: (id: string, e?: React.MouseEvent) => void;
  onRemoveRecentSearch: (id: string) => void;
  onRemovePriceAlert: (id: string) => void;
  onAddPriceAlert: (alert: PriceAlert) => void;
  onToggleAlertActive: (id: string) => void;
  clearAllSearches: () => void;
}

export default function UserDashboard({
  favorites,
  cartItems,
  recentSearches,
  priceAlerts,
  savedComparisons,
  products,
  onSelectProduct,
  onRemoveFavorite,
  onToggleCart,
  onRemoveRecentSearch,
  onRemovePriceAlert,
  onAddPriceAlert,
  onToggleAlertActive,
  clearAllSearches,
}: UserDashboardProps) {
  const [activeSubTab, setActiveSubTab] = useState<'favorites' | 'cart' | 'alerts' | 'history'>('favorites');
  const [targetId, setTargetId] = useState<string>('');
  const [alertTargetPrice, setAlertTargetPrice] = useState<number>(0);
  const [newAlertSuccess, setNewAlertSuccess] = useState<boolean>(false);

  // Retrieve bookmarked products
  const favoriteProducts = products.filter((p) => favorites.includes(p.id));

  // Retrieve cart products
  const cartProducts = products.filter((p) => cartItems.includes(p.id));

  // Handle setting a new alert
  const handleCreateAlert = (e: React.FormEvent) => {
    e.preventDefault();
    if (!targetId || alertTargetPrice <= 0) return;

    const targetProduct = products.find((p) => p.id === targetId);
    if (!targetProduct) return;

    const minPrice = Math.min(...targetProduct.offers.map((o) => o.price));
    const bestOffer = targetProduct.offers.find((o) => o.price === minPrice) || targetProduct.offers[0];

    const alert: PriceAlert = {
      id: `alert-${Date.now()}`,
      productId: targetId,
      productTitle: targetProduct.title,
      imageUrl: targetProduct.imageUrl,
      targetPrice: alertTargetPrice,
      currentPrice: minPrice,
      storeName: bestOffer.storeName,
      isActive: true,
      createdAt: new Date().toLocaleDateString('en-IN'),
    };

    onAddPriceAlert(alert);
    setNewAlertSuccess(true);
    setTimeout(() => {
      setNewAlertSuccess(false);
      setTargetId('');
      setAlertTargetPrice(0);
    }, 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 transition-all duration-300">
      
      {/* Tab Control header */}
      <div className="md:flex md:items-center md:justify-between border-b border-gray-200 dark:border-gray-800 pb-5">
        <div>
          <h2 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">Your Copilot Space</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            Track bookmarks, configure threshold alert levels, and check historic lookup footprints.
          </p>
        </div>

        <div className="mt-4 md:mt-0 flex gap-2">
          {/* Sub Navigation Tabs */}
          <button
            onClick={() => setActiveSubTab('favorites')}
            className={`flex items-center space-x-1.5 px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg border transition-all duration-200 ${
              activeSubTab === 'favorites'
                ? 'bg-blue-600 text-white border-blue-600 shadow-md shadow-blue-600/10'
                : 'bg-white dark:bg-gray-950 border-gray-200 dark:border-gray-800 text-slate-600 dark:text-gray-400 hover:bg-slate-50 dark:hover:bg-gray-900'
            }`}
          >
            <Heart className="h-4 w-4" />
            <span>Favorites ({favorites.length})</span>
          </button>

          <button
            onClick={() => setActiveSubTab('cart')}
            className={`flex items-center space-x-1.5 px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg border transition-all duration-200 ${
              activeSubTab === 'cart'
                ? 'bg-blue-600 text-white border-blue-600 shadow-md shadow-blue-600/10'
                : 'bg-white dark:bg-gray-950 border-gray-200 dark:border-gray-800 text-slate-600 dark:text-gray-400 hover:bg-slate-50 dark:hover:bg-gray-900'
            }`}
          >
            <ShoppingBag className="h-4 w-4" />
            <span>SmartCart ({cartItems.length})</span>
          </button>

          <button
            onClick={() => setActiveSubTab('alerts')}
            className={`flex items-center space-x-1.5 px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg border transition-all duration-200 ${
              activeSubTab === 'alerts'
                ? 'bg-blue-600 text-white border-blue-600 shadow-md shadow-blue-600/10'
                : 'bg-white dark:bg-gray-950 border-gray-200 dark:border-gray-800 text-slate-600 dark:text-gray-400 hover:bg-slate-50 dark:hover:bg-gray-900'
            }`}
          >
            <Bell className="h-4 w-4" />
            <span>Price Alerts ({priceAlerts.length})</span>
          </button>

          <button
            onClick={() => setActiveSubTab('history')}
            className={`flex items-center space-x-1.5 px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg border transition-all duration-200 ${
              activeSubTab === 'history'
                ? 'bg-blue-600 text-white border-blue-600 shadow-md shadow-blue-600/10'
                : 'bg-white dark:bg-gray-950 border-gray-200 dark:border-gray-800 text-slate-600 dark:text-gray-400 hover:bg-slate-50 dark:hover:bg-gray-900'
            }`}
          >
            <History className="h-4 w-4" />
            <span>Searches & Footprints</span>
          </button>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Main Content Area (2/3 columns) */}
        <div className="lg:col-span-2">
          
          {/* 1. FAVORITES TAB */}
          {activeSubTab === 'favorites' && (
            <div className="space-y-4">
              <h3 className="font-bold text-slate-900 dark:text-white text-lg">Saved Products Registry</h3>
              {favoriteProducts.length === 0 ? (
                <div className="border border-dashed border-gray-200 dark:border-gray-800 rounded-2xl p-10 text-center bg-white dark:bg-gray-950">
                  <Heart className="h-10 w-10 text-gray-300 dark:text-gray-700 mx-auto" />
                  <p className="mt-3 text-sm font-medium text-slate-600 dark:text-gray-400">Your Registry is Empty</p>
                  <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">Tap the heart badge on any product card to bookmark it here.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {favoriteProducts.map((p) => {
                    const minPrice = Math.min(...p.offers.map((o) => o.price));
                    return (
                      <div 
                        key={p.id}
                        className="p-4 bg-white dark:bg-gray-950 border border-gray-200 dark:border-gray-800 rounded-xl flex items-center justify-between shadow-sm hover:shadow transition-shadow duration-200"
                      >
                        <div className="flex items-center space-x-3 cursor-pointer" onClick={() => onSelectProduct(p)}>
                          <img src={p.imageUrl} alt={p.title} className="w-12 h-12 object-contain bg-slate-50 dark:bg-gray-900 p-1.5 rounded-lg border border-gray-100 dark:border-gray-800" />
                          <div>
                            <h4 className="font-bold text-slate-900 dark:text-white text-sm line-clamp-1 pr-1">{p.title}</h4>
                            <span className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400 block mt-0.5">
                              Starting at ₹{minPrice.toLocaleString('en-IN')}
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center space-x-2">
                          <button
                            onClick={() => onSelectProduct(p)}
                            className="p-1.5 text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-slate-50 dark:hover:bg-gray-900 rounded-lg transition-colors"
                            title="Compare offers"
                          >
                            <ArrowRight className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => onRemoveFavorite(p.id)}
                            className="p-1.5 text-gray-400 hover:text-rose-500 hover:bg-slate-50 dark:hover:bg-gray-900 rounded-lg transition-colors"
                            title="Remove bookmark"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* 1.5. SMARTCART TAB */}
          {activeSubTab === 'cart' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-slate-900 dark:text-white text-lg">SmartCart Price Drop Patrol</h3>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                    Adding any product here automatically launches real-time price monitoring with a 5% target drop trigger!
                  </p>
                </div>
              </div>

              {cartProducts.length === 0 ? (
                <div className="border border-dashed border-gray-200 dark:border-gray-800 rounded-2xl p-10 text-center bg-white dark:bg-gray-950">
                  <ShoppingBag className="h-10 w-10 text-gray-300 dark:text-gray-700 mx-auto" />
                  <p className="mt-3 text-sm font-medium text-slate-600 dark:text-gray-400">Your SmartCart is Empty</p>
                  <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">Tap the cart icon on any product card or details section to automatically trigger price monitoring.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {cartProducts.map((p) => {
                    const minPrice = Math.min(...p.offers.map((o) => o.price));
                    const targetAlertVal = Math.floor(minPrice * 0.95);
                    return (
                      <div 
                        key={p.id}
                        className="p-4 bg-white dark:bg-gray-950 border border-gray-200 dark:border-gray-800 rounded-xl flex items-center justify-between shadow-sm hover:shadow transition-shadow duration-200 border-l-4 border-l-emerald-500"
                      >
                        <div className="flex items-center space-x-3 cursor-pointer" onClick={() => onSelectProduct(p)}>
                          <img src={p.imageUrl} alt={p.title} className="w-12 h-12 object-contain bg-slate-50 dark:bg-gray-900 p-1.5 rounded-lg border border-gray-100 dark:border-gray-800" />
                          <div>
                            <h4 className="font-bold text-slate-900 dark:text-white text-sm line-clamp-1 pr-1">{p.title}</h4>
                            <div className="flex items-center space-x-2 mt-1">
                              <span className="text-[11px] font-black text-slate-705 dark:text-gray-300">
                                Best: ₹{minPrice.toLocaleString('en-IN')}
                              </span>
                              <span className="inline-flex items-center px-1.5 py-0.2 text-[9px] font-bold uppercase rounded bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400">
                                Guard: Under ₹{targetAlertVal.toLocaleString('en-IN')}
                              </span>
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center space-x-2">
                          <button
                            onClick={() => onSelectProduct(p)}
                            className="p-1.5 text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-slate-50 dark:hover:bg-gray-900 rounded-lg transition-colors"
                            title="Compare offers"
                          >
                            <ArrowRight className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => onToggleCart(p.id)}
                            className="p-1.5 text-gray-400 hover:text-rose-550 dark:hover:text-rose-400 hover:bg-slate-50 dark:hover:bg-gray-900 rounded-lg transition-colors"
                            title="Remove from SmartCart"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* 2. PRICE ALERTS TAB */}
          {activeSubTab === 'alerts' && (
            <div className="space-y-4">
              <h3 className="font-bold text-slate-900 dark:text-white text-lg">Configure Price Drop Guards</h3>
              
              {priceAlerts.length === 0 ? (
                <div className="border border-dashed border-gray-200 dark:border-gray-800 rounded-2xl p-10 text-center bg-white dark:bg-gray-950">
                  <Bell className="h-10 w-10 text-gray-300 dark:text-gray-700 mx-auto" />
                  <p className="mt-3 text-sm font-medium text-slate-600 dark:text-gray-400">No Active Price-Drop Guards</p>
                  <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">Setup threshold pricing triggers using the form on the right.</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {priceAlerts.map((alert) => (
                    <div 
                      key={alert.id}
                      className={`p-4 bg-white dark:bg-gray-950 border rounded-xl flex items-center justify-between transition-colors shadow-sm ${
                        alert.isActive ? 'border-blue-200 dark:border-blue-900/50' : 'border-gray-200 dark:border-gray-800'
                      }`}
                    >
                      <div className="flex items-center space-x-3.5">
                        <img src={alert.imageUrl} alt={alert.productTitle} className="w-12 h-12 object-contain bg-slate-50 dark:bg-gray-900 p-1.5 rounded-lg border border-gray-100 dark:border-gray-800" />
                        <div>
                          <h4 className="font-bold text-slate-900 dark:text-white text-sm line-clamp-1">{alert.productTitle}</h4>
                          <div className="flex gap-4 mt-1.5 text-xs">
                            <span className="text-gray-500 dark:text-gray-400 font-medium">
                              Trigger Level: <strong className="text-red-500">₹{alert.targetPrice.toLocaleString('en-IN')}</strong>
                            </span>
                            <span className="text-gray-500 dark:text-gray-400 font-medium">
                              Current Index: <strong className="text-slate-800 dark:text-slate-200">₹{alert.currentPrice.toLocaleString('en-IN')}</strong>
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center space-x-2">
                        {/* Toggle active state */}
                        <button
                          onClick={() => onToggleAlertActive(alert.id)}
                          className="p-1.5 text-gray-400 hover:text-slate-700 dark:hover:text-slate-200 rounded-lg transition-colors"
                          title={alert.isActive ? 'Deactivate alert' : 'Activate alert'}
                        >
                          {alert.isActive ? (
                            <ToggleRight className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                          ) : (
                            <ToggleLeft className="h-6 w-6 text-gray-400" />
                          )}
                        </button>
                        
                        <button
                          onClick={() => onRemovePriceAlert(alert.id)}
                          className="p-1.5 text-gray-400 hover:text-rose-500 hover:bg-slate-50 dark:hover:bg-gray-900 rounded-lg transition-colors"
                          title="Delete alert"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* 3. SEARCH HISTORY TAB */}
          {activeSubTab === 'history' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-slate-900 dark:text-white text-lg">Lookup Footprints</h3>
                {recentSearches.length > 0 && (
                  <button 
                    onClick={clearAllSearches}
                    className="text-xs text-rose-500 hover:text-rose-600 dark:text-rose-400 dark:hover:text-rose-300 font-semibold flex items-center space-x-1"
                  >
                    <Trash2 className="h-3 w-3" />
                    <span>Clear Footprints</span>
                  </button>
                )}
              </div>

              {recentSearches.length === 0 ? (
                <div className="border border-dashed border-gray-200 dark:border-gray-800 rounded-2xl p-10 text-center bg-white dark:bg-gray-950">
                  <History className="h-10 w-10 text-gray-300 dark:text-gray-700 mx-auto" />
                  <p className="mt-3 text-sm font-medium text-slate-600 dark:text-gray-400">Search footprints is crystal clear</p>
                  <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">Queries you perform inside the search bar will reflect here.</p>
                </div>
              ) : (
                <div className="space-y-2.5">
                  {recentSearches.map((search) => (
                    <div 
                      key={search.id}
                      className="flex items-center justify-between p-3 bg-white dark:bg-gray-950 border border-gray-200 dark:border-gray-800 rounded-xl shadow-sm"
                    >
                      <div className="flex items-center space-x-3">
                        <History className="h-4 w-4 text-gray-400" />
                        <div>
                          <p className="font-bold text-slate-800 dark:text-slate-200 text-sm">"{search.query}"</p>
                          <span className="text-[10px] text-gray-400 block">{search.timestamp}</span>
                        </div>
                      </div>

                      <button
                        onClick={() => onRemoveRecentSearch(search.id)}
                        className="p-1.5 text-gray-400 hover:text-rose-500 rounded-lg transition-colors"
                        aria-label="Remove footprint search"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Sidebar Creation Panel (1/3 columns) */}
        <div>
          <div className="bg-white dark:bg-gray-950 border border-gray-200 dark:border-gray-800 rounded-2xl p-5 shadow-sm sticky top-24">
            <h4 className="font-black text-slate-900 dark:text-white text-md flex items-center space-x-1.5 border-b border-gray-100 dark:border-gray-800 pb-3">
              <Sliders className="h-4 w-4 text-blue-600 dark:text-blue-400" />
              <span>Configure Quick Alert</span>
            </h4>

            <form onSubmit={handleCreateAlert} className="mt-4 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-gray-500 dark:text-gray-400 mb-1.5 uppercase tracking-wide">
                  Target Product
                </label>
                <select
                  value={targetId}
                  onChange={(e) => {
                    const id = e.target.value;
                    setTargetId(id);
                    const prod = products.find((p) => p.id === id);
                    if (prod) {
                      const minPrice = Math.min(...prod.offers.map((o) => o.price));
                      setAlertTargetPrice(Math.round(minPrice * 0.9)); // Default to 10% below current min
                    } else {
                      setAlertTargetPrice(0);
                    }
                  }}
                  className="w-full text-xs sm:text-sm p-3 rounded-xl border border-gray-200 dark:border-gray-800 bg-slate-50 dark:bg-gray-900 text-slate-800 dark:text-gray-200 focus:outline-none focus:border-blue-500 transition-colors"
                  required
                >
                  <option value="">-- Choose Product --</option>
                  {products.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.title.substring(0, 48)}...
                    </option>
                  ))}
                </select>
              </div>

              {targetId && (
                <div>
                  <label className="block text-xs font-semibold text-gray-500 dark:text-gray-400 mb-1.5 uppercase tracking-wide">
                    Trigger Price Threshold (₹)
                  </label>
                  <input
                    type="number"
                    value={alertTargetPrice}
                    onChange={(e) => setAlertTargetPrice(Number(e.target.value))}
                    placeholder="Enter limit e.g. 110000"
                    className="w-full text-xs sm:text-sm p-3 rounded-xl border border-gray-200 dark:border-gray-800 bg-slate-50 dark:bg-gray-900 text-slate-800 dark:text-gray-200 font-bold focus:outline-none focus:border-blue-500 transition-colors"
                    required
                  />
                  <p className="text-[10px] text-indigo-500 dark:text-indigo-400 mt-1 pb-1">
                    System will activate when pricing slips below this point.
                  </p>
                </div>
              )}

              <button
                type="submit"
                disabled={newAlertSuccess}
                className={`w-full py-3 px-4 rounded-xl text-xs sm:text-sm font-bold transition-all duration-200 ${
                  newAlertSuccess
                    ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/20'
                    : 'bg-blue-600 hover:bg-blue-700 text-white hover:shadow-lg hover:shadow-blue-600/10'
                }`}
              >
                {newAlertSuccess ? (
                  <span className="flex items-center justify-center space-x-1">
                    <Check className="h-4 w-4" />
                    <span>Trigger Active!</span>
                  </span>
                ) : (
                  <span>Arm Price Guard</span>
                )}
              </button>
            </form>

            <div className="mt-6 pt-5 border-t border-gray-100 dark:border-gray-800/80">
              <div className="bg-amber-50 dark:bg-amber-950/20 rounded-xl p-4 border border-amber-100 dark:border-amber-900/10 flex items-start space-x-2">
                <Sparkles className="h-4 w-4 text-amber-500 mt-0.5" />
                <p className="text-[11px] text-amber-800 dark:text-amber-400 leading-relaxed font-medium">
                  We check inventory status metrics index continuously. When price drapes down, visual signals illuminate inside your Dashboard!
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
