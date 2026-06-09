/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import Header from './components/Header.tsx';
import Hero from './components/Hero.tsx';
import ProductCard from './components/ProductCard.tsx';
import ComparisonView from './components/ComparisonView.tsx';
import UserDashboard from './components/UserDashboard.tsx';
import Footer from './components/Footer.tsx';
import { Product, PriceAlert, SavedComparison, RecentSearch } from './types';
import { MOCK_PRODUCTS } from './mockData.ts';
import { Sparkles, Tag, TrendingUp, HelpCircle, ArrowRight, ShieldCheck, ShoppingBag, AlertCircle, Trash2, Bell } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<'home' | 'dashboard'>('home');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [products, setProducts] = useState<Product[]>(MOCK_PRODUCTS);
  const [loading, setLoading] = useState<boolean>(false);

  // Search, Category, and Filters State
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedBrand, setSelectedBrand] = useState<string>('all');
  const [sortBy, setSortBy] = useState<string>('popular');

  // Dashboard Sync States (with localStorage)
  const [favorites, setFavorites] = useState<string[]>(() => {
    const saved = localStorage.getItem('ck_favorites');
    return saved ? JSON.parse(saved) : ['phone-iphone15']; // Prepopulate 1 item
  });

  const [cartItems, setCartItems] = useState<string[]>(() => {
    const saved = localStorage.getItem('ck_cart_items');
    return saved ? JSON.parse(saved) : ['audio-sony-wh1000xm5']; // Prepopulate 1 item
  });

  const [toasts, setToasts] = useState<{
    id: string;
    type: 'success' | 'alert' | 'info';
    title: string;
    message: string;
    productTitle?: string;
    imageUrl?: string;
    targetPrice?: number;
    currentPrice?: number;
  }[]>([]);

  const [recentSearches, setRecentSearches] = useState<RecentSearch[]>(() => {
    const saved = localStorage.getItem('ck_recent_searches');
    return saved ? JSON.parse(saved) : [
      { id: 'rs-1', query: 'iPhone 15 Pro Natural Titanium', timestamp: 'Yesterday, 4:22 PM' },
      { id: 'rs-2', query: 'Dyson Cordless Vacuum Cleaner', timestamp: '2 days ago' }
    ];
  });

  const [priceAlerts, setPriceAlerts] = useState<PriceAlert[]>(() => {
    const saved = localStorage.getItem('ck_price_alerts');
    return saved ? JSON.parse(saved) : [
      {
        id: 'alert-sony',
        productId: 'audio-sony-wh1000xm5',
        productTitle: 'Sony WH-1000XM5 Wireless Headphones',
        imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&auto=format&fit=crop&q=80',
        targetPrice: 25000,
        currentPrice: 26990,
        storeName: 'Amazon',
        isActive: true,
        createdAt: '08/06/2026'
      }
    ];
  });

  const [savedComparisons, setSavedComparisons] = useState<SavedComparison[]>([]);

  // Synchronizers
  useEffect(() => {
    localStorage.setItem('ck_favorites', JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem('ck_cart_items', JSON.stringify(cartItems));
  }, [cartItems]);

  useEffect(() => {
    localStorage.setItem('ck_recent_searches', JSON.stringify(recentSearches));
  }, [recentSearches]);

  useEffect(() => {
    localStorage.setItem('ck_price_alerts', JSON.stringify(priceAlerts));
  }, [priceAlerts]);

  // SMART AUTOMATIC PRICE ALERT ALGORITHM
  const createAutoAlertForProduct = (product: Product, eventType: 'search' | 'cart' | 'bookmark') => {
    const prices = product.offers.map(o => o.price);
    const currentPrice = Math.min(...prices);
    const cheapestOffer = product.offers.find(o => o.price === currentPrice) || product.offers[0];
    const targetPrice = Math.floor(currentPrice * 0.95); // 5% Price drop target

    // Add actual price alert if not already watchlisted
    const alreadyWatching = priceAlerts.some(a => a.productId === product.id && a.isActive);
    if (!alreadyWatching) {
      const newAlert: PriceAlert = {
        id: `alert-${product.id}-${Date.now()}`,
        productId: product.id,
        productTitle: product.title,
        imageUrl: product.imageUrl,
        targetPrice,
        currentPrice,
        storeName: cheapestOffer.storeName,
        isActive: true,
        createdAt: new Date().toLocaleDateString('en-GB')
      };
      
      setPriceAlerts(prev => {
        if (prev.some(a => a.productId === product.id)) return prev;
        return [newAlert, ...prev];
      });
    }

    // Trigger toast notification
    const toastId = `toast-${Date.now()}`;
    let reasonText = '';
    if (eventType === 'search') {
      reasonText = `Based on your search interest for "${product.title}"`;
    } else if (eventType === 'cart') {
      reasonText = `You added "${product.title}" to your SmartCart`;
    } else {
      reasonText = `You saved "${product.title}"`;
    }

    setToasts(prev => [
      {
        id: toastId,
        type: 'alert',
        title: '🚨 Price-Drop Guard Configured!',
        message: `${reasonText}. SmartCart Price Patrol has been automatically set up to alert you at ₹${targetPrice.toLocaleString('en-IN')} (5% below current ₹${currentPrice.toLocaleString('en-IN')} on ${cheapestOffer.storeName}).`,
        productTitle: product.title,
        imageUrl: product.imageUrl,
        targetPrice,
        currentPrice
      },
      ...prev
    ]);

    // Automatic slide out of panel
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== toastId));
    }, 7500);
  };

  const handleToggleCart = (id: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    const product = MOCK_PRODUCTS.find(p => p.id === id);
    if (!product) return;

    if (cartItems.includes(id)) {
      setCartItems(prev => prev.filter(item => item !== id));
      const toastId = `toast-${Date.now()}`;
      setToasts(prev => [
        {
          id: toastId,
          type: 'info',
          title: 'Removed from Cart',
          message: `"${product.title}" removed from your SmartCart. Price-drop patrol disabled.`
        },
        ...prev
      ]);
      setTimeout(() => setToasts(prev => prev.filter(t => t.id !== toastId)), 3000);
    } else {
      setCartItems(prev => [...prev, id]);
      createAutoAlertForProduct(product, 'cart');
    }
  };

  // Fetch products from backend Express API with local fallback
  const loadProducts = async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams();
      if (selectedCategory && selectedCategory !== 'all') params.append('category', selectedCategory);
      if (selectedBrand && selectedBrand !== 'all') params.append('brand', selectedBrand);
      if (searchQuery) params.append('search', searchQuery);
      if (sortBy) params.append('sort', sortBy);

      const res = await fetch(`/api/products?${params.toString()}`);
      if (!res.ok) throw new Error('API down');
      const data = await res.json();
      setProducts(data);
    } catch (err) {
      // Fallback in-memory sorting/filtering routing if API server is booting up or fails
      let filtered = [...MOCK_PRODUCTS];
      if (selectedCategory && selectedCategory !== 'all') {
        filtered = filtered.filter(p => p.category === selectedCategory);
      }
      if (selectedBrand && selectedBrand !== 'all') {
        filtered = filtered.filter(p => p.brand.toLowerCase() === selectedBrand.toLowerCase());
      }
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        filtered = filtered.filter(p => 
          p.title.toLowerCase().includes(q) || 
          p.brand.toLowerCase().includes(q) || 
          p.description.toLowerCase().includes(q)
        );
      }
      
      // Sort in-memory
      if (sortBy === 'price_low') {
        filtered.sort((a, b) => Math.min(...a.offers.map(o => o.price)) - Math.min(...b.offers.map(o => o.price)));
      } else if (sortBy === 'price_high') {
        filtered.sort((a, b) => Math.min(...b.offers.map(o => o.price)) - Math.min(...a.offers.map(o => o.price)));
      } else if (sortBy === 'rating') {
        filtered.sort((a, b) => b.overallRating - a.overallRating);
      } else if (sortBy === 'popular') {
        filtered.sort((a, b) => b.totalReviewsCount - a.totalReviewsCount);
      }
      setProducts(filtered);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProducts();
  }, [selectedCategory, selectedBrand, sortBy]);

  // Trigger search actions
  const handleSearchSubmit = (query: string) => {
    if (!query.trim()) return;

    // Expand search history logs
    const newSearch: RecentSearch = {
      id: `rs-${Date.now()}`,
      query,
      timestamp: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }) + ', Today'
    };
    setRecentSearches(prev => [newSearch, ...prev.slice(0, 8)]);
    loadProducts();

    // AUTO ALERTS TRIGGER
    const q = query.toLowerCase();
    const matched = MOCK_PRODUCTS.find(p => 
      p.title.toLowerCase().includes(q) || 
      p.brand.toLowerCase().includes(q) || 
      p.category.toLowerCase().includes(q)
    );
    if (matched) {
      setTimeout(() => {
        createAutoAlertForProduct(matched, 'search');
      }, 500);
    }
  };

  const handleToggleFavorite = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setFavorites(prev => 
      prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]
    );
  };

  // Extract Top Deals & Trending for homepage highlights
  const topDeals = [...MOCK_PRODUCTS].sort((a, b) => {
    const maxA = Math.max(...a.offers.map(o => o.discountPercentage));
    const maxB = Math.max(...b.offers.map(o => o.discountPercentage));
    return maxB - maxA;
  }).slice(0, 3);

  const trendingProducts = [...MOCK_PRODUCTS].sort((a, b) => b.totalReviewsCount - a.totalReviewsCount).slice(0, 3);

  // List of distinct brands for filter selector
  const distinctBrands = ['all', ...new Set(MOCK_PRODUCTS.map(p => p.brand))];

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-900 transition-colors duration-300">
      
      {/* Header bar component */}
      <Header 
        activeTab={activeTab} 
        setActiveTab={(tab) => {
          setActiveTab(tab);
          if (tab === 'home') setSelectedProduct(null);
        }} 
        favoritesCount={favorites.length}
        alertsCount={priceAlerts.filter(a => a.isActive).length}
        cartCount={cartItems.length}
      />

      {/* Main Body Stage */}
      <main className="flex-grow">
        {selectedProduct ? (
          /* View 1: Detailed Comparison Layout */
          <ComparisonView 
            product={selectedProduct}
            onBack={() => {
              setSelectedProduct(null);
              setActiveTab('home');
            }}
            similarProducts={MOCK_PRODUCTS.filter(p => p.category === selectedProduct.category && p.id !== selectedProduct.id)}
            onSelectProduct={(p) => {
              setSelectedProduct(p);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            isFavorite={favorites.includes(selectedProduct.id)}
            onToggleFavorite={handleToggleFavorite}
            isInCart={cartItems.includes(selectedProduct.id)}
            onToggleCart={handleToggleCart}
          />
        ) : activeTab === 'dashboard' ? (
          /* View 2: User Dashboard panel */
          <UserDashboard 
            favorites={favorites}
            cartItems={cartItems}
            recentSearches={recentSearches}
            priceAlerts={priceAlerts}
            savedComparisons={savedComparisons}
            products={MOCK_PRODUCTS}
            onSelectProduct={(p) => {
              setSelectedProduct(p);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onRemoveFavorite={(id) => setFavorites(prev => prev.filter(f => f !== id))}
            onToggleCart={handleToggleCart}
            onRemoveRecentSearch={(id) => setRecentSearches(prev => prev.filter(s => s.id !== id))}
            onRemovePriceAlert={(id) => setPriceAlerts(prev => prev.filter(a => a.id !== id))}
            onAddPriceAlert={(alert) => setPriceAlerts(prev => [alert, ...prev])}
            onToggleAlertActive={(id) => setPriceAlerts(prev => prev.map(a => a.id === id ? { ...a, isActive: !a.isActive } : a))}
            clearAllSearches={() => setRecentSearches([])}
          />
        ) : (
          /* View 3: Homepage discovery list */
          <div className="animate-fade-in text-slate-800 dark:text-gray-100">
            {/* Hero search bar section */}
            <Hero 
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              selectedCategory={selectedCategory}
              setSelectedCategory={setSelectedCategory}
              onSearchSubmit={handleSearchSubmit}
            />

            {/* Filter controls row */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
              <div className="p-4 bg-white dark:bg-gray-950 border border-gray-200 dark:border-gray-800 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4">
                
                {/* Specific brand filter */}
                <div className="flex gap-4 w-full sm:w-auto overflow-x-auto pb-1 sm:pb-0">
                  <div className="flex items-center space-x-2">
                    <span className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest">Brand</span>
                    <select
                      id="brand-filter"
                      value={selectedBrand}
                      onChange={(e) => setSelectedBrand(e.target.value)}
                      className="text-xs font-semibold p-2.5 rounded-xl border border-gray-100 dark:border-gray-800 bg-slate-50 dark:bg-gray-900 text-slate-700 dark:text-gray-200"
                    >
                      {distinctBrands.map((b) => (
                        <option key={b} value={b}>{b === 'all' ? 'All Brands' : b}</option>
                      ))}
                    </select>
                  </div>

                  {/* Sorter */}
                  <div className="flex items-center space-x-2">
                    <span className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest">Sort</span>
                    <select
                      id="sort-filter"
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value)}
                      className="text-xs font-semibold p-2.5 rounded-xl border border-gray-100 dark:border-gray-800 bg-slate-50 dark:bg-gray-900 text-slate-700 dark:text-gray-200"
                    >
                      <option value="popular">Most Popular</option>
                      <option value="price_low">Lowest Price</option>
                      <option value="price_high">Highest Price</option>
                      <option value="rating">Highest Rated</option>
                    </select>
                  </div>
                </div>

                <div className="text-xs font-semibold text-gray-500 dark:text-gray-400">
                  Showing <strong className="text-blue-600 font-black">{products.length}</strong> matching comparison results
                </div>
              </div>

              {/* Main List Grid */}
              {loading ? (
                <div className="py-24 text-center">
                  <div className="w-10 h-10 border-4 border-blue-100 border-t-blue-600 rounded-full animate-spin mx-auto" />
                  <p className="mt-4 text-xs font-semibold text-gray-500">Querying store indexes...</p>
                </div>
              ) : products.length === 0 ? (
                <div className="py-24 text-center border border-dashed border-gray-200 dark:border-gray-800 rounded-3xl mt-6 bg-white dark:bg-gray-950">
                  <HelpCircle className="h-12 w-12 text-gray-300 dark:text-gray-700 mx-auto" />
                  <p className="mt-4 font-bold text-slate-800 dark:text-gray-200 text-sm">No exact matches found</p>
                  <p className="text-xs text-gray-450 dark:text-gray-500 mt-1">Try relaxing your search terms or choosing another category.</p>
                </div>
              ) : (
                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" id="products-grid">
                  {products.map((p) => (
                    <ProductCard 
                      key={p.id} 
                      product={p} 
                      onSelectProduct={(prod) => {
                        setSelectedProduct(prod);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      isFavorite={favorites.includes(p.id)}
                      onToggleFavorite={(id, e) => handleToggleFavorite(id, e)}
                      isInCart={cartItems.includes(p.id)}
                      onToggleCart={(id, e) => handleToggleCart(id, e)}
                    />
                  ))}
                </div>
              )}

              {/* SECTION: Top Deals list */}
              {selectedCategory === 'all' && !searchQuery && (
                <div className="mt-16 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-3xl p-6 sm:p-8 text-white relative overflow-hidden">
                  {/* Glowing mask */}
                  <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl pointer-events-none" />

                  <div className="flex items-center justify-between border-b border-white/10 pb-4">
                    <div className="flex items-center space-x-2">
                      <Tag className="h-5 w-5 text-amber-300 fill-amber-300" />
                      <h3 className="text-lg sm:text-xl font-black tracking-tight uppercase">SmartCart Top Discount Deals</h3>
                    </div>
                    <span className="text-[10px] sm:text-xs font-black bg-white/20 px-2.5 py-1 rounded-full uppercase">
                      Up to 41% Off
                    </span>
                  </div>

                  <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {topDeals.map((deal) => {
                      const minPrice = Math.min(...deal.offers.map(o => o.price));
                      const maxDisc = Math.max(...deal.offers.map(o => o.discountPercentage));
                      return (
                        <div 
                          key={deal.id}
                          onClick={() => {
                            setSelectedProduct(deal);
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                          }}
                          className="bg-white/10 hover:bg-white/15 backdrop-blur-sm border border-white/10 rounded-2xl p-4 cursor-pointer transition-all hover:scale-103 text-slate-100"
                        >
                          <img src={deal.imageUrl} alt={deal.title} className="w-12 h-12 object-contain bg-white/90 p-1.5 rounded-xl mx-auto" />
                          <h4 className="font-bold text-center mt-3 text-xs line-clamp-1">{deal.title}</h4>
                          <div className="text-center mt-2">
                            <span className="text-sm font-black block">From ₹{minPrice.toLocaleString('en-IN')}</span>
                            <span className="inline-block mt-1 text-[10px] font-black uppercase text-amber-300 bg-black/20 px-2 py-0.5 rounded-md">
                              Save {maxDisc}% Now
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* SECTION: Trending slider */}
              {selectedCategory === 'all' && !searchQuery && (
                <div className="mt-16 pb-16">
                  <div className="flex items-center space-x-2 border-b border-gray-200 dark:border-gray-805 pb-3">
                    <TrendingUp className="h-5 w-5 text-indigo-600" />
                    <h3 className="text-lg sm:text-xl font-black text-slate-900 dark:text-white uppercase tracking-tight">Trending Comparisons</h3>
                  </div>

                  <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-6">
                    {trendingProducts.map((p) => {
                      const minPrice = Math.min(...p.offers.map(o => o.price));
                      return (
                        <div 
                          key={p.id}
                          onClick={() => {
                            setSelectedProduct(p);
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                          }}
                          className="p-5 bg-white dark:bg-gray-950 border border-gray-200 dark:border-gray-850 rounded-2xl cursor-pointer hover:shadow-lg transition-transform duration-200 hover:-translate-y-1"
                        >
                          <img src={p.imageUrl} alt={p.title} className="w-full h-36 object-contain bg-slate-50 dark:bg-gray-900/60 p-4 rounded-xl" />
                          <h4 className="mt-3 font-extrabold text-slate-900 dark:text-gray-100 text-sm line-clamp-1">{p.title}</h4>
                          <div className="flex items-center justify-between mt-4">
                            <span className="text-sm font-black text-slate-800 dark:text-white">
                              From ₹{minPrice.toLocaleString('en-IN')}
                            </span>
                            <span className="text-xs text-blue-600 dark:text-blue-400 font-bold flex items-center space-x-0.5 group">
                              <span>Compare</span>
                              <ArrowRight className="h-3 w-3" />
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

            </div>
          </div>
        )}
      </main>

      {/* Footer component */}
      <Footer />

      {/* Dynamic Popups/Toasts HUD */}
      {toasts.length > 0 && (
        <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3 max-w-sm w-full px-4 sm:px-0">
          {toasts.map((toast) => (
            <div 
              key={toast.id} 
              className="p-4 bg-slate-900 border border-emerald-500 text-white rounded-2xl shadow-2xl flex flex-col relative overflow-hidden ring-4 ring-emerald-950/20"
            >
              {/* Progress Bar background animation */}
              <div className="absolute bottom-0 left-0 h-1 bg-emerald-500" style={{ width: '100%' }} />

              <div className="flex items-start space-x-3">
                <div className="p-1 rounded-lg bg-emerald-950 text-emerald-400 mt-0.5">
                  <Bell className="h-5 w-5 animate-bounce" />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-mono text-[10px] font-bold text-emerald-400 uppercase tracking-widest">{toast.title}</h4>
                  <p className="text-xs text-gray-300 mt-1 leading-relaxed">{toast.message}</p>
                </div>
                <button 
                  onClick={() => setToasts(prev => prev.filter(t => t.id !== toast.id))}
                  className="p-1 hover:bg-slate-800 text-gray-400 hover:text-white rounded-lg transition-colors cursor-pointer"
                >
                  <span className="text-xs font-mono">✕</span>
                </button>
              </div>

              {toast.imageUrl && (
                <div className="mt-3 p-2 bg-slate-950 rounded-xl flex items-center space-x-2 border border-slate-800">
                  <img src={toast.imageUrl} alt={toast.productTitle} className="w-8 h-8 object-contain bg-white rounded-lg p-0.5" referrerPolicy="no-referrer" />
                  <div className="min-w-0 flex-1">
                    <h5 className="font-bold text-xs truncate text-gray-100">{toast.productTitle}</h5>
                    <span className="text-[9px] text-gray-400">Patrolling live for 5% drop below cheapest store</span>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
