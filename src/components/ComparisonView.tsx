/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  ArrowLeft, Star, Heart, Share2, Sparkles, AlertCircle, ShoppingCart, 
  ChevronRight, Calendar, TrendingDown, Check, X, ShieldAlert, Zap, Award, 
  HelpCircle, Percent, Truck, ChevronLeft, MessageSquare, Tag, ShoppingBag 
} from 'lucide-react';
import { Product, StoreOffer, PriceHistoryPoint } from '../types';

interface ComparisonViewProps {
  product: Product;
  onBack: () => void;
  similarProducts: Product[];
  onSelectProduct: (p: Product) => void;
  isFavorite: boolean;
  onToggleFavorite: (id: string, e: React.MouseEvent) => void;
  isInCart: boolean;
  onToggleCart: (id: string, e?: React.MouseEvent) => void;
}

interface AIAnalysisResult {
  productId: string;
  cheapestOffer: StoreOffer;
  bestRatedOffer: StoreOffer;
  bestValueOffer: StoreOffer;
  recommendationScore: number;
  aiRecommendation: string;
  scoreBreakdown: {
    price: number;
    rating: number;
    reviewsCount: number;
    discount: number;
    delivery: number;
  };
  error?: string;
}

export default function ComparisonView({
  product,
  onBack,
  similarProducts,
  onSelectProduct,
  isFavorite,
  onToggleFavorite,
  isInCart,
  onToggleCart,
}: ComparisonViewProps) {
  const [activeImage, setActiveImage] = useState<string>(product.imageUrl);
  const [loadingAi, setLoadingAi] = useState<boolean>(true);
  const [aiData, setAiData] = useState<AIAnalysisResult | null>(null);
  const [copiedLink, setCopiedLink] = useState<boolean>(false);

  useEffect(() => {
    setActiveImage(product.imageUrl);
    fetchAIAnalysis(product.id);
  }, [product]);

  const fetchAIAnalysis = async (id: string) => {
    try {
      setLoadingAi(true);
      const res = await fetch('/api/gemini/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ productId: id }),
      });
      const data = await res.json();
      setAiData(data);
    } catch (err) {
      console.error('Error fetching AI analytics:', err);
    } finally {
      setLoadingAi(false);
    }
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  // SVG coordinate calculator for 6-months price history chart
  const renderHistoryChart = () => {
    const points = product.priceHistory;
    if (!points || points.length === 0) return null;

    const prices = points.map((p) => p.price);
    const minPrice = Math.min(...prices);
    const maxPrice = Math.max(...prices);
    const priceDiff = maxPrice - minPrice || 1;

    // SVG parameters
    const width = 500;
    const height = 200;
    const paddingLeft = 60;
    const paddingRight = 20;
    const paddingTop = 30;
    const paddingBottom = 40;

    const chartWidth = width - paddingLeft - paddingRight;
    const chartHeight = height - paddingTop - paddingBottom;

    // Map month point to coordinate
    const svgPoints = points.map((pt, i) => {
      const x = paddingLeft + (i / (points.length - 1)) * chartWidth;
      const y = height - paddingBottom - ((pt.price - minPrice) / priceDiff) * chartHeight;
      return { x, y, pt };
    });

    // Create polyline pathway string
    const dPath = svgPoints.reduce((acc, p, i) => {
      return i === 0 ? `M ${p.x} ${p.y}` : `${acc} L ${p.x} ${p.y}`;
    }, '');

    // Area path filled gradient
    const areaPath = `${dPath} L ${svgPoints[svgPoints.length - 1].x} ${height - paddingBottom} L ${svgPoints[0].x} ${height - paddingBottom} Z`;

    return (
      <div className="bg-slate-50 dark:bg-gray-900/40 p-5 rounded-2xl border border-gray-200/55 dark:border-gray-800/50 mt-5">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h4 className="font-bold text-slate-900 dark:text-white text-sm">6-Month Pricing Tendency</h4>
            <p className="text-[10px] text-gray-400 dark:text-gray-500 font-medium">Real-time crawling updates mapped monthly</p>
          </div>
          <div className="flex items-center space-x-1 text-emerald-600 dark:text-emerald-400 font-bold text-xs bg-emerald-50 dark:bg-emerald-950/20 px-2.5 py-1 rounded-full border border-emerald-100 dark:border-emerald-950">
            <TrendingDown className="h-3.5 w-3.5" />
            <span>Trending Down</span>
          </div>
        </div>

        {/* SVG Drawing Canvas */}
        <div className="relative w-full overflow-x-auto">
          <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto min-w-[320px]">
            {/* Grid Line Marks */}
            <line x1={paddingLeft} y1={paddingTop} x2={width - paddingRight} y2={paddingTop} stroke="#e2e8f0" strokeDasharray="4" className="dark:stroke-gray-800" />
            <line x1={paddingLeft} y1={paddingTop + chartHeight / 2} x2={width - paddingRight} y2={paddingTop + chartHeight / 2} stroke="#e2e8f0" strokeDasharray="4" className="dark:stroke-gray-800" />
            <line x1={paddingLeft} y1={height - paddingBottom} x2={width - paddingRight} y2={height - paddingBottom} stroke="#cbd5e1" className="dark:stroke-gray-800" />

            {/* Gradient Mask Definitions */}
            <defs>
              <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.25" />
                <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.0" />
              </linearGradient>
            </defs>

            {/* Render Bottom Area Fill */}
            <path d={areaPath} fill="url(#chartGradient)" />

            {/* Render Stroke Path */}
            <path d={dPath} fill="none" stroke="#2563eb" strokeWidth="2.5" />

            {/* Render Dot coordinates */}
            {svgPoints.map((pt, i) => (
              <g key={i}>
                <circle 
                  cx={pt.x} 
                  cy={pt.y} 
                  r="4" 
                  fill="#ffffff" 
                  stroke="#2563eb" 
                  strokeWidth="2" 
                />
                
                {/* Tooltip dynamic price text */}
                <text 
                  x={pt.x} 
                  y={pt.y - 12} 
                  textAnchor="middle" 
                  fontSize="8" 
                  fontWeight="bold" 
                  fill="#475569" 
                  className="dark:fill-gray-400 font-mono"
                >
                  ₹{(pt.pt.price / 1000).toFixed(1)}k
                </text>
              </g>
            ))}

            {/* X Axis label months */}
            {svgPoints.map((pt, i) => (
              <text 
                key={i} 
                x={pt.x} 
                y={height - 18} 
                textAnchor="middle" 
                fontSize="9" 
                fontWeight="600" 
                fill="#94a3b8"
                className="font-sans"
              >
                {pt.pt.date}
              </text>
            ))}

            {/* Y Axis bounds */}
            <text x={10} y={paddingTop + 4} fontSize="9" fontWeight="bold" fill="#64748b" className="dark:fill-gray-500 font-mono">
              ₹{(maxPrice / 1000).toFixed(1)}k
            </text>
            <text x={10} y={height - paddingBottom} fontSize="9" fontWeight="bold" fill="#64748b" className="dark:fill-gray-500 font-mono">
              ₹{(minPrice / 1000).toFixed(1)}k
            </text>
          </svg>
        </div>
      </div>
    );
  };

  // Smart algorithmic recommendation badges
  const offers = product.offers;
  const cheapest = [...offers].sort((a, b) => a.price - b.price)[0];
  const bestRated = [...offers].sort((a, b) => b.rating - a.rating)[0];
  const fastest = [...offers].sort((a, b) => a.deliveryDays - b.deliveryDays)[0];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 transition-all duration-300">
      
      {/* Return Navigation button */}
      <button 
        id="cmp-view-back-btn"
        onClick={onBack}
        className="inline-flex items-center space-x-1.5 px-3 py-1.5 text-xs sm:text-sm font-semibold text-gray-500 dark:text-gray-400 hover:bg-slate-100 dark:hover:bg-gray-900 rounded-lg transition-colors border border-gray-200 dark:border-gray-805/50"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Return to Platform Catalog</span>
      </button>

      {/* Main Container */}
      <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* LEFT COLUMN: Visual display, specifications table, charts (7/12 grid) */}
        <div className="lg:col-span-7 space-y-8">
          
          {/* Cover card and image switcher */}
          <div className="p-6 bg-white dark:bg-gray-950 border border-gray-200 dark:border-gray-800 rounded-3xl shadow-sm">
            
            {/* Header info */}
            <div className="flex justify-between items-start">
              <div>
                <span className="text-xs font-bold text-blue-600 dark:text-blue-400 tracking-wider uppercase font-mono">{product.brand}</span>
                <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white mt-1 leading-snug">{product.title}</h2>
              </div>

              {/* Action buttons list */}
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => onToggleCart(product.id)}
                  className={`p-2.5 rounded-xl border transition-all ${
                    isInCart 
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-500 dark:bg-emerald-950/20' 
                      : 'bg-slate-50 dark:bg-gray-900 border-gray-200 dark:border-gray-800 text-gray-400 font-semibold'
                  }`}
                  title={isInCart ? "In your SmartCart (Price Drop Guard Active)" : "Add to SmartCart & Track Price Drop"}
                  aria-label="Add to SmartCart"
                >
                  <ShoppingBag className={`h-4.5 w-4.5 ${isInCart ? 'fill-emerald-500' : ''}`} />
                </button>
                <button
                  onClick={(e) => onToggleFavorite(product.id, e)}
                  className={`p-2.5 rounded-xl border transition-all ${
                    isFavorite 
                      ? 'bg-rose-50 border-rose-200 text-rose-500 dark:bg-rose-950/20 font-semibold' 
                      : 'bg-slate-50 dark:bg-gray-900 border-gray-200 dark:border-gray-800 text-gray-400 font-semibold'
                  }`}
                  aria-label="Bookmark"
                >
                  <Heart className={`h-4.5 w-4.5 ${isFavorite ? 'fill-rose-500' : ''}`} />
                </button>
                <button
                  onClick={handleShare}
                  className={`p-2.5 rounded-xl border transition-all ${
                    copiedLink
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-600 dark:bg-emerald-950/20'
                      : 'bg-slate-50 dark:bg-gray-900 border-gray-200 dark:border-gray-800 text-gray-400'
                  }`}
                  aria-label="Share page link"
                >
                  {copiedLink ? <Check className="h-4.5 w-4.5" /> : <Share2 className="h-4.5 w-4.5" />}
                </button>
              </div>
            </div>

            {/* Image Stage */}
            <div className="relative pt-[60%] bg-slate-50 dark:bg-gray-900/30 rounded-2xl border border-gray-100 dark:border-gray-900 overflow-hidden mt-6">
              <img 
                src={activeImage} 
                alt={product.title} 
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-contain p-6"
              />
            </div>

            {/* Thumbnail selector slider */}
            {product.imageGallery && product.imageGallery.length > 1 && (
              <div className="mt-4 flex space-x-2">
                {product.imageGallery.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImage(img)}
                    className={`w-14 h-14 p-1 rounded-xl bg-slate-50 dark:bg-gray-900 border overflow-hidden ${
                      activeImage === img 
                        ? 'border-blue-600 scale-105 shadow-md shadow-blue-500/10' 
                        : 'border-gray-200 dark:border-gray-800 hover:border-gray-300'
                    }`}
                  >
                    <img src={img} alt="thumbnail" className="w-full h-full object-contain" referrerPolicy="no-referrer" />
                  </button>
                ))}
              </div>
            )}

            <p className="mt-6 text-sm text-slate-600 dark:text-gray-400 leading-relaxed font-medium">
              {product.description}
            </p>
          </div>

          {/* Pricing Trend Curves component */}
          {renderHistoryChart()}

          {/* Technical Specs specs key/value board */}
          <div className="p-6 bg-white dark:bg-gray-950 border border-gray-200 dark:border-gray-800 rounded-3xl shadow-sm">
            <h3 className="font-black text-slate-900 dark:text-white text-md border-b border-gray-100 dark:border-gray-800 pb-3 uppercase tracking-wide">
              Product Technical Specs
            </h3>
            <div className="mt-4 overflow-hidden border border-gray-100 dark:border-gray-900 rounded-xl">
              <table className="w-full text-left text-xs sm:text-sm">
                <tbody>
                  {product.specs.map((item, index) => (
                    <tr 
                      key={index} 
                      className={index % 2 === 0 ? 'bg-slate-50/50 dark:bg-slate-900/30' : 'bg-transparent'}
                    >
                      <td className="p-3.5 font-bold text-slate-600 dark:text-gray-400 w-1/3 border-b border-gray-100 dark:border-gray-900">{item.name}</td>
                      <td className="p-3.5 text-slate-800 dark:text-gray-200 border-b border-gray-100 dark:border-gray-900 font-medium">{item.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Customer Reviews sentiment module */}
          <div className="p-6 bg-white dark:bg-gray-950 border border-gray-200 dark:border-gray-800 rounded-3xl shadow-sm">
            <div className="flex items-center justify-between border-b border-gray-200/55 dark:border-gray-800 pb-3">
              <h3 className="font-black text-slate-900 dark:text-white text-md uppercase tracking-wide flex items-center space-x-1.5">
                <MessageSquare className="h-4 w-4 text-blue-600" />
                <span>Shopper Reviews summary</span>
              </h3>
              <div className="flex items-center space-x-1">
                <Star className="h-4 w-4 fill-amber-400 text-amber-500" />
                <span className="text-sm font-black text-slate-800 dark:text-white">{product.overallRating}/5</span>
                <span className="text-xs text-gray-400 dark:text-gray-500">Based on {product.totalReviewsCount} checkouts</span>
              </div>
            </div>

            <div className="mt-5 space-y-4">
              {product.reviews.map((r, i) => (
                <div key={i} className="p-4 bg-slate-50 dark:bg-gray-900/40 rounded-2xl border border-gray-100 dark:border-gray-905">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-black text-slate-900 dark:text-white">{r.author}</span>
                    <div className="flex items-center space-x-1">
                      <span className="font-mono text-[10px] text-gray-400 font-semibold">{r.date}</span>
                      <span className="h-4 w-px bg-gray-200 mx-1.5" />
                      <div className="flex">
                        {[...Array(5)].map((_, step) => (
                          <Star 
                            key={step} 
                            className={`h-3 w-3 ${step < r.rating ? 'fill-amber-400 text-amber-500' : 'text-gray-200 dark:text-gray-850'}`} 
                          />
                        ))}
                      </div>
                    </div>
                  </div>

                  <p className="text-xs text-slate-600 dark:text-gray-300 mt-2 leading-relaxed italic font-medium">
                    "{r.comment}"
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Merchant pricing list, AI Analyzer breakdown card (5/12 grid) */}
        <div className="lg:col-span-5 space-y-8">
          
          {/* Real-time Merchant listing panel */}
          <div className="p-6 bg-white dark:bg-gray-950 border border-gray-200 dark:border-gray-800 rounded-3xl shadow-sm">
            <h3 className="font-black text-slate-900 dark:text-white text-md border-b border-gray-100 dark:border-gray-800 pb-3 uppercase tracking-wide">
              Compare Real-Time Merchant Offers
            </h3>

            <div className="mt-5 space-y-3.5">
              {offers.map((offer) => {
                const isCheapest = offer.storeId === cheapest.storeId || offer.price === cheapest.price;
                const isBestRated = offer.rating === bestRated.rating;
                const isFastest = offer.deliveryDays === fastest.deliveryDays;

                return (
                  <div 
                    key={offer.storeId}
                    id={`offer-card-${offer.storeId}`}
                    className={`p-4 border rounded-2xl hover:bg-slate-50/50 dark:hover:bg-gray-900/50 transition-colors shadow-sm ${
                      isCheapest 
                        ? 'border-emerald-300 dark:border-emerald-900/70 bg-emerald-50/20 dark:bg-emerald-950/5' 
                        : 'border-gray-200 dark:border-gray-850'
                    }`}
                  >
                    <div className="flex justify-between items-start">
                      <div className="flex items-center space-x-2.5">
                        <div className="w-9 h-9 flex items-center justify-center bg-slate-100 dark:bg-gray-900 rounded-xl font-black text-sm text-blue-600 border border-gray-200/50 dark:border-gray-800">
                          {offer.storeName.substring(0, 1)}
                        </div>
                        <div>
                          <h4 className="font-black text-slate-900 dark:text-white text-sm">{offer.storeName}</h4>
                          <span className="inline-flex items-center text-[10px] text-gray-400 dark:text-gray-500 mt-0.5 font-bold font-mono">
                            Delays: {offer.deliveryDays} Day(s) 
                            <Truck className="h-3 w-3 ml-1 text-gray-400" />
                          </span>
                        </div>
                      </div>

                      <div className="text-right">
                        <span className="text-md sm:text-lg font-black text-slate-900 dark:text-white block">
                          ₹{offer.price.toLocaleString('en-IN')}
                        </span>
                        {offer.originalPrice > offer.price && (
                          <span className="text-[10px] font-bold text-rose-500 bg-rose-50 dark:bg-rose-950/20 border border-rose-100 dark:border-rose-950/25 px-1.5 py-0.2 rounded-md">
                            {offer.discountPercentage}% OFF
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="mt-3.5 flex items-center justify-between pt-3.5 border-t border-gray-100 dark:border-gray-900">
                      {/* Merchant indicators */}
                      <div className="flex gap-1.5">
                        {isCheapest && (
                          <span className="inline-flex items-center space-x-1.5 px-2 py-0.5 text-[9px] font-bold tracking-wider uppercase rounded-md bg-emerald-500 text-white shadow-sm">
                            <Tag className="h-2 w-2" />
                            <span>Cheapest Deal</span>
                          </span>
                        )}
                        {isFastest && (
                          <span className="inline-flex items-center space-x-1.5 px-2 py-0.5 text-[9px] font-bold tracking-wider uppercase rounded-md bg-sky-500 text-white shadow-sm">
                            <Zap className="h-2.5 w-2.5" />
                            <span>Fast Delivery</span>
                          </span>
                        )}
                      </div>

                      {/* Store Redirect button simulation */}
                      <a 
                        href={offer.url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center space-x-1 px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-[11px] font-bold shadow-sm shadow-blue-500/10 hover:shadow-md transition-all active:translate-y-0.5"
                      >
                        <span>Buy Offer</span>
                        <ChevronRight className="h-3 w-3" />
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Core AI Analyzer panel - Gemini integration */}
          <div className="p-6 bg-slate-900 dark:bg-gray-950 text-white border border-slate-800 dark:border-gray-800 rounded-3xl shadow-xl shadow-indigo-950/5 relative overflow-hidden">
            {/* Visual ambient accent glows */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/20 rounded-full blur-2xl pointer-events-none" />

            <div className="flex items-center justify-between border-b border-slate-800 pb-3.5">
              <h3 className="font-extrabold text-md flex items-center space-x-1.5 tracking-tight">
                <Sparkles className="h-5 w-5 text-indigo-400 animate-pulse" />
                <span className="bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">Gemini AI advisor dashboard</span>
              </h3>
              
              {aiData && (
                <div className="flex items-center space-x-1 bg-white/10 px-2 py-1 rounded-full border border-white/5">
                  <Award className="h-3.5 w-3.5 text-indigo-400" />
                  <span className="text-[10px] font-black tracking-wider">Score: {aiData.recommendationScore}/100</span>
                </div>
              )}
            </div>

            {/* Loading / Actual advisor card layout */}
            {loadingAi ? (
              <div className="py-14 text-center">
                <div className="w-10 h-10 border-4 border-slate-700 border-t-indigo-400 rounded-full animate-spin mx-auto" />
                <p className="text-xs text-slate-400 mt-4 leading-relaxed font-semibold">
                  Analyzing specification parameters, discount weighting, and consumer charts...
                </p>
                <p className="text-[10px] text-indigo-400/80 italic mt-1.5">Querying Gemini Flash Client</p>
              </div>
            ) : aiData && !aiData.error ? (
              <div className="space-y-5 mt-4">
                
                {/* 5-Metrics score grid breakdown */}
                <div className="p-4 bg-slate-800/50 dark:bg-gray-900/60 rounded-2xl border border-slate-800/80">
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3.5">SmartCart Algorithm Highlights</h4>
                  
                  <div className="grid grid-cols-2 gap-3.5 text-xs">
                    <div className="bg-slate-800/80 p-2.5 rounded-xl">
                      <p className="text-[10px] text-emerald-400 font-bold uppercase tracking-wider">Best Buy Selection</p>
                      <p className="font-semibold text-slate-100 mt-1">{cheapest.storeName} (₹{cheapest.price.toLocaleString('en-IN')})</p>
                    </div>
                    <div className="bg-slate-800/80 p-2.5 rounded-xl">
                      <p className="text-[10px] text-amber-400 font-bold uppercase tracking-wider">Highest Rated Offer</p>
                      <p className="font-semibold text-slate-100 mt-1">{bestRated.storeName} ({bestRated.rating}/5)</p>
                    </div>
                    <div className="bg-slate-800/80 p-2.5 rounded-xl text-center col-span-2">
                      <p className="text-[10px] text-indigo-400 font-bold uppercase tracking-wider">Fastest Delivery Merchant</p>
                      <p className="font-semibold text-slate-100 mt-1">{fastest.storeName} delivering in {fastest.deliveryDays} Day(s)</p>
                    </div>
                  </div>
                </div>

                {/* Markdown text advisor layout container */}
                <div className="text-slate-350 text-xs sm:text-sm mt-3 border-t border-slate-800 pt-4 max-h-[340px] overflow-y-auto pr-1 leading-relaxed space-y-2">
                  <div className="markdown-body text-slate-300 grid gap-3">
                    {(aiData.aiRecommendation || '').split('\n\n').map((para, idx) => {
                      if (para.startsWith('###')) {
                        return <h4 key={idx} className="font-bold text-slate-100 text-sm mt-2 border-l-2 border-indigo-500 pl-2 text-indigo-300">{para.replace('###', '')}</h4>;
                      } else if (para.startsWith('####')) {
                        return <h5 key={idx} className="font-black text-slate-200 text-xs uppercase tracking-wide mt-1.5">{para.replace('####', '')}</h5>;
                      } else if (para.startsWith('*') || para.startsWith('-')) {
                        return (
                          <div key={idx} className="bg-slate-950/40 p-3 rounded-xl border border-slate-800/50">
                            {para.split('\n').map((line, lidx) => (
                              <p key={lidx} className="text-slate-300 text-[11px] font-medium leading-relaxed mt-0.5">{line}</p>
                            ))}
                          </div>
                        );
                      }
                      return <p key={idx} className="text-slate-300 leading-relaxed font-normal text-[11px] sm:text-xs">{para}</p>;
                    })}
                  </div>
                </div>

              </div>
            ) : (
              <div className="py-6 text-center text-slate-400">
                <AlertCircle className="h-8 w-8 text-indigo-400 mx-auto opacity-70 mb-2" />
                <p className="text-xs font-semibold">Failed to load real-time AI insights.</p>
                <p className="text-[10px] px-2 text-slate-500 mt-1 leading-normal italic">
                  {aiData?.error || "We're experiencing heavy platform traffic. Please refresh or try again later."}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Similar products section */}
      {similarProducts && similarProducts.length > 0 && (
        <div className="mt-14 pt-10 border-t border-gray-200 dark:border-gray-800">
          <h3 className="text-lg sm:text-xl font-black text-slate-900 dark:text-white tracking-tight flex items-center space-x-1.5">
            <Percent className="h-5 w-5 text-indigo-500" />
            <span>Similar comparisons in category</span>
          </h3>
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-6">
            {similarProducts.map((p) => {
              const minPrice = Math.min(...p.offers.map((o) => o.price));
              return (
                <div 
                  key={p.id}
                  onClick={() => onSelectProduct(p)}
                  className="p-4 bg-white dark:bg-gray-950 border border-gray-200 dark:border-gray-810 rounded-2xl cursor-pointer hover:shadow-lg hover:border-gray-300 dark:hover:border-gray-700 transition-all duration-200"
                >
                  <img src={p.imageUrl} alt={p.title} className="w-full h-32 object-contain bg-slate-50 dark:bg-gray-900/50 p-3 rounded-xl" />
                  <h4 className="mt-3 font-bold text-slate-900 dark:text-gray-100 text-xs line-clamp-1">{p.title}</h4>
                  <div className="flex items-center justify-between mt-2.5">
                    <span className="text-xs font-black text-slate-800 dark:text-white">
                      From ₹{minPrice.toLocaleString('en-IN')}
                    </span>
                    <span className="text-[10px] text-blue-600 dark:text-blue-400 font-bold">Compare deals</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
