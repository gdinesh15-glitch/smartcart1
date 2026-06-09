/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Product } from './types';

export const MOCK_PRODUCTS: Product[] = [
  // --- CATEGORY: SMARTPHONES ---
  {
    id: 'phone-iphone15',
    title: 'Apple iPhone 15 Pro (128GB, Natural Titanium)',
    brand: 'Apple',
    category: 'smartphones',
    imageUrl: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=500&auto=format&fit=crop&q=80',
    imageGallery: [
      'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=500&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?w=500&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500&auto=format&fit=crop&q=80'
    ],
    description: 'The Apple iPhone 15 Pro features a strong, lightweight aerospace-grade titanium design. Powered by the groundbreaking A17 Pro chip for next-level mobile gaming and performance, and a versatile 48MP main camera system with customizable action button.',
    specs: [
      { name: 'Display', value: '6.1-inch Super Retina XDR OLED, 120Hz ProMotion' },
      { name: 'Processor', value: 'Apple A17 Pro (3nm)' },
      { name: 'Memory & Storage', value: '8GB RAM | 128GB NVMe' },
      { name: 'Camera System', value: '48MP Main (OIS) + 12MP Ultra-wide + 12MP Telephoto' },
      { name: 'Battery / Charging', value: '3274 mAh, 20W Fast Charging, MagSafe' },
      { name: 'Build Quality', value: 'Titanium Frame, Ceramic Shield Front, Glass Back' },
      { name: 'Operating System', value: 'iOS 17 (Upgradable to iOS 18)' }
    ],
    reviews: [
      { author: 'Vikram S.', rating: 5, comment: 'Incredible performance and the titanium chassis feels so premium and light compared to my previous iPhone 13 Pro.', sentiment: 'positive', date: '2026-05-18' },
      { author: 'Meera K.', rating: 4, comment: 'Camera is absolute gold! Battery life is decent, gets me through 1.5 days. Wish it came default with the 25W brick at this price.', sentiment: 'positive', date: '2026-05-10' },
      { author: 'Rohan J.', rating: 3, comment: 'Gets a bit warm during intensive gaming. Otherwise a great, high-quality device.', sentiment: 'neutral', date: '2026-04-20' }
    ],
    overallRating: 4.6,
    totalReviewsCount: 1540,
    offers: [
      {
        storeId: 'amazon',
        storeName: 'Amazon',
        storeLogo: 'shopping-bag',
        url: 'https://amazon.com/dp/iphone15pro',
        price: 124900,
        originalPrice: 134900,
        discountPercentage: 7,
        deliveryDays: 1,
        deliveryCharge: 0,
        rating: 4.7,
        reviewsCount: 1200,
        inStock: true
      },
      {
        storeId: 'flipkart',
        storeName: 'Flipkart',
        storeLogo: 'shopping-cart',
        url: 'https://flipkart.com/iphone-15-pro',
        price: 123990,
        originalPrice: 134900,
        discountPercentage: 8,
        deliveryDays: 2,
        deliveryCharge: 40,
        rating: 4.5,
        reviewsCount: 310,
        inStock: true
      },
      {
        storeId: 'reliance',
        storeName: 'Reliance Digital',
        storeLogo: 'zap',
        url: 'https://reliancedigital.in/iphone-15-pro',
        price: 125900,
        originalPrice: 134900,
        discountPercentage: 6,
        deliveryDays: 3,
        deliveryCharge: 0,
        rating: 4.6,
        reviewsCount: 200,
        inStock: true
      },
      {
        storeId: 'croma',
        storeName: 'Croma',
        storeLogo: 'tv',
        url: 'https://croma.com/apple-iphone-15-pro',
        price: 122500, // Cheapest
        originalPrice: 134900,
        discountPercentage: 9,
        deliveryDays: 1, // Fastest & Cheapest!
        deliveryCharge: 0,
        rating: 4.8,
        reviewsCount: 30,
        inStock: true
      }
    ],
    priceHistory: [
      { date: '2026-01', price: 134900, storeName: 'Average' },
      { date: '2026-02', price: 132000, storeName: 'Average' },
      { date: '2026-03', price: 129000, storeName: 'Average' },
      { date: '2026-04', price: 127500, storeName: 'Average' },
      { date: '2026-05', price: 124900, storeName: 'Average' },
      { date: '2026-06', price: 122500, storeName: 'Average' }
    ]
  },
  {
    id: 'phone-galaxy-s24',
    title: 'Samsung Galaxy S24 Ultra 5G (256GB, Titanium Black)',
    brand: 'Samsung',
    category: 'smartphones',
    imageUrl: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=500&auto=format&fit=crop&q=80',
    imageGallery: [
      'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=500&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1580910051074-3eb694886505?w=500&auto=format&fit=crop&q=80'
    ],
    description: 'The Galaxy S24 Ultra welcomes a new era of Galaxy AI. Features a durable titanium frame, an embedded S Pen, a massive 200MP main camera with adaptive zoom, and a high-performance Snapdragon 8 Gen 3 for Galaxy chip.',
    specs: [
      { name: 'Display', value: '6.8-inch Dynamic AMOLED 2X, QHD+, 120Hz adaptive' },
      { name: 'Processor', value: 'Snapdragon 8 Gen 3 for Galaxy (4nm)' },
      { name: 'Memory & Storage', value: '12GB RAM | 256GB UFS 4.0' },
      { name: 'Camera System', value: '200MP Main + 50MP Periscope + 12MP Ultra-wide + 10MP Telephoto' },
      { name: 'Battery / Charging', value: '5000 mAh, 45W Fast Wired Charging, Wireless PowerShare' },
      { name: 'Special Features', value: 'Integrated S Pen, Circle to Search, Live Call Translate' },
      { name: 'Operating System', value: 'Android 14 (One UI 6.1) with 7 years of upgrades' }
    ],
    reviews: [
      { author: 'Amit P.', rating: 5, comment: 'Absolute beast! The screen is unbelievably bright and has zero glare even under blazing outdoor sun. AI editing works surprisingly well.', sentiment: 'positive', date: '2026-05-30' },
      { author: 'Divya R.', rating: 4, comment: 'Cameras are unmatched, especially the zoom range. Weight is noticeable, S Pen is handy for documents.', sentiment: 'positive', date: '2026-05-12' },
      { author: 'Suresh L.', rating: 3, comment: 'Charging takes longer than OnePlus devices. Premium phone but very expensive.', sentiment: 'neutral', date: '2026-04-18' }
    ],
    overallRating: 4.7,
    totalReviewsCount: 920,
    offers: [
      {
        storeId: 'amazon',
        storeName: 'Amazon',
        storeLogo: 'shopping-bag',
        url: 'https://amazon.com/dp/s24ultra',
        price: 119999,
        originalPrice: 129999,
        discountPercentage: 8,
        deliveryDays: 1, // Fastest
        deliveryCharge: 0,
        rating: 4.8,
        reviewsCount: 500,
        inStock: true
      },
      {
        storeId: 'flipkart',
        storeName: 'Flipkart',
        storeLogo: 'shopping-cart',
        url: 'https://flipkart.com/galaxy-s24-ultra',
        price: 116900, // Cheapest
        originalPrice: 129999,
        discountPercentage: 10,
        deliveryDays: 2,
        deliveryCharge: 0,
        rating: 4.6,
        reviewsCount: 320,
        inStock: true
      },
      {
        storeId: 'reliance',
        storeName: 'Reliance Digital',
        storeLogo: 'zap',
        url: 'https://reliancedigital.in/galaxy-s24-ultra',
        price: 118499,
        originalPrice: 129999,
        discountPercentage: 9,
        deliveryDays: 2,
        deliveryCharge: 0,
        rating: 4.7,
        reviewsCount: 80,
        inStock: true
      },
      {
        storeId: 'croma',
        storeName: 'Croma',
        storeLogo: 'tv',
        url: 'https://croma.com/samsung-galaxy-s24-ultra',
        price: 118990,
        originalPrice: 129999,
        discountPercentage: 8,
        deliveryDays: 3,
        deliveryCharge: 0,
        rating: 4.5,
        reviewsCount: 20,
        inStock: true
      }
    ],
    priceHistory: [
      { date: '2026-01', price: 129999, storeName: 'Average' },
      { date: '2026-02', price: 126000, storeName: 'Average' },
      { date: '2026-03', price: 124000, storeName: 'Average' },
      { date: '2026-04', price: 121000, storeName: 'Average' },
      { date: '2026-05', price: 119000, storeName: 'Average' },
      { date: '2026-06', price: 116900, storeName: 'Average' }
    ]
  },

  // --- CATEGORY: LAPTOPS ---
  {
    id: 'laptop-macbookair',
    title: 'Apple MacBook Air M3 (13.6-inch, 16GB RAM, 512GB SSD)',
    brand: 'Apple',
    category: 'laptops',
    imageUrl: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500&auto=format&fit=crop&q=80',
    imageGallery: [
      'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?w=500&auto=format&fit=crop&q=80'
    ],
    description: 'The standard-setter for super-light notebooks. The Apple MacBook Air featuring the M3 chip brings incredible processing speed, GPU optimizations for rendering and gaming, dual external monitor support (with lid closed), and up to 18 hours of battery life.',
    specs: [
      { name: 'Display', value: '13.6-inch Liquid Retina Display with True Tone' },
      { name: 'Processor', value: 'Apple M3 Chip (8-core CPU, 10-core GPU)' },
      { name: 'Memory', value: '16GB Unified RAM' },
      { name: 'Storage', value: '512GB Solid State Drive (SSD)' },
      { name: 'Battery Life', value: 'Up to 18 hours wireless productivity' },
      { name: 'Weight', value: '1.24 kg (2.73 lbs) - Ultra thin 0.44 inch profile' },
      { name: 'Audio & Cam', value: '1080p FaceTime HD, 4-Speaker sound system, Spatial Audio' }
    ],
    reviews: [
      { author: 'Pooja T.', rating: 5, comment: 'Unbelievably quiet (fanless design) and extremely fast. 16GB is the sweet spot for web devs and multi-tasking.', sentiment: 'positive', date: '2026-05-25' },
      { author: 'Nikhil R.', rating: 5, comment: 'The Midnight black is beautiful, and doesn’t get fingerprints easily compared to the M2. Battery spans forever!', sentiment: 'positive', date: '2026-05-15' },
      { author: 'Sonal M.', rating: 4, comment: 'Solid laptop, but screen could glare a bit under windows. A stellar machine anyway.', sentiment: 'positive', date: '2026-04-12' }
    ],
    overallRating: 4.8,
    totalReviewsCount: 680,
    offers: [
      {
        storeId: 'amazon',
        storeName: 'Amazon',
        storeLogo: 'shopping-bag',
        url: 'https://amazon.com/dp/macbookairm3',
        price: 128900,
        originalPrice: 134900,
        discountPercentage: 4,
        deliveryDays: 1, // Fastest
        deliveryCharge: 0,
        rating: 4.9,
        reviewsCount: 420,
        inStock: true
      },
      {
        storeId: 'croma',
        storeName: 'Croma',
        storeLogo: 'tv',
        url: 'https://croma.com/macbook-air-m3-16gb',
        price: 124990, // Cheapest
        originalPrice: 134900,
        discountPercentage: 7,
        deliveryDays: 2,
        deliveryCharge: 0,
        rating: 4.7,
        reviewsCount: 140,
        inStock: true
      },
      {
        storeId: 'reliance',
        storeName: 'Reliance Digital',
        storeLogo: 'zap',
        url: 'https://reliancedigital.in/macbook-air-m3',
        price: 126900,
        originalPrice: 134900,
        discountPercentage: 6,
        deliveryDays: 3,
        deliveryCharge: 0,
        rating: 4.8,
        reviewsCount: 90,
        inStock: true
      },
      {
        storeId: 'flipkart',
        storeName: 'Flipkart',
        storeLogo: 'shopping-cart',
        url: 'https://flipkart.com/macbook-air-m3',
        price: 125990,
        originalPrice: 134900,
        discountPercentage: 6,
        deliveryDays: 3,
        deliveryCharge: 50,
        rating: 4.6,
        reviewsCount: 30,
        inStock: true
      }
    ],
    priceHistory: [
      { date: '2026-01', price: 134900, storeName: 'Average' },
      { date: '2026-02', price: 133500, storeName: 'Average' },
      { date: '2026-03', price: 131900, storeName: 'Average' },
      { date: '2026-04', price: 129900, storeName: 'Average' },
      { date: '2026-05', price: 127500, storeName: 'Average' },
      { date: '2026-06', price: 124990, storeName: 'Average' }
    ]
  },
  {
    id: 'laptop-hp-spectre',
    title: 'HP Spectre x360 OLED 14 (32GB RAM, 1TB SSD, Intel Core Ultra 7)',
    brand: 'HP',
    category: 'laptops',
    imageUrl: 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=500&auto=format&fit=crop&q=80',
    imageGallery: [
      'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=500&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=500&auto=format&fit=crop&q=80'
    ],
    description: 'The crown jewel of hybrid laptops. Features a dual-sensor neural processor, beautiful 2.8K IMAX Enhanced OLED touch display, convertible hinge, and studio-grade audio with AI noise cancellation.',
    specs: [
      { name: 'Display', value: '14-inch 120Hz 2.8K OLED Touch Screen, 500 nits' },
      { name: 'Processor', value: 'Intel Core Ultra 7 155H with integrated Intel Arc Graphics' },
      { name: 'Memory & Storage', value: '32GB LPDDR5x RAM | 1TB PCIe Gen4 NVMe' },
      { name: 'Form Factor', value: '2-in-1 Convertible laptop (with stylus included)' },
      { name: 'Battery', value: '68 Wh, 65W Type-C adapter' },
      { name: 'Keyboard', value: 'Precision backlit, haptic trackpad' },
      { name: 'Operating System', value: 'Windows 11 Home with Copilot keys' }
    ],
    reviews: [
      { author: 'Rajesh G.', rating: 5, comment: 'The OLED screen is a absolute highlight. Watching content or coding on this is flawless. Stylus works wonderfully.', sentiment: 'positive', date: '2026-05-10' },
      { author: 'Anya V.', rating: 4, comment: 'Excellent performance and nice thermal management. Haptic trackpad takes some getting used to. Premium build.', sentiment: 'positive', date: '2026-04-29' }
    ],
    overallRating: 4.5,
    totalReviewsCount: 340,
    offers: [
      {
        storeId: 'amazon',
        storeName: 'Amazon',
        storeLogo: 'shopping-bag',
        url: 'https://amazon.com/dp/hpspectrex360',
        price: 154990,
        originalPrice: 169999,
        discountPercentage: 8,
        deliveryDays: 2,
        deliveryCharge: 0,
        rating: 4.6,
        reviewsCount: 180,
        inStock: true
      },
      {
        storeId: 'reliance',
        storeName: 'Reliance Digital',
        storeLogo: 'zap',
        url: 'https://reliancedigital.in/hp-spectre-x360',
        price: 149990, // Cheapest
        originalPrice: 169999,
        discountPercentage: 11,
        deliveryDays: 2,
        deliveryCharge: 0,
        rating: 4.4,
        reviewsCount: 40,
        inStock: true
      },
      {
        storeId: 'croma',
        storeName: 'Croma',
        storeLogo: 'tv',
        url: 'https://croma.com/hp-spectre-x360',
        price: 151500,
        originalPrice: 169999,
        discountPercentage: 10,
        deliveryDays: 1, // Fastest
        deliveryCharge: 0,
        rating: 4.5,
        reviewsCount: 30,
        inStock: true
      }
    ],
    priceHistory: [
      { date: '2026-01', price: 169999, storeName: 'Average' },
      { date: '2026-02', price: 165000, storeName: 'Average' },
      { date: '2026-03', price: 159990, storeName: 'Average' },
      { date: '2026-04', price: 156000, storeName: 'Average' },
      { date: '2026-05', price: 153000, storeName: 'Average' },
      { date: '2026-06', price: 149990, storeName: 'Average' }
    ]
  },

  // --- CATEGORY: HEADPHONES ---
  {
    id: 'audio-sony-wh1000xm5',
    title: 'Sony WH-1000XM5 Wireless Noise Cancelling Headphones',
    brand: 'Sony',
    category: 'headphones',
    imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&auto=format&fit=crop&q=80',
    imageGallery: [
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=500&auto=format&fit=crop&q=80'
    ],
    description: 'Industry-leading Active Noise Cancellation with two processors controlling eight microphones, customized calling clarity, high-resolution LDAC audio codec, and stellar design fitting beautifully on ears.',
    specs: [
      { name: 'Driver Size', value: '30mm dynamic drivers' },
      { name: 'Noise Cancellation', value: 'Dual processor Auto NC Optimizer (Active Noise Cancelling)' },
      { name: 'Battery Life', value: 'Up to 30 hours with ANC on | Quick Charge (3 min for 3 hours)' },
      { name: 'Connectivity', value: 'Bluetooth 5.2, Multipoint Connection, NFC' },
      { name: 'Codecs', value: 'LDAC, AAC, SBC' },
      { name: 'Weight', value: '250g lightweight design' },
      { name: 'Smart Features', value: 'Speak-to-Chat, Quick Attention, Voice assistant integration' }
    ],
    reviews: [
      { author: 'Tanmay M.', rating: 5, comment: 'The ANC isolates me completely in airplane flights. Audio signature is rich and tight, call quality is brilliant.', sentiment: 'positive', date: '2026-05-28' },
      { author: 'Kiara J.', rating: 4, comment: 'Sound is amazing but I hate that it does not fold like the XM4. Case is bulkier too. Still, comfort is unmatched.', sentiment: 'neutral', date: '2026-05-02' }
    ],
    overallRating: 4.6,
    totalReviewsCount: 2210,
    offers: [
      {
        storeId: 'amazon',
        storeName: 'Amazon',
        storeLogo: 'shopping-bag',
        url: 'https://amazon.com/dp/sonywh1000xm5',
        price: 26990, // Cheapest
        originalPrice: 34990,
        discountPercentage: 22,
        deliveryDays: 1, // Fastest & Cheapest!
        deliveryCharge: 0,
        rating: 4.7,
        reviewsCount: 1800,
        inStock: true
      },
      {
        storeId: 'flipkart',
        storeName: 'Flipkart',
        storeLogo: 'shopping-cart',
        url: 'https://flipkart.com/sony-wh-1000xm5',
        price: 27990,
        originalPrice: 34990,
        discountPercentage: 20,
        deliveryDays: 2,
        deliveryCharge: 0,
        rating: 4.5,
        reviewsCount: 250,
        inStock: true
      },
      {
        storeId: 'croma',
        storeName: 'Croma',
        storeLogo: 'tv',
        url: 'https://croma.com/sony-wh-1000xm5-headphones',
        price: 28490,
        originalPrice: 34990,
        discountPercentage: 18,
        deliveryDays: 2,
        deliveryCharge: 0,
        rating: 4.6,
        reviewsCount: 120,
        inStock: true
      },
      {
        storeId: 'reliance',
        storeName: 'Reliance Digital',
        storeLogo: 'zap',
        url: 'https://reliancedigital.in/sony-wh-1000xm5',
        price: 28990,
        originalPrice: 34990,
        discountPercentage: 17,
        deliveryDays: 3,
        deliveryCharge: 0,
        rating: 4.4,
        reviewsCount: 40,
        inStock: true
      }
    ],
    priceHistory: [
      { date: '2026-01', price: 34990, storeName: 'Average' },
      { date: '2026-02', price: 32000, storeName: 'Average' },
      { date: '2026-03', price: 29900, storeName: 'Average' },
      { date: '2026-04', price: 28500, storeName: 'Average' },
      { date: '2026-05', price: 27500, storeName: 'Average' },
      { date: '2026-06', price: 26990, storeName: 'Average' }
    ]
  },

  // --- CATEGORY: SMART WATCHES ---
  {
    id: 'watch-galaxywatch6',
    title: 'Samsung Galaxy Watch 6 LTE (44mm, Bluetooth + LTE)',
    brand: 'Samsung',
    category: 'smartwatches',
    imageUrl: 'https://images.unsplash.com/photo-1544256718-3bcf237f3974?w=500&auto=format&fit=crop&q=80',
    imageGallery: [
      'https://images.unsplash.com/photo-1544256718-3bcf237f3974?w=500&auto=format&fit=crop&q=80'
    ],
    description: 'Track your health logs, heart rhythm, sleep patterns, and daily steps on Samsung’s biggest screen yet, wrapped in a sleek, lightweight aluminum housing. Direct LTE means call functionality without your phone.',
    specs: [
      { name: 'Display', value: '1.4-inch Super AMOLED, Sapphire Crystal glass, AOD' },
      { name: 'OS / Compatibility', value: 'Wear OS 4 Powered by Samsung, Android only' },
      { name: 'Sensors', value: 'BioActive Sensor (HR, ECG, BIA), temperature, accelerometer, barometer' },
      { name: 'Storage / Memory', value: '2GB RAM | 16GB internal storage' },
      { name: 'Battery', value: '425 mAh, up to 40 hours runtime' },
      { name: 'Connectivity', value: 'WiFi, Bluetooth 5.3, LTE, NFC, GPS' },
      { name: 'Water Resistance', value: '5ATM + IP68 dust-proof and dive certified' }
    ],
    reviews: [
      { author: 'Kabir G.', rating: 4, comment: 'Excellent screen clarity, WearOS apps like Gmaps run beautifully. Battery lasts exactly 1.5 days. BIA sensor is really Cool!', sentiment: 'positive', date: '2026-05-20' },
      { author: 'Nalini P.', rating: 5, comment: 'Helped check my irregular heart patterns. Strap is super soft and interchangeable. Premium feel.', sentiment: 'positive', date: '2026-05-11' }
    ],
    overallRating: 4.4,
    totalReviewsCount: 540,
    offers: [
      {
        storeId: 'flipkart',
        storeName: 'Flipkart',
        storeLogo: 'shopping-cart',
        url: 'https://flipkart.com/samsung-galaxy-watch-6',
        price: 19999, // Cheapest
        originalPrice: 33999,
        discountPercentage: 41,
        deliveryDays: 2,
        deliveryCharge: 0,
        rating: 4.5,
        reviewsCount: 190,
        inStock: true
      },
      {
        storeId: 'amazon',
        storeName: 'Amazon',
        storeLogo: 'shopping-bag',
        url: 'https://amazon.com/dp/galaxywatch6lte',
        price: 21499,
        originalPrice: 33999,
        discountPercentage: 36,
        deliveryDays: 1, // Fastest
        deliveryCharge: 0,
        rating: 4.4,
        reviewsCount: 220,
        inStock: true
      },
      {
        storeId: 'reliance',
        storeName: 'Reliance Digital',
        storeLogo: 'zap',
        url: 'https://reliancedigital.in/galaxy-watch-6-lte',
        price: 20990,
        originalPrice: 33999,
        discountPercentage: 38,
        deliveryDays: 2,
        deliveryCharge: 0,
        rating: 4.3,
        reviewsCount: 80,
        inStock: true
      },
      {
        storeId: 'croma',
        storeName: 'Croma',
        storeLogo: 'tv',
        url: 'https://croma.com/samsung-galaxy-watch-6',
        price: 21990,
        originalPrice: 33999,
        discountPercentage: 35,
        deliveryDays: 3,
        deliveryCharge: 0,
        rating: 4.5,
        reviewsCount: 50,
        inStock: true
      }
    ],
    priceHistory: [
      { date: '2026-01', price: 33999, storeName: 'Average' },
      { date: '2026-02', price: 29990, storeName: 'Average' },
      { date: '2026-03', price: 26000, storeName: 'Average' },
      { date: '2026-04', price: 24000, storeName: 'Average' },
      { date: '2026-05', price: 21990, storeName: 'Average' },
      { date: '2026-06', price: 19999, storeName: 'Average' }
    ]
  },

  // --- CATEGORY: HOME APPLIANCES ---
  {
    id: 'appliance-dysonv15',
    title: 'Dyson V15 Detect Cordless Vacuum Cleaner',
    brand: 'Dyson',
    category: 'appliances',
    imageUrl: 'https://images.unsplash.com/photo-1558317374-067fb5f30001?w=500&auto=format&fit=crop&q=80',
    imageGallery: [
      'https://images.unsplash.com/photo-1558317374-067fb5f30001?w=500&auto=format&fit=crop&q=80'
    ],
    description: 'The most powerful, intelligent cordless vacuum yet. Dyson V15 detects invisible microscopic dust using laser illumination, counts particles, and adjusts suction power automatically based on floor type.',
    specs: [
      { name: 'Suction Power', value: '240 AW (Air Watts) boost capability' },
      { name: 'Run Time', value: 'Up to 60 minutes with fade-free performance' },
      { name: 'Laser Detect', value: 'Precisely-angled laser reveals microscopic dust on hard floors' },
      { name: 'Filtration', value: 'Fully-sealed, 5-stage filtration captures 99.99% particles' },
      { name: 'Bin Volume', value: '0.77 liters with click ejection point' },
      { name: 'Weight', value: '3.1 kg overall weight' },
      { name: 'LCD Screen', value: 'Provides real-time scientific proof of deep cleaning' }
    ],
    reviews: [
      { author: 'Nisha R.', rating: 5, comment: 'Absolutely mind-blowing. The laser makes you realize how dirty your floor actually is. Lightweight and extremely efficient.', sentiment: 'positive', date: '2026-05-19' },
      { author: 'Vikram A.', rating: 5, comment: 'High cost but completely replaces standard brooms and vacuum cords. The auto mode handles rug-to-tile transitions instantly.', sentiment: 'positive', date: '2026-05-04' }
    ],
    overallRating: 4.7,
    totalReviewsCount: 420,
    offers: [
      {
        storeId: 'amazon',
        storeName: 'Amazon',
        storeLogo: 'shopping-bag',
        url: 'https://amazon.com/dp/dysonv15detect',
        price: 65900,
        originalPrice: 74900,
        discountPercentage: 12,
        deliveryDays: 1, // Fastest
        deliveryCharge: 0,
        rating: 4.8,
        reviewsCount: 220,
        inStock: true
      },
      {
        storeId: 'croma',
        storeName: 'Croma',
        storeLogo: 'tv',
        url: 'https://croma.com/dyson-v15-detect',
        price: 63900, // Cheapest
        originalPrice: 74900,
        discountPercentage: 14,
        deliveryDays: 2,
        deliveryCharge: 0,
        rating: 4.7,
        reviewsCount: 110,
        inStock: true
      },
      {
        storeId: 'reliance',
        storeName: 'Reliance Digital',
        storeLogo: 'zap',
        url: 'https://reliancedigital.in/dyson-v15',
        price: 64500,
        originalPrice: 74900,
        discountPercentage: 13,
        deliveryDays: 2,
        deliveryCharge: 0,
        rating: 4.6,
        reviewsCount: 90,
        inStock: true
      }
    ],
    priceHistory: [
      { date: '2026-01', price: 74900, storeName: 'Average' },
      { date: '2026-02', price: 71000, storeName: 'Average' },
      { date: '2026-03', price: 69900, storeName: 'Average' },
      { date: '2026-04', price: 67000, storeName: 'Average' },
      { date: '2026-05', price: 65900, storeName: 'Average' },
      { date: '2026-06', price: 63900, storeName: 'Average' }
    ]
  }
];
