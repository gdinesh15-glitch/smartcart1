/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Star, ArrowRight, Heart, ShoppingBag, Tag, Percent } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  key?: string;
  product: Product;
  onSelectProduct: (p: Product) => void;
  isFavorite: boolean;
  onToggleFavorite: (id: string, e: React.MouseEvent) => void;
  isInCart: boolean;
  onToggleCart: (id: string, e: React.MouseEvent) => void;
}

export default function ProductCard({
  product,
  onSelectProduct,
  isFavorite,
  onToggleFavorite,
  isInCart,
  onToggleCart,
}: ProductCardProps) {
  // Extract offers details
  const offers = product.offers;
  const inStockOffers = offers.filter((o) => o.inStock);
  const cheapest = [...inStockOffers].sort((a, b) => a.price - b.price)[0] || offers[0];
  const maxDiscount = Math.max(...offers.map((o) => o.discountPercentage));

  return (
    <div 
      onClick={() => onSelectProduct(product)}
      className="group relative flex flex-col bg-white dark:bg-gray-950 border border-gray-200 dark:border-gray-800 rounded-2xl overflow-hidden cursor-pointer shadow-sm hover:shadow-xl hover:border-gray-300 dark:hover:border-gray-700 transition-all duration-300"
      id={`product-card-${product.id}`}
    >
      {/* Absolute Badges */}
      <div className="absolute top-3.5 left-3.5 z-10 flex flex-col space-y-1">
        {/* Category Badge */}
        <span className="px-2 py-0.5 text-[9px] font-bold tracking-wider uppercase rounded-md bg-slate-900/80 dark:bg-gray-800/80 text-white backdrop-blur-sm">
          {product.category}
        </span>
        {/* Deal discount badge */}
        {maxDiscount > 0 && (
          <span className="inline-flex items-center space-x-0.5 px-2 py-0.5 text-[9px] font-bold uppercase rounded-md bg-rose-500 text-white shadow-sm">
            <Percent className="h-2 w-2" />
            <span>{maxDiscount}% OFF</span>
          </span>
        )}
      </div>

      {/* Action Buttons Container */}
      <div className="absolute top-3.5 right-3.5 z-10 flex items-center space-x-1.5">
        {/* Cart Button */}
        <button
          id={`cart-btn-${product.id}`}
          onClick={(e) => onToggleCart(product.id, e)}
          className={`p-2 rounded-xl bg-white/90 dark:bg-gray-900/90 hover:bg-white dark:hover:bg-gray-800 transition-all duration-200 shadow-sm border border-gray-100 dark:border-gray-800/50 ${
            isInCart ? 'text-emerald-500 hover:text-emerald-600' : 'text-gray-400 dark:text-gray-500 hover:text-emerald-500'
          }`}
          title="Add to SmartCart & Monitor Price Drops"
          aria-label="Add to cart"
        >
          <ShoppingBag className={`h-4.5 w-4.5 transition-colors duration-150 ${isInCart ? 'fill-emerald-500 text-emerald-500' : ''}`} />
        </button>

        {/* Favorite Button */}
        <button
          id={`fav-btn-${product.id}`}
          onClick={(e) => onToggleFavorite(product.id, e)}
          className="p-2 rounded-xl bg-white/90 dark:bg-gray-900/90 hover:bg-white dark:hover:bg-gray-800 text-gray-400 dark:text-gray-500 hover:text-rose-500 dark:hover:text-rose-400 transition-all duration-200 shadow-sm border border-gray-100 dark:border-gray-800/50"
          aria-label="Add to favorites"
        >
          <Heart className={`h-4.5 w-4.5 transition-colors duration-150 ${isFavorite ? 'fill-rose-500 text-rose-500' : ''}`} />
        </button>
      </div>

      {/* Product Image Section */}
      <div className="relative pt-[70%] bg-slate-50 dark:bg-gray-900/40 overflow-hidden">
        <img
          src={product.imageUrl}
          alt={product.title}
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-contain p-4 group-hover:scale-105 transition-transform duration-500 ease-out"
        />
      </div>

      {/* Product Information Body */}
      <div className="flex-1 p-5 flex flex-col h-full justify-between">
        <div>
          {/* Brand & stars */}
          <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
            <span className="font-semibold text-blue-600 dark:text-blue-400 uppercase tracking-widest">{product.brand}</span>
            <div className="flex items-center space-x-1 bg-amber-50 dark:bg-amber-950/30 px-2 py-0.5 rounded-full border border-amber-100 dark:border-amber-900/20">
              <Star className="h-3 w-3 fill-amber-400 text-amber-500" />
              <span className="font-bold text-amber-700 dark:text-amber-400 text-[11px]">{product.overallRating}</span>
              <span className="text-[10px] text-amber-600/60 dark:text-amber-500/50">({product.totalReviewsCount})</span>
            </div>
          </div>

          {/* Product Title */}
          <h3 className="mt-2.5 font-bold text-slate-800 dark:text-gray-200 text-sm max-h-11 line-clamp-2 leading-snug group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-150">
            {product.title}
          </h3>
        </div>

        {/* Pricing Segment */}
        <div className="mt-4 pt-3 border-t border-gray-100 dark:border-gray-800/80">
          <div className="flex items-end justify-between">
            <div>
              <p className="text-[10px] text-gray-400 dark:text-gray-500 font-medium">Best Offer price starts at</p>
              <div className="flex items-center space-x-1.5 mt-0.5">
                <span className="text-lg font-black text-slate-900 dark:text-white">
                  ₹{cheapest.price.toLocaleString('en-IN')}
                </span>
                {cheapest.originalPrice > cheapest.price && (
                  <span className="text-xs text-gray-400 line-through font-semibold">
                    ₹{cheapest.originalPrice.toLocaleString('en-IN')}
                  </span>
                )}
              </div>
            </div>

            {/* Platform indicator badge */}
            <div className="text-right">
              <span className="text-[10px] block font-semibold text-gray-400 dark:text-gray-500">Merchant</span>
              <span className="inline-flex items-center mt-0.5 text-xs font-bold text-slate-700 dark:text-gray-300">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mr-1.5" />
                {cheapest.storeName}
              </span>
            </div>
          </div>

          <div className="mt-4 flex items-center justify-between">
            <span className="text-[10px] text-indigo-600 dark:text-indigo-400 font-bold bg-indigo-50 dark:bg-indigo-950/40 px-2 py-1 rounded-md border border-indigo-100 dark:border-indigo-900/20">
              {product.offers.length} merchants selling
            </span>

            {/* Hover Action CTA */}
            <span className="inline-flex items-center text-xs font-bold text-blue-600 dark:text-blue-400 group-hover:translate-x-1 transition-transform duration-200">
              Compare <ArrowRight className="h-3 w-3 ml-1" />
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
