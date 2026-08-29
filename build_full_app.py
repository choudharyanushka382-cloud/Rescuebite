# build_full_app.py
import re

html_template = """<!DOCTYPE html>
<html lang="en" class="scroll-smooth">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>RescueBite — From Overproduction to Opportunity | Circular Food Ecosystem</title>
  <meta name="description" content="Predict demand, eliminate overproduction, safely redistribute surplus meals, sell rescue deals, and recover food waste through biogas and composting." />

  <!-- Favicon -->
  <link rel="icon" type="image/svg+xml" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%2310b981' stroke-width='2.5' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M12 2v20'/%3E%3Cpath d='M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6'/%3E%3Cpath d='M2 12h20'/%3E%3Ccircle cx='12' cy='12' r='10'/%3E%3C/svg%3E" />

  <!-- Google Fonts: Plus Jakarta Sans & JetBrains Mono -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800;900&family=JetBrains+Mono:wght@400;500;600;700;800&display=swap" rel="stylesheet">

  <!-- Tailwind CSS CDN with Custom Theme -->
  <script src="https://cdn.tailwindcss.com"></script>
  <script>
    tailwind.config = {
      darkMode: 'class',
      theme: {
        extend: {
          fontFamily: {
            sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
            mono: ['"JetBrains Mono"', 'monospace'],
          },
          colors: {
            brand: {
              50: '#f0fdf4',
              100: '#dcfce7',
              200: '#bbf7d0',
              300: '#86efac',
              400: '#4ade80',
              500: '#22c55e',
              600: '#16a34a',
              700: '#15803d',
              800: '#166534',
              900: '#14532d',
              950: '#052e16',
            },
            amber: {
              50: '#fffbeb',
              100: '#fef3c7',
              200: '#fde68a',
              300: '#fcd34d',
              400: '#fbbf24',
              500: '#f59e0b',
              600: '#d97706',
              700: '#b45309',
              800: '#92400e',
              900: '#78350f',
            }
          },
          boxShadow: {
            'glow-sm': '0 0 15px -3px rgba(34, 197, 94, 0.25)',
            'glow-md': '0 0 25px -5px rgba(34, 197, 94, 0.35)',
            'glow-purple': '0 0 25px -5px rgba(168, 85, 247, 0.35)',
            'glow-amber': '0 0 25px -5px rgba(245, 158, 11, 0.35)',
            'glow-emerald': '0 0 25px -5px rgba(21, 128, 61, 0.35)',
            'card': '0 10px 30px -10px rgba(0,0,0,0.06), 0 4px 6px -2px rgba(0,0,0,0.02)',
            'card-hover': '0 20px 40px -15px rgba(0,0,0,0.1), 0 0 1px 1px rgba(34, 197, 94, 0.2)',
          }
        }
      }
    }
  </script>

  <!-- React 18 & ReactDOM 18 CDN -->
  <script src="https://cdnjs.cloudflare.com/ajax/libs/react/18.2.0/umd/react.production.min.js"></script>
  <script src="https://cdnjs.cloudflare.com/ajax/libs/react-dom/18.2.0/umd/react-dom.production.min.js"></script>
  <script src="https://cdnjs.cloudflare.com/ajax/libs/babel-standalone/7.23.5/babel.min.js"></script>

  <!-- Canvas Confetti -->
  <script src="https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js"></script>

  <style>
    body {
      font-family: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
    }
    .gradient-mesh {
      background: radial-gradient(at 0% 0%, rgba(34, 197, 94, 0.10) 0px, transparent 50%),
                  radial-gradient(at 100% 0%, rgba(139, 92, 246, 0.08) 0px, transparent 50%),
                  radial-gradient(at 50% 100%, rgba(245, 158, 11, 0.06) 0px, transparent 50%);
    }
    .glass-card {
      background: rgba(255, 255, 255, 0.98);
      backdrop-filter: blur(16px);
      -webkit-backdrop-filter: blur(16px);
      border: 1px solid rgba(226, 232, 240, 0.9);
    }
    ::-webkit-scrollbar {
      width: 6px;
      height: 6px;
    }
    ::-webkit-scrollbar-track {
      background: #f8fafc;
    }
    ::-webkit-scrollbar-thumb {
      background: #cbd5e1;
      border-radius: 9999px;
    }
    ::-webkit-scrollbar-thumb:hover {
      background: #94a3b8;
    }
  </style>
</head>
<body class="bg-slate-50/95 text-slate-900 antialiased selection:bg-brand-500 selection:text-white min-h-screen relative flex flex-col justify-between">
  
  <div id="root">
    <div id="initial-loader" class="min-h-screen flex flex-col items-center justify-center p-6 text-center space-y-4">
      <div class="w-16 h-16 rounded-3xl bg-gradient-to-tr from-brand-600 to-teal-500 flex items-center justify-center text-white text-3xl font-black shadow-glow-md animate-pulse">
        🌱
      </div>
      <div>
        <h2 class="text-2xl font-black text-slate-900 tracking-tight">Rescue<span class="text-brand-600">Bite</span></h2>
        <p class="text-xs text-slate-500 font-semibold mt-1">From Overproduction to Opportunity...</p>
      </div>
    </div>
  </div>

  <script>
    window.addEventListener('error', function(e) {
      console.error('Runtime error:', e);
      var l = document.getElementById('initial-loader');
      if (l) {
        l.innerHTML = '<div class="max-w-md p-6 bg-white rounded-3xl border-2 border-rose-300 shadow-2xl text-left space-y-3">' +
          '<div class="text-3xl">⚠️</div>' +
          '<h3 class="text-base font-black text-rose-800">Application Notice</h3>' +
          '<p class="text-xs text-slate-600 font-medium">' + (e.message || 'Error occurred.') + '</p>' +
          '<button onclick="location.reload()" class="px-5 py-2.5 bg-slate-900 text-white rounded-xl text-xs font-extrabold hover:bg-slate-800 transition">Reload Website</button>' +
        '</div>';
      }
    });
  </script>

  <script type="text/babel">
__APP_CODE__
  </script>
</body>
</html>
"""

app_code = r'''
    const { useState, useEffect, useContext, createContext, useMemo } = React;

    const STORAGE_KEY = 'rescuebite_complete_ecosystem_v10';
    const DISCLAIMER_TEXT = "Final food safety responsibility remains with verified organizations and applicable food safety guidelines. RescueBite provides prototype decision support and does not independently guarantee food safety.";

    // Ecosystem Participant Users (Surplus is the Main Character)
    const INITIAL_USERS = {
      provider: {
        id: 'usr_provider_1',
        role: 'provider',
        roleLabel: 'Restaurant / Food Provider',
        name: 'Green Spoon Restaurant',
        tagline: 'Farm-to-Table Gourmet & Banquet Kitchen',
        contactPerson: 'Chef Aarav Sharma',
        address: '14 Indiranagar 100ft Road, Bengaluru',
        phone: '+91 98450 12345',
        email: 'chef.aarav@greenspoon.in',
        fssaiNumber: '21523098000142',
        avatar: '🍽️',
        impactScore: 680,
        tier: 'Silver',
        rank: 7,
        mealsRescued: 340,
        mealsDonated: 280,
        mealsSold: 60,
        wastePreventedKg: 110,
        revenueRecovered: 4500,
        plan: 'Free Trial',
        isPro: false,
        trialDaysUsed: 42,
        trialTotalDays: 60,
      },
      smallHotel: {
        id: 'usr_hotel_1',
        role: 'smallHotel',
        roleLabel: 'Small Hotel / Business',
        name: 'Sunrise Residency & Cafe',
        tagline: 'Boutique Hotel & All-Day Dining',
        contactPerson: 'Karan Mehra',
        address: '42 MG Road, Bengaluru',
        phone: '+91 98112 33445',
        email: 'karan@sunriseresidency.com',
        fssaiNumber: '11223004000551',
        avatar: '🏨',
        impactScore: 420,
        tier: 'Bronze',
        rank: 12,
        mealsRescued: 145,
        mealsDonated: 60,
        mealsSold: 85,
        wastePreventedKg: 48,
        revenueRecovered: 6375,
        plan: 'Free Trial',
        isPro: false,
        trialDaysUsed: 30,
        trialTotalDays: 60,
      },
      ngo: {
        id: 'usr_ngo_1',
        role: 'ngo',
        roleLabel: 'Food Recipient (NGO)',
        name: 'Hope Food Foundation',
        tagline: 'Zero Hunger Community Food Rescue',
        contactPerson: 'Priya Mukherjee (Director)',
        address: '88 Koramangala 4th Block, Bengaluru',
        phone: '+91 98201 54321',
        email: 'priya@hopefood.org',
        fssaiNumber: '11221003000876',
        avatar: '🤝',
        impactScore: 1220,
        tier: 'Gold',
        totalCapacity: 200,
        currentCapacity: 120,
        dietPreference: 'All (Veg & Non-Veg)',
      },
      delivery: {
        id: 'usr_delivery_1',
        role: 'delivery',
        roleLabel: 'Delivery & Logistics Partner',
        name: 'Ramesh K. (EV Green Fleet)',
        tagline: 'Temperature-Controlled EV Food Rescue Van',
        contactPerson: 'Ramesh Kumar (Fleet Lead)',
        address: 'Indiranagar Central Hub, Bengaluru',
        phone: '+91 97400 88991',
        email: 'ramesh@greenfleet.in',
        avatar: '🚚',
        impactScore: 890,
        tier: 'Gold',
        activeTrips: 2,
        completedPickups: 94,
        avgEtaMins: 14
      },
      recovery: {
        id: 'usr_recovery_1',
        role: 'recovery',
        roleLabel: 'EcoCycle Recovery Partner (Biogas/Compost)',
        name: 'EcoCycle Bio-Energy & Industrial Compost Facility',
        tagline: 'Industrial Anaerobic Digestion & Soil Organic Regeneration',
        contactPerson: 'Dr. Vikram Sen (Plant Operations Lead)',
        address: 'Plot 48, Bommasandra Industrial Bio-Cluster, Bengaluru',
        phone: '+91 99800 77665',
        email: 'ops@ecocyclebio.in',
        fssaiNumber: 'SPCB-BIO-2026-0891',
        avatar: '♻️',
        impactScore: 1540,
        tier: 'Gold',
        dailyIntakeCapacityKg: 5000,
        currentIntakeKg: 2840,
        biogasKwhGenerated: 14200,
        compostKgProduced: 8520,
        methaneAvoidedKg: 3400,
        partnerType: 'Anaerobic Biogas & Commercial Composting',
        cleanPurityAvg: 96
      }
    };

    // Initial Small Hotel Rescue Deals (25% price / 75% OFF - Cutoff 7 PM)
    const INITIAL_RESCUE_DEALS = [
      {
        id: 'deal_001',
        restaurantId: 'usr_provider_1',
        restaurantName: 'Green Spoon Restaurant',
        location: 'Indiranagar 100ft Road',
        foodName: 'Vegetable Dum Biryani with Raita Box',
        category: 'Cooked Meal',
        originalPrice: 200,
        rescuePrice: 50,
        discountLabel: '75% OFF',
        quantity: 12,
        prepTime: 'Prepared at 12:30 PM',
        availableUntil: '6:45 PM',
        image: '🍛',
        description: 'Fresh aromatic dum biryani with cooling cucumber mint raita. Packed in food-grade foil containers.',
        status: 'ACTIVE',
        rating: 4.8,
        mealsRescuedCount: 18
      },
      {
        id: 'deal_002',
        restaurantId: 'usr_hotel_1',
        restaurantName: 'Sunrise Residency & Cafe',
        location: 'MG Road',
        foodName: 'Executive Paneer Makhani Meal Tray',
        category: 'Cooked Meal',
        originalPrice: 160,
        rescuePrice: 40,
        discountLabel: '75% OFF',
        quantity: 8,
        prepTime: 'Prepared at 1:00 PM',
        availableUntil: '6:30 PM',
        image: '🍱',
        description: 'Rich paneer butter masala, 2 butter rotis, jeera rice and dal fry combo tray.',
        status: 'ACTIVE',
        rating: 4.9,
        mealsRescuedCount: 24
      },
      {
        id: 'deal_003',
        restaurantId: 'usr_hotel_1',
        restaurantName: 'Sunrise Residency & Cafe',
        location: 'MG Road',
        foodName: 'Butter Croissants & Artisan Loaves Box',
        category: 'Bakery',
        originalPrice: 240,
        rescuePrice: 60,
        discountLabel: '75% OFF',
        quantity: 6,
        prepTime: 'Baked Fresh Morning 8:00 AM',
        availableUntil: '6:15 PM',
        image: '🥐',
        description: 'Pack of 3 flaky French butter croissants and 1 sourdough breakfast loaf.',
        status: 'ACTIVE',
        rating: 4.7,
        mealsRescuedCount: 15
      },
      {
        id: 'deal_004',
        restaurantId: 'usr_provider_1',
        restaurantName: 'Green Spoon Restaurant',
        location: 'Indiranagar',
        foodName: 'South Indian Deluxe Tiffin Platter',
        category: 'Cooked Meal',
        originalPrice: 120,
        rescuePrice: 30,
        discountLabel: '75% OFF',
        quantity: 10,
        prepTime: 'Prepared at 11:45 AM',
        availableUntil: '6:50 PM',
        image: '🥞',
        description: '4 mini ghee podi idlis, 2 medu vadas, sambar and coconut tomato chutneys.',
        status: 'ACTIVE',
        rating: 4.9,
        mealsRescuedCount: 30
      }
    ];

    // Initial Leaderboard Data
    const INITIAL_LEADERBOARD = [
      {
        rank: 1,
        id: 'usr_recovery_1',
        name: 'EcoCycle Bio-Energy & Industrial Compost Facility',
        type: 'Industrial Biogas & Soil Regeneration',
        location: 'Bommasandra Bio-Cluster',
        tier: 'Gold',
        mealsRescued: 2840,
        donationsCount: 140,
        dealsSoldCount: 0,
        wastePreventedKg: 2840,
        impactScore: 1540,
        avatar: '♻️',
        badges: ['Gold Partner Badge', 'Circular Hero', 'Biogas Pioneer', 'Carbon Negative'],
        recentActivity: 'Processed 540 kg organic kitchen waste into Biogas • 1 hr ago'
      },
      {
        rank: 2,
        id: 'rest_01',
        name: 'Green Leaf Restaurant',
        type: 'Fine Dining & Catering',
        location: 'Koramangala',
        tier: 'Gold',
        mealsRescued: 1240,
        donationsCount: 88,
        dealsSoldCount: 120,
        wastePreventedKg: 380,
        impactScore: 1420,
        avatar: '🌿',
        badges: ['Gold Partner Badge', 'Impact Champion Badge', 'Zero Waste Hero', 'FSSAI Certified'],
        recentActivity: 'Donated 80 meals to Hope Foundation • Yesterday'
      },
      {
        rank: 3,
        id: 'rest_02',
        name: 'Urban Bites & Kitchen',
        type: 'Cloud Kitchen Network',
        location: 'HSR Layout',
        tier: 'Gold',
        mealsRescued: 980,
        donationsCount: 65,
        dealsSoldCount: 95,
        wastePreventedKg: 290,
        impactScore: 1150,
        avatar: '🍔',
        badges: ['Gold Partner Badge', 'Fast Responder', 'Community Champion'],
        recentActivity: 'Sold 14 Rescue Deals before 6:30 PM • 2 hrs ago'
      },
      {
        rank: 4,
        id: 'rest_03',
        name: 'Hotel Sunrise Palace',
        type: 'Hotel & Banquet',
        location: 'Whitefield',
        tier: 'Silver',
        mealsRescued: 640,
        donationsCount: 42,
        dealsSoldCount: 70,
        wastePreventedKg: 180,
        impactScore: 790,
        avatar: '🏨',
        badges: ['Silver Partner Badge', 'Banquet Hero'],
        recentActivity: 'Donated 110 banquet meals • 3 days ago'
      },
      {
        rank: 5,
        id: 'usr_provider_1',
        name: 'Green Spoon Restaurant',
        type: 'Farm-to-Table Gourmet & Banquet',
        location: 'Indiranagar 100ft Road',
        tier: 'Silver',
        mealsRescued: 340,
        donationsCount: 28,
        dealsSoldCount: 35,
        wastePreventedKg: 110,
        impactScore: 680,
        avatar: '🍽️',
        badges: ['Silver Partner Badge', 'Starter Badge', 'AI Pioneer'],
        recentActivity: 'Active listing: 80 Veg Biryani servings • Today'
      },
      {
        rank: 6,
        id: 'usr_hotel_1',
        name: 'Sunrise Residency & Cafe',
        type: 'Small Hotel & All-Day Dining',
        location: 'MG Road',
        tier: 'Bronze',
        mealsRescued: 145,
        donationsCount: 10,
        dealsSoldCount: 40,
        wastePreventedKg: 48,
        impactScore: 420,
        avatar: '🏨',
        badges: ['Bronze Partner Badge', 'Starter Badge'],
        recentActivity: 'Created 2 new Rescue Deals at 25% price • Today'
      }
    ];

    // Initial Organic Waste Batches for EcoCycle Recovery
    const INITIAL_ORGANIC_BATCHES = [
      {
        id: 'rec_batch_001',
        sourceName: 'Green Spoon Restaurant',
        wasteCategory: 'Raw Vegetable Peels & Kitchen Prep Trimmings',
        weightKg: 50,
        purityScore: 98,
        moisture: 'High (78%)',
        recommendedMethod: 'High-Rate Anaerobic Digestion (Biogas)',
        status: 'PENDING_PICKUP',
        biogasPotentialKwh: 40,
        compostPotentialKg: 18,
        reportedTime: 'Today, 10:15 AM'
      },
      {
        id: 'rec_batch_002',
        sourceName: 'Sunrise Residency & Cafe',
        wasteCategory: 'Buffet Leftovers & Expired Cooked Rice Trays',
        weightKg: 35,
        purityScore: 94,
        moisture: 'Medium (65%)',
        recommendedMethod: 'Co-Digestion + Aerobic Windrow Compost',
        status: 'DISPATCHED',
        biogasPotentialKwh: 28,
        compostPotentialKg: 12,
        reportedTime: 'Today, 11:45 AM'
      },
      {
        id: 'rec_batch_003',
        sourceName: 'Bakers Heritage Patisserie',
        wasteCategory: 'Spent Coffee Grounds & Stale Pastry Dough',
        weightKg: 40,
        purityScore: 99,
        moisture: 'Low (45%)',
        recommendedMethod: 'High-Nitrogen Microbe Enriched Soil Compost',
        status: 'PROCESSING',
        biogasPotentialKwh: 32,
        compostPotentialKg: 20,
        reportedTime: 'Yesterday, 06:30 PM'
      },
      {
        id: 'rec_batch_004',
        sourceName: 'Campus Bites Canteen',
        wasteCategory: 'Fruit Pulp, Banana Peels & Citrus Rinds',
        weightKg: 65,
        purityScore: 95,
        moisture: 'High (82%)',
        recommendedMethod: 'Acid-Neutralized Anaerobic Bio-Methane Cell',
        status: 'PENDING_PICKUP',
        biogasPotentialKwh: 52,
        compostPotentialKg: 22,
        reportedTime: 'Today, 08:30 AM'
      }
    ];

    // Smart NGO Recipient Matches
    const INITIAL_RECIPIENTS = [
      {
        id: 'ngo_1',
        name: 'Hope Food Foundation',
        category: 'Children & Community Shelter',
        address: 'Koramangala 4th Block',
        distanceKm: 2.1,
        trafficStatus: 'Light Traffic (8 mins drive)',
        pickupAvailable: true,
        estimatedPickupMinutes: 18,
        currentCapacity: 70,
        totalCapacity: 150,
        foodRequirements: 'Accepts Veg & Non-Veg Cooked Meals, Foil/Container Packed, Nut-Safe',
        dietarySupport: ['Veg', 'Non-Veg', 'Bakery'],
        storageAvailable: 'Temperature Regulated Hold Box',
        matchScore: 94,
        reasons: [
          'Closest verified recipient (2.1 km away)',
          'High capacity match (Can intake 70 of 80 meals)',
          'EV Logistics Van ready (18 mins ETA)',
          'FSSAI 100% compliant food handling certified'
        ]
      },
      {
        id: 'ngo_2',
        name: 'Community Kitchen Indiranagar',
        category: 'Daily Free Meal Program',
        address: 'Indiranagar 2nd Stage',
        distanceKm: 3.4,
        trafficStatus: 'Moderate Traffic (14 mins drive)',
        pickupAvailable: true,
        estimatedPickupMinutes: 24,
        currentCapacity: 45,
        totalCapacity: 100,
        foodRequirements: 'Strictly Vegetarian, Prepared within last 3 hours, Covered Trays',
        dietarySupport: ['Veg Only'],
        storageAvailable: 'Insulated Warm Cabinets',
        matchScore: 88,
        reasons: [
          'Immediate local shelter (3.4 km away)',
          'Intake for 45 hot meals daily',
          'Fast local volunteer dispatch ready'
        ]
      },
      {
        id: 'ngo_3',
        name: 'Shelter Support Center',
        category: 'Night Shelter & Transit Relief',
        address: 'Domlur Flyover Reach',
        distanceKm: 4.5,
        trafficStatus: 'Clear Corridor (16 mins drive)',
        pickupAvailable: true,
        estimatedPickupMinutes: 30,
        currentCapacity: 35,
        totalCapacity: 80,
        foodRequirements: 'All Cooked Food & Rice Items, Covered packaging required',
        dietarySupport: ['Veg', 'Non-Veg'],
        storageAvailable: 'Standard Chilled Hold',
        matchScore: 82,
        reasons: [
          'Verified night shelter (4.5 km away)',
          'Intake capacity for 35 meals',
          'Self-organized pickup available'
        ]
      }
    ];

    // Initial Historical Kitchen Data
    const INITIAL_HISTORICAL_DATA = [
      { id: 'h1', date: '2026-08-28', day: 'Friday', weather: 'Sunny', reservations: 32, prepared: 520, sold: 480, waste: 40, overprodRate: '7.7%' },
      { id: 'h2', date: '2026-08-27', day: 'Thursday', weather: 'Sunny', reservations: 24, prepared: 490, sold: 440, waste: 50, overprodRate: '10.2%' },
      { id: 'h3', date: '2026-08-26', day: 'Wednesday', weather: 'Rainy', reservations: 16, prepared: 470, sold: 390, waste: 80, overprodRate: '17.0%' },
      { id: 'h4', date: '2026-08-25', day: 'Tuesday', weather: 'Sunny', reservations: 18, prepared: 480, sold: 430, waste: 50, overprodRate: '10.4%' },
      { id: 'h5', date: '2026-08-24', day: 'Monday', weather: 'Rainy', reservations: 12, prepared: 450, sold: 370, waste: 80, overprodRate: '17.7%' },
      { id: 'h6', date: '2026-08-23', day: 'Sunday', weather: 'Sunny (Peak)', reservations: 42, prepared: 620, sold: 610, waste: 10, overprodRate: '1.6%' },
      { id: 'h7', date: '2026-08-22', day: 'Saturday', weather: 'Sunny', reservations: 38, prepared: 580, sold: 560, waste: 20, overprodRate: '3.4%' }
    ];

    // Initial Active Surplus (Matches Photo details)
    const INITIAL_SURPLUS = [
      {
        id: 'srp_001',
        foodName: 'Vegetable Dum Biryani with Raita',
        foodCategory: 'Cooked Meal',
        dietType: 'Veg',
        quantityServings: 80,
        quantityKg: 32,
        prepTimeOption: '30 mins ago',
        prepTimeDetails: 'Today, 12:00 PM',
        storageCondition: 'Hot Holding (>60°C)',
        storageSub: 'Insulated hot cabinet (Keeps food hot & safe)',
        packaging: 'Food-grade Foil Covered',
        safeDeadlineStr: '02:30:00',
        minutesRemaining: 150,
        status: 'GREEN',
        classificationTitle: 'SAFE REDISTRIBUTION WINDOW',
        providerName: 'Green Spoon Restaurant',
        matchStatus: 'Classified',
        assignedRecipient: 'Hope Food Foundation',
        trackingStage: 2,
        dietaryTags: ['Vegetarian', 'Nut-Free'],
        storageTemp: '65°C Insulated'
      },
      {
        id: 'srp_002',
        foodName: 'Paneer Butter Masala & Roti',
        foodCategory: 'Cooked Meal',
        dietType: 'Veg',
        quantityServings: 50,
        quantityKg: 20,
        prepTimeOption: '1 - 2 hours ago',
        prepTimeDetails: 'Today, 11:00 AM',
        storageCondition: 'Ambient Room Temp (25°C)',
        storageSub: 'Short window (under 90 mins safe consumption)',
        packaging: 'Food-grade Foil Covered',
        safeDeadlineStr: '01:15:00',
        minutesRemaining: 45,
        status: 'YELLOW',
        classificationTitle: 'URGENT REDISTRIBUTION',
        providerName: 'Sunrise Residency & Cafe',
        matchStatus: 'Matching',
        assignedRecipient: 'Hope Food Foundation',
        trackingStage: 4,
        dietaryTags: ['Vegetarian', 'Dairy'],
        storageTemp: '24°C Room'
      },
      {
        id: 'srp_003',
        foodName: 'Organic Kitchen Peels & Scraps',
        foodCategory: 'Raw/Organic Waste',
        dietType: 'Veg',
        quantityServings: 0,
        quantityKg: 50,
        prepTimeOption: '3+ hours ago (Urgent)',
        prepTimeDetails: 'Today, 09:30 AM',
        storageCondition: 'Ambient Room Temp (25°C)',
        storageSub: 'Designated organic kitchen container',
        packaging: 'Open Pan / Unpacked',
        safeDeadlineStr: '00:00:00',
        minutesRemaining: 0,
        status: 'RED',
        classificationTitle: 'ROUTE TO RECOVERY (BIOGAS/COMPOST)',
        providerName: 'Green Spoon Restaurant',
        matchStatus: 'Recovery Assigned',
        assignedRecipient: 'EcoCycle Bio-Energy Facility',
        trackingStage: 4,
        segregationScore: 98,
        dietaryTags: ['100% Biodegradable', 'Zero Plastic'],
        storageTemp: 'Ambient Clean Bin'
      }
    ];

    // Notification Feed
    const INITIAL_NOTIFICATIONS = [
      { id: 'n1', type: 'urgent', title: 'Surplus Food Identified', message: 'Vegetable Dum Biryani (80 servings) ready for fast NGO dispatch.', time: 'Just now', unread: true },
      { id: 'n2', type: 'pro', title: 'Freemium Pro Plan Available', message: '60-Day Free Trial active. Unlock AI Demand Prediction for ₹299/mo.', time: '10 mins ago', unread: true },
      { id: 'n3', type: 'rank', title: 'EcoCycle Biogas Harvest Ready', message: 'Facility processed 540 kg organic waste, generating 432 kWh clean energy!', time: '25 mins ago', unread: false },
      { id: 'n4', type: 'success', title: 'Surplus Match Verified', message: 'Hope Food Foundation verified handover of 60 lunch meals.', time: '2 hours ago', unread: false }
    ];

    // --- STATE CONTEXT PROVIDER ---
    const AppContext = createContext();

    function AppProvider({ children }) {
      const [currentPage, setCurrentPage] = useState('add-surplus'); // Surplus is Main Character by default!
      const [currentRole, setCurrentRole] = useState('provider');
      const [users, setUsers] = useState(INITIAL_USERS);
      const [rescueDeals, setRescueDeals] = useState(INITIAL_RESCUE_DEALS);
      const [leaderboard, setLeaderboard] = useState(INITIAL_LEADERBOARD);
      const [surplusItems, setSurplusItems] = useState(INITIAL_SURPLUS);
      const [recipients, setRecipients] = useState(INITIAL_RECIPIENTS);
      const [organicBatches, setOrganicBatches] = useState(INITIAL_ORGANIC_BATCHES);
      const [historyData, setHistoryData] = useState(INITIAL_HISTORICAL_DATA);
      const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);
      
      const [selectedSurplusId, setSelectedSurplusId] = useState('srp_001');
      const [activeTrackingId, setActiveTrackingId] = useState('srp_001');
      const [selectedRestaurantProfile, setSelectedRestaurantProfile] = useState(null);
      
      const [isScoreInfoOpen, setIsScoreInfoOpen] = useState(false);
      const [isDemoSwitcherOpen, setIsDemoSwitcherOpen] = useState(false);
      const [isNotificationOpen, setIsNotificationOpen] = useState(false);
      const [isPricingModalOpen, setIsPricingModalOpen] = useState(false);

      useEffect(() => {
        try {
          const saved = localStorage.getItem(STORAGE_KEY);
          if (saved) {
            const p = JSON.parse(saved);
            if (p.currentPage) setCurrentPage(p.currentPage);
            if (p.currentRole) setCurrentRole(p.currentRole);
            if (p.users) setUsers(p.users);
            if (p.rescueDeals) setRescueDeals(p.rescueDeals);
            if (p.leaderboard) setLeaderboard(p.leaderboard);
            if (p.surplusItems) setSurplusItems(p.surplusItems);
            if (p.organicBatches) setOrganicBatches(p.organicBatches);
            if (p.historyData) setHistoryData(p.historyData);
          }
        } catch(e){}
      }, []);

      useEffect(() => {
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify({
            currentPage, currentRole, users, rescueDeals, leaderboard, surplusItems, organicBatches, historyData
          }));
        } catch(e){}
      }, [currentPage, currentRole, users, rescueDeals, leaderboard, surplusItems, organicBatches, historyData]);

      const currentUser = users[currentRole] || users.provider;
      const activeSurplusItem = surplusItems.find(s => s.id === selectedSurplusId) || surplusItems[0];
      const activeTrackingItem = surplusItems.find(s => s.id === activeTrackingId) || surplusItems[0];

      const navigate = (page, roleOverride = null) => {
        if (roleOverride) setCurrentRole(roleOverride);
        setCurrentPage(page);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      };

      const switchRole = (role) => {
        setCurrentRole(role);
        setIsDemoSwitcherOpen(false);
        if (role === 'provider') setCurrentPage('provider');
        else if (role === 'smallHotel') setCurrentPage('small-hotels');
        else if (role === 'ngo') setCurrentPage('ngo');
        else if (role === 'delivery') setCurrentPage('tracking');
        else if (role === 'recovery') setCurrentPage('ecocycle-recovery');
        else setCurrentPage('landing');
      };

      const triggerConfetti = () => {
        try {
          if (window.confetti) {
            window.confetti({ particleCount: 80, spread: 70, origin: { y: 0.6 }, colors: ['#16a34a', '#22c55e', '#f59e0b', '#14532d', '#8b5cf6'] });
          }
        } catch(e){}
      };

      const awardImpact = (points, reason, stats = {}) => {
        setUsers(prev => {
          const u = prev[currentRole] || prev.provider;
          const newScore = (u.impactScore || 0) + points;
          const newRescued = (u.mealsRescued || 0) + (stats.mealsRescued || 0);
          const newDonated = (u.mealsDonated || 0) + (stats.mealsDonated || 0);
          const newSold = (u.mealsSold || 0) + (stats.mealsSold || 0);
          const newWaste = (u.wastePreventedKg || 0) + (stats.wasteKg || 0);
          const newRevenue = (u.revenueRecovered || 0) + (stats.revenue || 0);

          let tier = 'Bronze';
          if (newScore >= 1000 || newRescued >= 500) tier = 'Gold';
          else if (newScore >= 500 || newRescued >= 250) tier = 'Silver';

          const updatedUser = {
            ...u,
            impactScore: newScore,
            mealsRescued: newRescued,
            mealsDonated: newDonated,
            mealsSold: newSold,
            wastePreventedKg: newWaste,
            revenueRecovered: newRevenue,
            tier
          };

          setLeaderboard(lPrev => {
            const updated = lPrev.map(item => {
              if (item.id === u.id || item.name === u.name) {
                return {
                  ...item,
                  impactScore: newScore,
                  mealsRescued: newRescued,
                  wastePreventedKg: newWaste,
                  tier,
                  recentActivity: `${reason} • Just now`
                };
              }
              return item;
            });
            updated.sort((a, b) => b.impactScore - a.impactScore);
            return updated.map((item, idx) => ({ ...item, rank: idx + 1 }));
          });

          return {
            ...prev,
            [currentRole]: updatedUser
          };
        });
      };

      const registerRestaurant = (formData) => {
        const newId = `rest_${Date.now().toString().slice(-4)}`;
        const newRest = {
          id: newId,
          role: 'provider',
          roleLabel: formData.businessType || 'Restaurant',
          name: formData.restaurantName,
          tagline: `${formData.businessType} • Verified Food Partner`,
          contactPerson: formData.ownerName,
          address: `${formData.address}, ${formData.area}, ${formData.city} - ${formData.pincode}`,
          phone: formData.contactNumber,
          email: formData.businessEmail,
          fssaiNumber: formData.fssaiNumber || 'PENDING-REG-2026',
          avatar: formData.businessType === 'Bakery' ? '🥐' : formData.businessType === 'Small Hotel' || formData.businessType === 'Hotel' ? '🏨' : formData.businessType === 'Cafe' ? '☕' : '🍽️',
          impactScore: 100,
          tier: 'Bronze',
          rank: leaderboard.length + 1,
          mealsRescued: 0,
          mealsDonated: 0,
          mealsSold: 0,
          wastePreventedKg: 0,
          revenueRecovered: 0,
          plan: 'Free Trial (60 Days)',
          isPro: false,
          trialDaysUsed: 1,
          trialTotalDays: 60,
          registrationStatus: 'Pending Verification',
          categories: formData.foodCategories || ['Cooked meals'],
          wasteMethod: formData.wasteMethod || 'Donate manually'
        };

        setUsers(prev => ({ ...prev, [newId]: newRest, provider: newRest }));
        setLeaderboard(prev => [
          ...prev,
          {
            rank: prev.length + 1,
            id: newId,
            name: newRest.name,
            type: newRest.roleLabel,
            location: formData.area || formData.city,
            tier: 'Bronze',
            mealsRescued: 0,
            donationsCount: 0,
            dealsSoldCount: 0,
            wastePreventedKg: 0,
            impactScore: 100,
            avatar: newRest.avatar,
            badges: ['Starter Badge'],
            recentActivity: 'Registered on RescueBite • Just now'
          }
        ]);

        awardImpact(100, 'Welcome Bonus: Business Registered');
        triggerConfetti();
        return newRest;
      };

      const addRescueDeal = (deal) => {
        const origPrice = parseFloat(deal.originalPrice) || 200;
        const rescPrice = Math.round(origPrice * 0.25);
        const newDeal = {
          id: `deal_${Date.now().toString().slice(-4)}`,
          restaurantId: currentUser.id,
          restaurantName: currentUser.name,
          location: currentUser.address.split(',')[0],
          foodName: deal.foodName,
          category: deal.category || 'Cooked Meal',
          originalPrice: origPrice,
          rescuePrice: rescPrice,
          discountLabel: '75% OFF',
          quantity: parseInt(deal.quantity, 10) || 5,
          prepTime: deal.prepTime || 'Prepared recently',
          availableUntil: deal.availableUntil || '6:45 PM',
          image: deal.image || '🍱',
          description: deal.description || 'Delicious surplus meal freshly prepared and packed under safe conditions.',
          status: 'ACTIVE',
          rating: 5.0,
          mealsRescuedCount: 0
        };

        setRescueDeals(prev => [newDeal, ...prev]);
        awardImpact(15, `Listed Rescue Deal: ${newDeal.foodName}`, { mealsSold: 0 });
        triggerConfetti();
        return newDeal;
      };

      const purchaseRescueDeal = (dealId, count = 1) => {
        const deal = rescueDeals.find(d => d.id === dealId);
        if (!deal || deal.quantity < count) return false;

        setRescueDeals(prev => prev.map(d => {
          if (d.id === dealId) {
            const rem = d.quantity - count;
            return {
              ...d,
              quantity: rem,
              status: rem === 0 ? 'SOLD_OUT' : d.status,
              mealsRescuedCount: (d.mealsRescuedCount || 0) + count
            };
          }
          return d;
        }));

        const revenue = deal.rescuePrice * count;
        const wasteKg = Math.round(count * 0.35 * 10) / 10;

        awardImpact(count * 5, `Sold ${count}x Rescue Deal (${deal.foodName})`, {
          mealsRescued: count,
          mealsSold: count,
          revenue: revenue,
          wasteKg: wasteKg
        });

        triggerConfetti();
        return true;
      };

      const addSurplusListing = (data) => {
        let status = 'GREEN';
        let title = 'SAFE REDISTRIBUTION WINDOW';
        if (data.foodCategory === 'Raw/Organic Waste' || data.isExpired || data.minutesRemaining <= 0) {
          status = 'RED';
          title = 'ROUTE TO RECOVERY (BIOGAS/COMPOST)';
        } else if (data.minutesRemaining <= 60 || data.prepTimeOption === '3+ hours ago (Urgent)') {
          status = 'YELLOW';
          title = 'URGENT REDISTRIBUTION';
        }

        const newItem = {
          id: `srp_${Date.now().toString().slice(-4)}`,
          ...data,
          status,
          classificationTitle: title,
          providerName: currentUser.name,
          matchStatus: status === 'RED' ? 'Recovery Assigned' : 'Classified',
          assignedRecipient: status === 'RED' ? 'EcoCycle Bio-Energy Facility' : 'Hope Food Foundation',
          trackingStage: status === 'RED' ? 4 : 2
        };

        setSurplusItems(prev => [newItem, ...prev]);
        setSelectedSurplusId(newItem.id);
        setActiveTrackingId(newItem.id);

        if (status === 'RED') {
          const newBatch = {
            id: `rec_batch_${Date.now().toString().slice(-4)}`,
            sourceName: currentUser.name,
            wasteCategory: data.foodName,
            weightKg: data.quantityKg || 40,
            purityScore: 96,
            moisture: 'High (75%)',
            recommendedMethod: 'Anaerobic Biogas Digestion & Compost',
            status: 'PENDING_PICKUP',
            biogasPotentialKwh: Math.round((data.quantityKg || 40) * 0.8),
            compostPotentialKg: Math.round((data.quantityKg || 40) * 0.35),
            reportedTime: 'Just now'
          };
          setOrganicBatches(prev => [newBatch, ...prev]);
          awardImpact(30, `Routed ${data.quantityKg || 40} kg Organic Waste to EcoCycle`, { wasteKg: data.quantityKg || 40 });
          navigate('ecocycle-recovery');
        } else {
          awardImpact(20, 'Rapid Surplus Food Reporting', { mealsDonated: 0 });
          navigate('matching');
        }

        return newItem;
      };

      const processEcoBatch = (batchId) => {
        const batch = organicBatches.find(b => b.id === batchId);
        if (!batch) return;

        setOrganicBatches(prev => prev.map(b => {
          if (b.id === batchId) {
            return { ...b, status: 'CONVERTED' };
          }
          return b;
        }));

        setUsers(prev => {
          const rec = prev.recovery;
          return {
            ...prev,
            recovery: {
              ...rec,
              biogasKwhGenerated: rec.biogasKwhGenerated + batch.biogasPotentialKwh,
              compostKgProduced: rec.compostKgProduced + batch.compostPotentialKg,
              methaneAvoidedKg: rec.methaneAvoidedKg + Math.round(batch.weightKg * 0.25),
              currentIntakeKg: rec.currentIntakeKg + batch.weightKg
            }
          };
        });

        awardImpact(40, `Converted ${batch.weightKg} kg into Biogas & Compost`, { wasteKg: batch.weightKg });
        triggerConfetti();
      };

      const confirmMatch = (id, details) => {
        setSurplusItems(prev => prev.map(s => {
          if (s.id === id) {
            return {
              ...s,
              matchStatus: 'Matched',
              assignedRecipient: details.recipientName || 'Hope Food Foundation',
              trackingStage: 4
            };
          }
          return s;
        }));
        setActiveTrackingId(id);
        awardImpact(30, `Matched with ${details.recipientName}`, { mealsDonated: 0 });
        triggerConfetti();
        navigate('tracking');
      };

      const advanceStage = (id, stage) => {
        setSurplusItems(prev => prev.map(s => {
          if (s.id === id) {
            const u = { ...s, trackingStage: stage };
            if (stage === 7) {
              u.status = 'DELIVERED';
              u.matchStatus = 'Completed';
            }
            return u;
          }
          return s;
        }));

        if (stage === 7) {
          const item = surplusItems.find(s => s.id === id);
          const servings = item?.quantityServings || 50;
          const kg = item?.quantityKg || 20;

          awardImpact(50, `Successful Delivery to Recipient (${item?.assignedRecipient || 'NGO'})`, {
            mealsRescued: servings,
            mealsDonated: servings,
            wasteKg: kg
          });
          triggerConfetti();
        }
      };

      const updateCapacity = (val) => {
        setUsers(prev => ({
          ...prev,
          ngo: { ...prev.ngo, currentCapacity: parseInt(val, 10) || 0 }
        }));
        triggerConfetti();
      };

      const addHistoricalRecord = (record) => {
        const prep = parseInt(record.prepared, 10) || 500;
        const sld = parseInt(record.sold, 10) || 440;
        const wst = Math.max(0, prep - sld);
        const newEntry = {
          id: `h_${Date.now()}`,
          date: record.date || new Date().toISOString().slice(0, 10),
          day: record.day || 'Today',
          weather: record.weather || 'Sunny',
          reservations: parseInt(record.reservations, 10) || 20,
          prepared: prep,
          sold: sld,
          waste: wst,
          overprodRate: `${((wst / prep) * 100).toFixed(1)}%`
        };
        setHistoryData(prev => [newEntry, ...prev]);
        awardImpact(20, 'Historical Kitchen Data Contribution');
        triggerConfetti();
      };

      const upgradeToProPlan = () => {
        setUsers(prev => ({
          ...prev,
          provider: {
            ...prev.provider,
            plan: 'RescueBite Pro Plan (₹299/mo)',
            isPro: true,
            trialDaysUsed: 60
          },
          smallHotel: {
            ...prev.smallHotel,
            plan: 'RescueBite Pro Plan (₹299/mo)',
            isPro: true
          }
        }));
        triggerConfetti();
        setIsPricingModalOpen(false);
      };

      const resetDemo = () => {
        localStorage.removeItem(STORAGE_KEY);
        setUsers(INITIAL_USERS);
        setRescueDeals(INITIAL_RESCUE_DEALS);
        setLeaderboard(INITIAL_LEADERBOARD);
        setSurplusItems(INITIAL_SURPLUS);
        setRecipients(INITIAL_RECIPIENTS);
        setOrganicBatches(INITIAL_ORGANIC_BATCHES);
        setHistoryData(INITIAL_HISTORICAL_DATA);
        setNotifications(INITIAL_NOTIFICATIONS);
        setSelectedSurplusId('srp_001');
        setActiveTrackingId('srp_001');
        setCurrentRole('provider');
        setCurrentPage('add-surplus');
      };

      return (
        <AppContext.Provider value={{
          currentPage, currentRole, currentUser, users, rescueDeals, leaderboard, surplusItems, recipients, organicBatches, historyData, notifications,
          selectedSurplusId, activeSurplusItem, activeTrackingId, activeTrackingItem, selectedRestaurantProfile,
          isScoreInfoOpen, isDemoSwitcherOpen, isNotificationOpen, isPricingModalOpen,
          setIsScoreInfoOpen, setIsDemoSwitcherOpen, setIsNotificationOpen, setIsPricingModalOpen,
          setSelectedRestaurantProfile, setSelectedSurplusId, setActiveTrackingId,
          navigate, switchRole, registerRestaurant, addRescueDeal, purchaseRescueDeal, addSurplusListing, processEcoBatch,
          confirmMatch, advanceStage, updateCapacity, addHistoricalRecord, awardImpact, upgradeToProPlan, resetDemo, triggerConfetti
        }}>
          {children}
        </AppContext.Provider>
      );
    }

    function useApp() {
      return useContext(AppContext);
    }

    function use7pmTimer() {
      const [timeLeft, setTimeLeft] = useState({ hours: 1, minutes: 24, seconds: 0, isClosed: false, urgency: 'normal' });

      useEffect(() => {
        const calculateTime = () => {
          const now = new Date();
          const target = new Date();
          target.setHours(19, 0, 0, 0);

          let diffMs = target.getTime() - now.getTime();
          if (diffMs <= 0) {
            setTimeLeft({ hours: 0, minutes: 0, seconds: 0, isClosed: true, urgency: 'closed' });
          } else {
            const totalSecs = Math.floor(diffMs / 1000);
            const h = Math.floor(totalSecs / 3600);
            const m = Math.floor((totalSecs % 3600) / 60);
            const s = totalSecs % 60;
            const totalMins = totalSecs / 60;

            let urgency = 'normal';
            if (totalMins <= 30) urgency = 'ending-soon';
            else if (totalMins <= 60) urgency = 'limited-time';

            setTimeLeft({ hours: h, minutes: m, seconds: s, isClosed: false, urgency });
          }
        };

        calculateTime();
        const interval = setInterval(calculateTime, 1000);
        return () => clearInterval(interval);
      }, []);

      return timeLeft;
    }

    // --- NAVBAR (SURPLUS AS HERO / MAIN CHARACTER) ---
    function Navbar() {
      const { currentPage, currentRole, currentUser, setIsDemoSwitcherOpen, setIsNotificationOpen, setIsPricingModalOpen, navigate } = useApp();

      return (
        <header className="sticky top-0 z-40 bg-white border-b border-slate-200/90 shadow-xs">
          <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              
              <div className="flex items-center gap-2.5 sm:gap-3.5">
                <button onClick={() => navigate('add-surplus')} className="flex items-center gap-2 group text-left">
                  <div className="w-10 h-10 rounded-2xl bg-brand-600 flex items-center justify-center text-white font-black text-2xl shadow-glow-sm group-hover:scale-105 transition-all">
                    🌱
                  </div>
                  <div>
                    <span className="text-xl font-black tracking-tight text-slate-900 block leading-tight">
                      Rescue<span className="text-brand-600">Bite</span>
                    </span>
                  </div>
                </button>

                <button
                  onClick={() => setIsDemoSwitcherOpen(true)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-black bg-slate-900 text-white hover:bg-slate-800 transition shadow-2xs"
                >
                  <span>Switch User</span>
                </button>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setIsNotificationOpen(prev => !prev)}
                  className="relative p-2 rounded-xl text-amber-500 hover:bg-amber-50 transition"
                  title="Notifications"
                >
                  🔔
                  <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-amber-500 rounded-full ring-2 ring-white"></span>
                </button>

                {/* Main Character Hero Button: + Add Surplus */}
                <button
                  onClick={() => navigate('add-surplus')}
                  className={`inline-flex items-center gap-1 px-4 py-2 rounded-xl font-black text-xs transition-all shadow-glow-sm ${
                    currentPage === 'add-surplus'
                      ? 'bg-brand-700 text-white ring-2 ring-brand-400'
                      : 'bg-brand-600 hover:bg-brand-700 text-white hover:scale-105'
                  }`}
                >
                  <span>+ Add Surplus</span>
                </button>
              </div>
            </div>
          </div>
        </header>
      );
    }

    function Sidebar() {
      const { currentPage, currentUser, navigate, resetDemo, setIsPricingModalOpen } = useApp();

      const allVerticalMenuItems = [
        { id: 'add-surplus', label: 'Identify Surplus Food', icon: '🍱', badge: 'HERO', isHero: true },
        { id: 'landing', label: 'Home Page', icon: '🏠' },
        { id: 'provider', label: 'Restaurant Hub', icon: '🍽️' },
        { id: 'small-hotels', label: 'Small Hotel Desk', icon: '🏨' },
        { id: 'ecocycle-recovery', label: 'EcoCycle (Biogas/Compost)', icon: '♻️', badge: 'Green' },
        { id: 'prediction', label: 'AI Demand Hub', icon: '🔮', badge: 'AI' },
        { id: 'rescue-deals', label: 'Rescue Deals (75% OFF)', icon: '💰', badge: '7 PM' },
        { id: 'tracking', label: 'Delivery & Logistics', icon: '🚚', badge: 'Live' },
        { id: 'ngo', label: 'NGO Food Rescue', icon: '🤝' },
        { id: 'rewards', label: 'Impact League (Rankings)', icon: '🏆', badge: `#${currentUser.rank || 7}` },
        { id: 'pricing', label: 'Freemium Pro (₹299/mo)', icon: '💳', badge: '₹299' },
        { id: 'impact', label: 'Monthly Impact', icon: '📊' },
        { id: 'restaurant-register', label: 'Register Business', icon: '📝' },
        { id: 'reports', label: 'CSR & Tax Audit', icon: '📑' }
      ];

      return (
        <aside className="w-72 shrink-0 hidden md:flex flex-col justify-between bg-white border-r border-slate-200/90 min-h-[calc(100vh-4rem)] p-4 shadow-xs">
          <div>
            <div className="p-4 mb-4 rounded-2xl bg-gradient-to-b from-slate-50 to-slate-100/70 border border-slate-200/80 shadow-2xs">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-2xl bg-white border border-slate-200 flex items-center justify-center text-2xl shadow-sm">
                  {currentUser.avatar}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-xs font-black text-slate-900 truncate leading-tight">{currentUser.name}</h3>
                  <p className="text-[10px] font-bold text-brand-700 truncate mt-0.5">{currentUser.roleLabel}</p>
                </div>
              </div>

              <div className="mt-3 p-2.5 rounded-xl bg-white border border-slate-200 flex items-center justify-between text-[11px]">
                <div className="flex items-center gap-1.5">
                  <span className="text-xs">{currentUser.tier === 'Gold' ? '🏆' : currentUser.tier === 'Silver' ? '🥈' : '🥉'}</span>
                  <span className="font-extrabold text-slate-800">{currentUser.tier} Partner</span>
                </div>
                <button onClick={() => navigate('rewards')} className="font-black text-brand-700 hover:text-brand-800 underline">
                  {currentUser.impactScore} pts
                </button>
              </div>
            </div>

            <nav className="space-y-1">
              <span className="px-3 pb-2 text-[10px] font-extrabold uppercase tracking-wider text-slate-400 block">Menu Navigation</span>
              {allVerticalMenuItems.map(item => {
                const active = currentPage === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      if (item.id === 'pricing') setIsPricingModalOpen(true);
                      else navigate(item.id);
                    }}
                    className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all ${
                      item.isHero && active
                        ? 'bg-brand-600 text-white shadow-glow-sm ring-2 ring-brand-400'
                        : active
                        ? 'bg-slate-900 text-white shadow-xs'
                        : item.isHero
                        ? 'bg-brand-50 text-brand-900 hover:bg-brand-100 border border-brand-200/80 font-black'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/80'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="text-sm">{item.icon}</span>
                      <span>{item.label}</span>
                    </div>
                    {item.badge && (
                      <span className={`text-[9px] font-black px-1.5 py-0.5 rounded-md ${
                        active
                          ? 'bg-white/20 text-white'
                          : item.badge === 'HERO'
                          ? 'bg-brand-600 text-white font-black animate-pulse'
                          : item.badge === '₹299'
                          ? 'bg-amber-100 text-amber-900 font-bold'
                          : 'bg-slate-100 text-slate-600'
                      }`}>
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="pt-4 border-t border-slate-100 space-y-3">
            {/* Freemium Banner */}
            <div onClick={() => setIsPricingModalOpen(true)} className="p-3.5 rounded-2xl bg-gradient-to-r from-amber-50 to-amber-100/80 border border-amber-200 hover:border-amber-300 transition cursor-pointer shadow-2xs">
              <div className="flex justify-between items-center text-xs font-black text-amber-950">
                <span>⭐ Pro Plan</span>
                <span className="text-amber-800 font-mono">₹299/mo</span>
              </div>
              <p className="text-[10px] text-amber-900 mt-1 font-medium leading-snug">
                {currentUser.isPro ? '✓ Pro Tier Active (Unlimited AI & Reports)' : '60 Days Free Trial • Upgrade anytime'}
              </p>
            </div>

            <button onClick={resetDemo} className="w-full text-center text-[10px] font-bold text-slate-400 hover:text-rose-600 transition">
              🔄 Reset Demo State
            </button>
          </div>
        </aside>
      );
    }

    // --- IDENTIFY SURPLUS FOOD (EXACT 4-SLIDE WIZARD AS IN PHOTOS) ---
    function AddSurplus() {
      const { addSurplusListing, navigate } = useApp();
      const [slide, setSlide] = useState(1);

      const [formData, setFormData] = useState({
        foodName: 'Vegetable Dum Biryani with Raita',
        dietType: 'Veg',
        foodCategory: 'Cooked Meal',
        quantityServings: 80,
        quantityKg: 32,
        prepTimeOption: '30 mins ago',
        prepTimeDetails: 'Today, 12:00 PM',
        storageCondition: 'Hot Holding (>60°C)',
        storageSub: 'Insulated hot cabinet (Keeps food hot & safe)',
        packaging: 'Food-grade Foil Covered',
        safeDeadlineStr: '02:30:00',
        minutesRemaining: 150,
        dietaryTags: ['Vegetarian', 'Nut-Free']
      });

      // 1-Click Popular Presets
      const presets = [
        { label: 'Veg Dum', name: 'Vegetable Dum Biryani with Raita', diet: 'Veg', cat: 'Cooked Meal', servings: 80, kg: 32, prep: '30 mins ago', prepSub: 'Today, 12:00 PM', storage: 'Hot Holding (>60°C)', storageSub: 'Insulated hot cabinet (Keeps food hot & safe)', pkg: 'Food-grade Foil Covered', deadline: '02:30:00', mins: 150 },
        { label: 'Paneer Butter', name: 'Paneer Butter Masala & Roti', diet: 'Veg', cat: 'Cooked Meal', servings: 50, kg: 20, prep: '1 - 2 hours ago', prepSub: 'Today, 11:00 AM', storage: 'Hot Holding (>60°C)', storageSub: 'Insulated hot cabinet (Keeps food hot & safe)', pkg: 'Food-grade Foil Covered', deadline: '01:45:00', mins: 105 },
        { label: 'Chicken Curry', name: 'Chicken Curry & Steamed Rice', diet: 'Non-Veg', cat: 'Cooked Meal', servings: 40, kg: 18, prep: '30 mins ago', prepSub: 'Today, 12:00 PM', storage: 'Hot Holding (>60°C)', storageSub: 'Insulated hot cabinet (Keeps food hot & safe)', pkg: 'Food-grade Foil Covered', deadline: '02:15:00', mins: 135 },
        { label: 'Fresh Artisan', name: 'Fresh Artisan Sourdough & Croissants', diet: 'Veg', cat: 'Bakery Item', servings: 25, kg: 10, prep: '1 - 2 hours ago', prepSub: 'Today, 10:30 AM', storage: 'Ambient Room Temp (25°C)', storageSub: 'Short window (under 90 mins safe consumption)', pkg: 'Food-grade Foil Covered', deadline: '03:00:00', mins: 180 },
        { label: 'Organic Kitchen', name: 'Organic Kitchen Peels & Scraps', diet: 'Veg', cat: 'Raw/Organic Waste', servings: 0, kg: 45, prep: '3+ hours ago (Urgent)', prepSub: 'Today, 09:30 AM', storage: 'Ambient Room Temp (25°C)', storageSub: 'Designated organic bin', pkg: 'Open Pan / Unpacked', deadline: '00:00:00', mins: 0 }
      ];

      const applyPreset = (p) => {
        setFormData(prev => ({
          ...prev,
          foodName: p.name,
          dietType: p.diet,
          foodCategory: p.cat,
          quantityServings: p.servings,
          quantityKg: p.kg,
          prepTimeOption: p.prep,
          prepTimeDetails: p.prepSub,
          storageCondition: p.storage,
          storageSub: p.storageSub,
          packaging: p.pkg,
          safeDeadlineStr: p.deadline,
          minutesRemaining: p.mins
        }));
      };

      const handlePrepTimeSelect = (option, details, deadlineStr, mins) => {
        setFormData(prev => ({
          ...prev,
          prepTimeOption: option,
          prepTimeDetails: details,
          safeDeadlineStr: deadlineStr,
          minutesRemaining: mins
        }));
      };

      const handleStorageSelect = (storage, sub) => {
        setFormData(prev => ({
          ...prev,
          storageCondition: storage,
          storageSub: sub
        }));
      };

      const handleFinalSubmit = () => {
        addSurplusListing(formData);
      };

      // Progress bar pills matching photos
      const renderProgressBar = () => (
        <div className="flex items-center gap-1.5">
          {[1, 2, 3, 4].map(idx => (
            <div
              key={idx}
              className={`h-2 rounded-full transition-all duration-300 ${
                idx <= slide ? 'w-6 bg-brand-600' : 'w-6 bg-slate-200'
              }`}
            ></div>
          ))}
        </div>
      );

      return (
        <div className="max-w-md sm:max-w-xl mx-auto space-y-4">
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-card space-y-6">
            
            {/* Header matching Photo 1 */}
            <div className="space-y-1 pb-2">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-black uppercase text-brand-700 tracking-wider">
                  SLIDE {slide} OF 4
                </span>
                {renderProgressBar()}
              </div>

              <h1 className="text-2xl sm:text-3xl font-black text-slate-900 flex items-center gap-2">
                <span>🍱</span> Identify Surplus Food
              </h1>
            </div>

            {/* SLIDE 1: Food Details & Dietary Category */}
            {slide === 1 && (
              <div className="space-y-5 animate-in fade-in">
                <h3 className="text-sm font-black text-slate-900">
                  Slide 1: Food Details & Dietary Category
                </h3>

                {/* 1-Click Presets */}
                <div className="space-y-2">
                  <span className="text-[10px] font-black uppercase tracking-wider text-amber-500 flex items-center gap-1">
                    ⚡ 1-CLICK POPULAR PRESETS:
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {presets.map(p => (
                      <button
                        key={p.label}
                        type="button"
                        onClick={() => applyPreset(p)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-bold transition border ${
                          formData.foodName === p.name
                            ? 'bg-brand-50 text-brand-900 border-brand-400 shadow-2xs font-black'
                            : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        {p.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Food Item Name / Title */}
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-slate-700">Food Item Name / Title</label>
                  <input
                    type="text"
                    value={formData.foodName}
                    onChange={e => setFormData({ ...formData, foodName: e.target.value })}
                    className="w-full px-4 py-3 bg-white border border-slate-300 rounded-2xl text-xs sm:text-sm font-bold text-slate-900 focus:ring-2 focus:ring-brand-500 focus:border-brand-500 transition"
                    placeholder="e.g. Vegetable Dum Biryani with Raita"
                  />
                </div>

                {/* Dietary Classification (4 items in row/grid) */}
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-slate-700">Dietary Classification</label>
                  <div className="grid grid-cols-4 gap-2">
                    {[
                      { id: 'Veg', label: 'Veg', icon: '🥦' },
                      { id: 'Non-Veg', label: 'Non-Veg', icon: '🍗' },
                      { id: 'Vegan', label: 'Vegan', icon: '🌱' },
                      { id: 'Egg', label: 'Egg', icon: '🥚' },
                    ].map(d => {
                      const selected = formData.dietType === d.id;
                      return (
                        <button
                          key={d.id}
                          type="button"
                          onClick={() => setFormData({ ...formData, dietType: d.id })}
                          className={`py-3 px-2 rounded-2xl text-xs font-black flex flex-col items-center justify-center gap-1 border transition ${
                            selected
                              ? 'bg-brand-50 border-brand-500 text-brand-900 ring-1 ring-brand-500'
                              : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                          }`}
                        >
                          <span className="text-base">{d.icon}</span>
                          <span>{d.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Food Category (4 items 2x2 grid) */}
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-slate-700">Food Category</label>
                  <div className="grid grid-cols-2 gap-2.5">
                    {[
                      'Cooked Meal',
                      'Packaged Food',
                      'Bakery Item',
                      'Raw/Organic Waste'
                    ].map(cat => {
                      const selected = formData.foodCategory === cat;
                      return (
                        <button
                          key={cat}
                          type="button"
                          onClick={() => setFormData({ ...formData, foodCategory: cat })}
                          className={`py-3 px-4 rounded-2xl text-xs font-black text-center border transition ${
                            selected
                              ? 'bg-brand-50 border-brand-500 text-brand-900 ring-1 ring-brand-500'
                              : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                          }`}
                        >
                          {cat}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Quantity & Weight row with +10 and +5kg buttons */}
                <div className="grid grid-cols-2 gap-3 pt-1">
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-slate-700">Quantity (Servings)</label>
                    <div className="flex items-center gap-1.5">
                      <input
                        type="number"
                        min="0"
                        value={formData.quantityServings}
                        onChange={e => setFormData({ ...formData, quantityServings: parseInt(e.target.value, 10) || 0 })}
                        className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-2xl text-xs font-black text-slate-900"
                      />
                      <button
                        type="button"
                        onClick={() => setFormData(p => ({ ...p, quantityServings: (p.quantityServings || 0) + 10 }))}
                        className="px-3 py-2.5 bg-slate-100 hover:bg-slate-200 border border-slate-200 rounded-2xl text-xs font-black text-slate-700 shrink-0"
                      >
                        +10
                      </button>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-slate-700">Weight (Kilograms)</label>
                    <div className="flex items-center gap-1.5">
                      <input
                        type="number"
                        min="1"
                        value={formData.quantityKg}
                        onChange={e => setFormData({ ...formData, quantityKg: parseFloat(e.target.value) || 0 })}
                        className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-2xl text-xs font-black text-slate-900"
                      />
                      <button
                        type="button"
                        onClick={() => setFormData(p => ({ ...p, quantityKg: (p.quantityKg || 0) + 5 }))}
                        className="px-3 py-2.5 bg-slate-100 hover:bg-slate-200 border border-slate-200 rounded-2xl text-xs font-black text-slate-700 shrink-0"
                      >
                        +5kg
                      </button>
                    </div>
                  </div>
                </div>

                {/* Full-width Next button matching photo */}
                <button
                  type="button"
                  onClick={() => setSlide(2)}
                  className="w-full py-4 bg-brand-600 hover:bg-brand-700 text-white font-black text-sm rounded-2xl shadow-glow-sm transition hover:scale-102 flex items-center justify-center gap-2 mt-4"
                >
                  <span>Slide 2: Preparation Timing →</span>
                </button>
              </div>
            )}

            {/* SLIDE 2: When Prepared & Safe Consumption Window */}
            {slide === 2 && (
              <div className="space-y-5 animate-in fade-in">
                <h3 className="text-sm font-black text-slate-900">
                  Slide 2: When Prepared & Safe Consumption Window
                </h3>

                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-slate-700">When was this food batch cooked / prepared?</label>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { option: '30 mins ago', details: 'Today, 12:00 PM', deadline: '02:30:00', mins: 150 },
                      { option: '1 – 2 hours ago', details: 'Today, 11:00 AM', deadline: '01:15:00', mins: 75 },
                      { option: '3+ hours ago (Urgent)', details: 'Today, 09:30 AM', deadline: '00:42:00', mins: 42 },
                    ].map(p => {
                      const selected = formData.prepTimeOption.includes(p.option.split(' ')[0]);
                      return (
                        <button
                          key={p.option}
                          type="button"
                          onClick={() => handlePrepTimeSelect(p.option, p.details, p.deadline, p.mins)}
                          className={`p-3 rounded-2xl text-left border transition flex flex-col justify-between ${
                            selected
                              ? 'bg-brand-50 border-brand-500 ring-1 ring-brand-500'
                              : 'bg-slate-50 border-slate-200 hover:bg-slate-100'
                          }`}
                        >
                          <span className="text-xs font-black text-slate-900 leading-snug">{p.option}</span>
                          <span className="text-[10px] text-slate-500 mt-1 font-medium">{p.details}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Safe Consumption Deadline Box matching Photo 2 */}
                <div className="p-5 rounded-3xl bg-brand-50/70 border border-brand-300 flex items-center justify-between gap-3">
                  <div className="space-y-1">
                    <span className="text-[10px] font-black uppercase tracking-wider text-slate-500 block">
                      SAFE CONSUMPTION DEADLINE
                    </span>
                    <div className="flex items-center gap-1.5 text-xs font-black text-brand-900">
                      <span className="w-2.5 h-2.5 rounded-full bg-brand-600"></span>
                      <span>Safe Redistribution Window</span>
                    </div>
                    <p className="text-[11px] text-slate-600 font-medium leading-tight mt-0.5">
                      Food is securely within the safe priority redistribution threshold.
                    </p>
                  </div>

                  <div className="bg-white border border-slate-200 rounded-2xl px-4 py-2.5 shadow-2xs text-center shrink-0">
                    <span className="text-base sm:text-lg font-mono font-black text-brand-700 block">
                      {formData.safeDeadlineStr}
                    </span>
                    <span className="text-[9px] font-black uppercase tracking-wider text-slate-400 block -mt-0.5">
                      LEFT
                    </span>
                  </div>
                </div>

                {/* Back and Next buttons */}
                <div className="flex items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setSlide(1)}
                    className="px-6 py-3.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-black text-xs rounded-2xl transition"
                  >
                    Back
                  </button>

                  <button
                    type="button"
                    onClick={() => setSlide(3)}
                    className="flex-1 py-3.5 bg-brand-600 hover:bg-brand-700 text-white font-black text-xs rounded-2xl shadow-glow-sm transition hover:scale-102 flex items-center justify-center gap-2"
                  >
                    <span>Slide 3: Storage & Packaging →</span>
                  </button>
                </div>
              </div>
            )}

            {/* SLIDE 3: Storage Conditions & Packaging Integrity */}
            {slide === 3 && (
              <div className="space-y-5 animate-in fade-in">
                <h3 className="text-sm font-black text-slate-900">
                  Slide 3: Storage Conditions & Packaging Integrity
                </h3>

                {/* Storage Condition options */}
                <div className="space-y-2">
                  <label className="block text-xs font-bold text-slate-700">Storage Condition</label>
                  <div className="space-y-2">
                    {[
                      { title: 'Hot Holding (>60°C)', sub: 'Insulated hot cabinet (Keeps food hot & safe)' },
                      { title: 'Chilled Cold Room (under 4°C)', sub: 'Refrigerated cold chain (24h preservation)' },
                      { title: 'Ambient Room Temp (25°C)', sub: 'Short window (under 90 mins safe consumption)' }
                    ].map(st => {
                      const selected = formData.storageCondition.includes(st.title.slice(0, 10));
                      return (
                        <div
                          key={st.title}
                          onClick={() => handleStorageSelect(st.title, st.sub)}
                          className={`p-4 rounded-2xl border cursor-pointer flex items-center justify-between transition ${
                            selected
                              ? 'bg-brand-50 border-brand-500 ring-1 ring-brand-500'
                              : 'bg-slate-50 border-slate-200 hover:bg-slate-100'
                          }`}
                        >
                          <div>
                            <h4 className="text-xs font-black text-slate-900">{st.title}</h4>
                            <p className="text-[11px] text-slate-500 font-medium">{st.sub}</p>
                          </div>
                          {selected && (
                            <span className="text-brand-600 font-black text-sm">✓</span>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Packaging Status (3 options) */}
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-slate-700">Packaging Status</label>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      'Airtight Sealed',
                      'Food-grade Foil Covered',
                      'Open Pan / Unpacked'
                    ].map(pkg => {
                      const selected = formData.packaging === pkg;
                      return (
                        <button
                          key={pkg}
                          type="button"
                          onClick={() => setFormData({ ...formData, packaging: pkg })}
                          className={`py-3 px-2 rounded-2xl text-[11px] font-black text-center border transition ${
                            selected
                              ? 'bg-brand-50 border-brand-500 text-brand-900 ring-1 ring-brand-500'
                              : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                          }`}
                        >
                          {pkg}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Back and Next buttons */}
                <div className="flex items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setSlide(2)}
                    className="px-6 py-3.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-black text-xs rounded-2xl transition"
                  >
                    Back
                  </button>

                  <button
                    type="button"
                    onClick={() => setSlide(4)}
                    className="flex-1 py-3.5 bg-brand-600 hover:bg-brand-700 text-white font-black text-xs rounded-2xl shadow-glow-sm transition hover:scale-102 flex items-center justify-center gap-2"
                  >
                    <span>Slide 4: View Smart Classification →</span>
                  </button>
                </div>
              </div>
            )}

            {/* SLIDE 4: Smart Classification & Dispatch */}
            {slide === 4 && (
              <div className="space-y-5 animate-in fade-in">
                <h3 className="text-sm font-black text-slate-900">
                  Slide 4: Smart Safety Classification & Routing
                </h3>

                {/* Dynamic Summary Card */}
                {formData.foodCategory === 'Raw/Organic Waste' || formData.minutesRemaining <= 0 ? (
                  <div className="p-6 rounded-3xl bg-emerald-50 border-2 border-emerald-400 space-y-3">
                    <span className="px-3 py-1 bg-emerald-200 text-emerald-950 rounded-full text-[10px] font-black uppercase">
                      🔴 Route to Recovery (Biogas/Compost)
                    </span>
                    <h4 className="text-lg font-black text-slate-900">{formData.foodName}</h4>
                    <p className="text-xs text-slate-600 leading-relaxed font-medium">
                      Inedible kitchen scrap. Routed straight to <strong>EcoCycle Bio-Energy Facility</strong> for clean energy generation and soil enrichment.
                    </p>
                    <div className="p-3 bg-white rounded-2xl border border-emerald-200 text-xs font-bold text-emerald-900 flex justify-between">
                      <span>⚡ Estimated Biogas: <strong>{Math.round((formData.quantityKg || 40) * 0.8)} kWh</strong></span>
                      <span>🌿 Compost: <strong>{Math.round((formData.quantityKg || 40) * 0.35)} kg</strong></span>
                    </div>
                  </div>
                ) : formData.minutesRemaining <= 60 ? (
                  <div className="p-6 rounded-3xl bg-amber-50 border-2 border-amber-400 space-y-3">
                    <span className="px-3 py-1 bg-amber-200 text-amber-950 rounded-full text-[10px] font-black uppercase">
                      🟡 Urgent Redistribution Window
                    </span>
                    <h4 className="text-lg font-black text-slate-900">{formData.foodName}</h4>
                    <p className="text-xs text-slate-600 leading-relaxed font-medium">
                      Under 60 mins remaining. Prioritized for immediate local shelter pickup or 75% OFF 7 PM Rescue Deals.
                    </p>
                    <div className="p-3 bg-white rounded-2xl border border-amber-200 text-xs font-bold text-amber-900 flex justify-between">
                      <span>⏱️ Window: <strong>{formData.minutesRemaining} mins left</strong></span>
                      <span>📦 {formData.quantityServings} servings ({formData.quantityKg} kg)</span>
                    </div>
                  </div>
                ) : (
                  <div className="p-6 rounded-3xl bg-brand-50 border-2 border-brand-400 space-y-3">
                    <span className="px-3 py-1 bg-brand-200 text-brand-950 rounded-full text-[10px] font-black uppercase">
                      🟢 Safe Redistribution Window (96% Score)
                    </span>
                    <h4 className="text-lg font-black text-slate-900">{formData.foodName}</h4>
                    <p className="text-xs text-slate-600 leading-relaxed font-medium">
                      Food is freshly held in temperature control. Ready for immediate smart matching with verified local shelters.
                    </p>
                    <div className="p-3 bg-white rounded-2xl border border-brand-200 text-xs font-bold text-brand-900 flex justify-between">
                      <span>⏱️ Remaining: <strong>{formData.safeDeadlineStr}</strong></span>
                      <span>🍲 {formData.quantityServings} servings ({formData.quantityKg} kg)</span>
                    </div>
                  </div>
                )}

                {/* Back and Confirm buttons */}
                <div className="flex items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setSlide(3)}
                    className="px-6 py-3.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-black text-xs rounded-2xl transition"
                  >
                    Back
                  </button>

                  <button
                    type="button"
                    onClick={handleFinalSubmit}
                    className="flex-1 py-4 bg-brand-600 hover:bg-brand-700 text-white font-black text-xs sm:text-sm rounded-2xl shadow-glow-sm transition hover:scale-102 flex items-center justify-center gap-2"
                  >
                    <span>Confirm & Find Verified Match ➔</span>
                  </button>
                </div>
              </div>
            )}

          </div>
        </div>
      );
    }

    // --- LANDING PAGE ---
    function LandingPage() {
      const { navigate, setIsPricingModalOpen } = useApp();

      return (
        <div className="space-y-16 sm:space-y-24 pb-20 gradient-mesh -m-4 sm:-m-6 lg:-m-8 p-4 sm:p-6 lg:p-8">
          <section className="text-center max-w-4xl mx-auto space-y-6 pt-6 sm:pt-12">
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-brand-100 border border-brand-300 text-brand-900 text-xs font-black shadow-sm">
              <span>✨ From Overproduction to Opportunity</span>
            </div>

            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black text-slate-900 tracking-tight leading-[1.08]">
              Don't Just Manage Food Waste. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-600 via-teal-600 to-brand-800">
                Predict, Prevent & Rescue It.
              </span>
            </h1>

            <p className="text-base sm:text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed font-medium">
              RescueBite gives commercial kitchens next-best-action intelligence. Predict demand, eliminate overproduction, safely redistribute surplus meals to NGOs, and recover inedible food waste into clean Biogas and rich Organic Compost.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-4">
              <button onClick={() => navigate('add-surplus')} className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-brand-600 hover:bg-brand-700 text-white font-black text-sm shadow-glow-sm hover:scale-105 transition flex items-center justify-center gap-2">
                <span>🍱 Identify Surplus Food Now →</span>
              </button>
              <button onClick={() => setIsPricingModalOpen(true)} className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-black text-sm shadow-glow-amber transition hover:scale-105">
                ⭐ Freemium Pro Plan (₹299/mo)
              </button>
              <button onClick={() => navigate('ecocycle-recovery')} className="w-full sm:w-auto px-6 py-4 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-black text-xs shadow-card transition hover:scale-105">
                ♻️ EcoCycle Recovery
              </button>
            </div>
          </section>

          <section className="glass-card rounded-3xl p-6 sm:p-10 shadow-card border-2 border-brand-200">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <span className="text-xs font-extrabold uppercase tracking-widest text-brand-700">Unified Circular Strategy</span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mt-1">
                One Platform. Three Ways to Stop Good Food from Becoming Waste.
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-6 rounded-3xl bg-brand-50/70 border border-brand-300 space-y-3 flex flex-col justify-between hover:scale-102 transition">
                <div className="space-y-2.5">
                  <div className="w-12 h-12 rounded-2xl bg-brand-600 text-white text-2xl flex items-center justify-center font-black shadow-glow-sm">
                    🍱
                  </div>
                  <span className="text-[10px] font-black uppercase text-brand-700">Main Hero Action</span>
                  <h3 className="text-lg font-black text-slate-900">Identify & Donate Surplus</h3>
                  <p className="text-xs text-slate-600 leading-relaxed font-medium">
                    Fast 4-slide identification wizard. Instantly classify edible cooked meals and match with nearest verified shelters in under 18 minutes.
                  </p>
                </div>
                <button onClick={() => navigate('add-surplus')} className="w-full py-2.5 bg-brand-600 hover:bg-brand-700 text-white text-xs font-extrabold rounded-xl shadow-glow-sm transition">
                  Identify Surplus ➔
                </button>
              </div>

              <div className="p-6 rounded-3xl bg-purple-50/70 border border-purple-200 space-y-3 flex flex-col justify-between hover:scale-102 transition">
                <div className="space-y-2.5">
                  <div className="w-12 h-12 rounded-2xl bg-purple-600 text-white text-2xl flex items-center justify-center font-black shadow-glow-purple">
                    🔮
                  </div>
                  <span className="text-[10px] font-black uppercase text-purple-700">Predict & Prevent</span>
                  <h3 className="text-lg font-black text-slate-900">AI Demand Prediction</h3>
                  <p className="text-xs text-slate-600 leading-relaxed font-medium">
                    Upload past kitchen sales data to estimate tomorrow's exact customer covers and prepare closer to actual demand, eliminating 18% waste before prep begins.
                  </p>
                </div>
                <button onClick={() => navigate('prediction')} className="w-full py-2.5 bg-purple-600 hover:bg-purple-700 text-white text-xs font-extrabold rounded-xl shadow-xs transition">
                  Open Demand Hub ➔
                </button>
              </div>

              <div className="p-6 rounded-3xl bg-emerald-50/70 border border-emerald-200 space-y-3 flex flex-col justify-between hover:scale-102 transition">
                <div className="space-y-2.5">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-700 text-white text-2xl flex items-center justify-center font-black shadow-glow-emerald">
                    ♻️
                  </div>
                  <span className="text-[10px] font-black uppercase text-emerald-800">EcoCycle Recovery</span>
                  <h3 className="text-lg font-black text-slate-900">Biogas & Industrial Composting</h3>
                  <p className="text-xs text-slate-600 leading-relaxed font-medium">
                    Inedible food scraps and kitchen peels are systematically routed to industrial anaerobic digesters to produce clean electricity and nutrient-dense organic fertilizer.
                  </p>
                </div>
                <button onClick={() => navigate('ecocycle-recovery')} className="w-full py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-extrabold rounded-xl shadow-xs transition">
                  Open Recovery Hub ➔
                </button>
              </div>
            </div>
          </section>
        </div>
      );
    }

    // --- ECOCYCLE RECOVERY HUB ---
    function EcoCycleRecovery() {
      const { organicBatches, processEcoBatch, users, navigate } = useApp();
      const recoveryUser = users.recovery;

      const [calcKg, setCalcKg] = useState(100);
      const [filterStatus, setFilterStatus] = useState('ALL');

      const calculatedBiogas = Math.round(calcKg * 0.8);
      const calculatedCompost = Math.round(calcKg * 0.35);
      const calculatedMethaneAvoided = (calcKg * 0.25).toFixed(1);
      const calculatedHomesPowered = (calculatedBiogas / 10).toFixed(1);

      const filteredBatches = organicBatches.filter(b => filterStatus === 'ALL' || b.status === filterStatus);

      return (
        <div className="space-y-8 max-w-5xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 bg-emerald-100 text-emerald-900 text-xs font-black rounded-full uppercase">
                  ♻️ Industrial Bio-Recovery Facility
                </span>
                <span className="text-xs text-slate-400 font-bold">• Zero Landfill Guarantee</span>
              </div>
              <h1 className="text-3xl font-black text-slate-900 mt-1">
                EcoCycle Recovery Hub (Biogas & Compost)
              </h1>
              <p className="text-xs sm:text-sm text-slate-600 font-medium mt-0.5">
                Transforming inedible kitchen trimmings, spoiled food, and plate scraps into renewable electricity and organic soil nutrients.
              </p>
            </div>

            <button
              onClick={() => navigate('add-surplus')}
              className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-black shadow-card transition flex items-center gap-1.5 self-start sm:self-auto hover:scale-105"
            >
              <span>+ Route Organic Kitchen Batch</span>
            </button>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-6 rounded-3xl bg-gradient-to-br from-emerald-600 to-teal-800 text-white shadow-glow-emerald">
              <span className="text-[10px] font-black uppercase text-emerald-200">⚡ Biogas Energy</span>
              <div className="text-3xl font-black mt-1">{recoveryUser.biogasKwhGenerated.toLocaleString()} kWh</div>
              <p className="text-xs text-emerald-100 mt-1">Generated via anaerobic cells</p>
            </div>

            <div className="p-6 rounded-3xl bg-gradient-to-br from-emerald-900 to-slate-950 text-white shadow-card">
              <span className="text-[10px] font-black uppercase text-emerald-300">🌿 Organic Compost</span>
              <div className="text-3xl font-black mt-1">{recoveryUser.compostKgProduced.toLocaleString()} kg</div>
              <p className="text-xs text-slate-300 mt-1">Enriched fertilizer produced</p>
            </div>

            <div className="p-6 rounded-3xl bg-gradient-to-br from-teal-700 to-slate-900 text-white shadow-card">
              <span className="text-[10px] font-black uppercase text-teal-200">🛑 Methane Avoided</span>
              <div className="text-3xl font-black mt-1">{recoveryUser.methaneAvoidedKg.toLocaleString()} kg CH4</div>
              <p className="text-xs text-teal-100 mt-1">Captured before release</p>
            </div>

            <div className="p-6 rounded-3xl glass-card text-slate-900 shadow-card">
              <span className="text-[10px] font-extrabold uppercase text-slate-400">Intake Capacity</span>
              <div className="text-3xl font-black text-brand-700 mt-1">
                {recoveryUser.currentIntakeKg} / {recoveryUser.dailyIntakeCapacityKg} kg
              </div>
              <div className="w-full h-2 bg-slate-200 rounded-full mt-2 overflow-hidden">
                <div className="h-full bg-brand-600 rounded-full" style={{ width: `${(recoveryUser.currentIntakeKg / recoveryUser.dailyIntakeCapacityKg) * 100}%` }}></div>
              </div>
            </div>
          </div>

          <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-slate-900 via-emerald-950 to-slate-950 text-white shadow-card space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-emerald-800/60">
              <div>
                <span className="px-3 py-1 bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-[10px] font-black rounded-full uppercase">
                  Biomass Potential Simulator
                </span>
                <h3 className="text-xl font-black mt-1">Bio-Energy & Soil Yield Calculator</h3>
              </div>
              <span className="text-xs text-emerald-400 font-mono">1 kg Food Waste ≈ 0.8 kWh Biogas + 0.35 kg Compost</span>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-xs font-bold text-slate-300">
                <label>Adjust Raw Organic Waste Intake:</label>
                <span className="font-mono text-emerald-400 text-sm font-black">{calcKg} kg of organic scraps</span>
              </div>
              <input
                type="range"
                min="10"
                max="2000"
                step="10"
                value={calcKg}
                onChange={e => setCalcKg(parseInt(e.target.value, 10))}
                className="w-full accent-emerald-500"
              />
              <div className="flex justify-between text-[10px] text-slate-400 font-bold">
                <span>10 kg (Cafe Daily)</span>
                <span>250 kg (Hotel Buffet)</span>
                <span>1,000 kg (Banquet Hall)</span>
                <span>2,000 kg (Food Cluster)</span>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 text-xs">
              <div className="p-4 rounded-2xl bg-white/10 border border-white/10 backdrop-blur-md">
                <span className="text-[10px] text-emerald-300 font-bold uppercase block">⚡ Biogas Output</span>
                <div className="text-2xl font-black text-white mt-1">{calculatedBiogas} kWh</div>
                <p className="text-[10px] text-slate-300 mt-1">Powers ~{calculatedHomesPowered} homes for 1 day</p>
              </div>

              <div className="p-4 rounded-2xl bg-white/10 border border-white/10 backdrop-blur-md">
                <span className="text-[10px] text-emerald-300 font-bold uppercase block">🌿 Organic Fertilizer</span>
                <div className="text-2xl font-black text-white mt-1">{calculatedCompost} kg</div>
                <p className="text-[10px] text-slate-300 mt-1">Enriches ~{Math.round(calculatedCompost * 3)} sq.ft soil</p>
              </div>

              <div className="p-4 rounded-2xl bg-white/10 border border-white/10 backdrop-blur-md">
                <span className="text-[10px] text-emerald-300 font-bold uppercase block">🛑 Methane Blocked</span>
                <div className="text-2xl font-black text-white mt-1">{calculatedMethaneAvoided} kg</div>
                <p className="text-[10px] text-slate-300 mt-1">28x more potent than CO2</p>
              </div>

              <div className="p-4 rounded-2xl bg-white/10 border border-white/10 backdrop-blur-md">
                <span className="text-[10px] text-emerald-300 font-bold uppercase block">🏆 Impact Points</span>
                <div className="text-2xl font-black text-brand-400 mt-1">+{Math.round(calcKg * 2)} pts</div>
                <p className="text-[10px] text-slate-300 mt-1">Awarded to food provider</p>
              </div>
            </div>
          </div>

          <div className="glass-card rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-card space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100">
              <div>
                <h3 className="text-base font-black text-slate-900">Incoming Organic Waste Batches ({filteredBatches.length})</h3>
                <p className="text-xs text-slate-500">Live feed of non-edible food waste routed from partner commercial kitchens.</p>
              </div>

              <div className="flex gap-1.5 self-start sm:self-auto">
                {['ALL', 'PENDING_PICKUP', 'DISPATCHED', 'CONVERTED'].map(st => (
                  <button
                    key={st}
                    onClick={() => setFilterStatus(st)}
                    className={`px-3 py-1.5 rounded-xl text-[10px] font-black transition ${filterStatus === st ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3.5">
              {filteredBatches.map(batch => (
                <div
                  key={batch.id}
                  className="p-5 rounded-2xl bg-slate-50/80 border border-slate-200/80 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-slate-100/70 transition"
                >
                  <div className="space-y-1.5 flex-1">
                    <div className="flex items-center gap-2">
                      <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-black ${
                        batch.status === 'CONVERTED' ? 'bg-emerald-100 text-emerald-900' : batch.status === 'DISPATCHED' ? 'bg-amber-100 text-amber-900' : 'bg-blue-100 text-blue-900'
                      }`}>
                        {batch.status}
                      </span>
                      <span className="text-xs font-black text-slate-900">{batch.sourceName}</span>
                      <span className="text-[10px] text-slate-400 font-bold">• {batch.reportedTime}</span>
                    </div>

                    <h4 className="text-sm font-black text-slate-800">{batch.wasteCategory}</h4>

                    <div className="flex flex-wrap gap-3 text-xs text-slate-600 font-medium">
                      <span>⚖️ <strong>{batch.weightKg} kg</strong></span>
                      <span>✨ Segregation Purity: <strong>{batch.purityScore}% Clean</strong></span>
                      <span>💧 Moisture: {batch.moisture}</span>
                    </div>

                    <p className="text-[11px] text-emerald-800 font-bold">
                      🌱 Expected Yield: {batch.biogasPotentialKwh} kWh Biogas + {batch.compostPotentialKg} kg Compost
                    </p>
                  </div>

                  <div className="flex items-center gap-2 self-start md:self-auto">
                    {batch.status !== 'CONVERTED' ? (
                      <button
                        onClick={() => processEcoBatch(batch.id)}
                        className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-black shadow-glow-emerald transition hover:scale-105"
                      >
                        ⚡ Process into Biogas
                      </button>
                    ) : (
                      <span className="px-4 py-2 bg-emerald-100 text-emerald-900 rounded-xl text-xs font-black">
                        ✓ Harvested & Converted
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      );
    }

    // --- RESTAURANT REGISTRATION PAGE ---
    function RestaurantRegistration() {
      const { registerRestaurant, navigate } = useApp();
      const [step, setStep] = useState('form');
      const [registeredProfile, setRegisteredProfile] = useState(null);

      const [formData, setFormData] = useState({
        restaurantName: '',
        businessType: 'Restaurant',
        ownerName: '',
        businessEmail: '',
        contactNumber: '',
        alternatePhone: '',
        address: '',
        area: '',
        city: 'Bengaluru',
        state: 'Karnataka',
        pincode: '560038',
        avgMealsPerDay: 450,
        approxCustomersPerDay: 380,
        avgMonthlySurplus: '40-60 meals/week',
        typicalSurplusTime: 'After 3:30 PM & After 10:30 PM',
        foodCategories: ['Cooked meals'],
        wasteMethod: 'Donate manually',
        participateDonate: true,
        participateDeals: true,
        participatePrediction: true,
        participateTracking: true,
        participateRewards: true,
        fssaiNumber: '',
        uploadedDoc: null
      });

      const [errors, setErrors] = useState({});

      const handleCategoryToggle = (cat) => {
        setFormData(p => {
          const exists = p.foodCategories.includes(cat);
          return {
            ...p,
            foodCategories: exists ? p.foodCategories.filter(c => c !== cat) : [...p.foodCategories, cat]
          };
        });
      };

      const handleUseLocation = () => {
        if (navigator.geolocation) {
          navigator.geolocation.getCurrentPosition(
            (pos) => {
              setFormData(p => ({
                ...p,
                address: p.address || '100 Feet Road, Indiranagar',
                area: 'Indiranagar',
                city: 'Bengaluru',
                pincode: '560038'
              }));
              alert('📍 Location auto-detected: Indiranagar, Bengaluru');
            },
            () => {
              setFormData(p => ({ ...p, area: 'Indiranagar', city: 'Bengaluru', pincode: '560038' }));
            }
          );
        } else {
          setFormData(p => ({ ...p, area: 'Indiranagar', city: 'Bengaluru', pincode: '560038' }));
        }
      };

      const validate = () => {
        const errs = {};
        if (!formData.restaurantName.trim()) errs.restaurantName = 'Restaurant / Business Name is required.';
        if (!formData.ownerName.trim()) errs.ownerName = 'Owner / Manager Name is required.';
        if (!formData.businessEmail.includes('@')) errs.businessEmail = 'Please enter a valid business email address.';
        if (!formData.contactNumber || formData.contactNumber.length < 8) errs.contactNumber = 'Please enter a valid contact number.';
        if (!formData.address.trim()) errs.address = 'Street address is required.';
        if (!formData.area.trim()) errs.area = 'Area/Neighborhood is required.';
        setErrors(errs);
        return Object.keys(errs).length === 0;
      };

      const handleSubmit = (e) => {
        e.preventDefault();
        if (!validate()) return;

        const profile = registerRestaurant(formData);
        setRegisteredProfile(profile);
        setStep('success');
      };

      if (step === 'success' && registeredProfile) {
        return (
          <div className="max-w-2xl mx-auto glass-card rounded-3xl p-8 sm:p-12 border-2 border-brand-400 shadow-card text-center space-y-6">
            <div className="w-20 h-20 rounded-3xl bg-brand-100 text-brand-700 text-4xl flex items-center justify-center mx-auto shadow-glow-sm">
              🎉
            </div>

            <div className="space-y-2">
              <span className="px-3.5 py-1 rounded-full bg-brand-100 text-brand-900 text-xs font-black uppercase">
                Registration Successful
              </span>
              <h2 className="text-3xl font-black text-slate-900">Welcome to RescueBite!</h2>
              <p className="text-sm text-slate-600 max-w-md mx-auto">
                Your restaurant profile <strong>{registeredProfile.name}</strong> has been created.
              </p>
            </div>

            <div className="p-5 bg-slate-50 rounded-2xl border border-slate-200 text-left grid grid-cols-2 gap-4 text-xs font-bold text-slate-700">
              <div>
                <span className="text-[10px] text-slate-400 uppercase block">Restaurant ID</span>
                <span className="font-mono text-brand-800 text-sm font-black">{registeredProfile.id}</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-400 uppercase block">Verification Status</span>
                <span className="px-2 py-0.5 rounded-md bg-amber-100 text-amber-900 text-[10px] font-black">
                  ⏳ Verification Status: Pending
                </span>
              </div>
            </div>

            <div className="pt-2 space-y-2.5">
              <div className="grid grid-cols-2 gap-3">
                <button onClick={() => navigate('add-surplus')} className="p-3 rounded-xl bg-brand-600 text-white text-xs font-black hover:bg-brand-700 transition shadow-glow-sm">
                  🍱 Identify Surplus Food ➔
                </button>
                <button onClick={() => navigate('provider', 'provider')} className="p-3 rounded-xl bg-slate-900 text-white text-xs font-black hover:bg-slate-800 transition">
                  Open Dashboard ➔
                </button>
              </div>
            </div>
          </div>
        );
      }

      return (
        <div className="max-w-3xl mx-auto glass-card rounded-3xl p-6 sm:p-10 border border-slate-200/90 shadow-card space-y-8">
          <div className="text-center max-w-xl mx-auto space-y-2 pb-6 border-b border-slate-100">
            <span className="px-3.5 py-1 rounded-full bg-brand-100 text-brand-900 text-xs font-black uppercase">
              Business Onboarding
            </span>
            <h1 className="text-3xl font-black text-slate-900">Join RescueBite</h1>
            <p className="text-xs sm:text-sm text-slate-600 font-medium">
              Turn surplus food into savings, social impact and a stronger business.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="space-y-4">
              <div className="flex items-center gap-2 pb-2 border-b border-slate-100">
                <span className="w-6 h-6 rounded-full bg-slate-900 text-white text-xs font-black flex items-center justify-center">A</span>
                <h3 className="text-sm font-black text-slate-900">Business Information</h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Restaurant / Business Name *</label>
                  <input
                    type="text"
                    value={formData.restaurantName}
                    onChange={e => setFormData({ ...formData, restaurantName: e.target.value })}
                    className={`w-full px-3.5 py-2.5 bg-slate-50 border rounded-xl text-xs font-bold ${errors.restaurantName ? 'border-rose-400 bg-rose-50' : 'border-slate-300'}`}
                    placeholder="e.g. Spice Route Bistro"
                  />
                  {errors.restaurantName && <span className="text-[10px] font-bold text-rose-600">{errors.restaurantName}</span>}
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Business Type</label>
                  <select
                    value={formData.businessType}
                    onChange={e => setFormData({ ...formData, businessType: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-bold"
                  >
                    {['Restaurant', 'Small Hotel', 'Cafe', 'Bakery', 'Cloud Kitchen', 'Caterer', 'Hotel', 'College Canteen', 'Corporate Cafeteria', 'Other'].map(t => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Owner / Manager Name *</label>
                  <input
                    type="text"
                    value={formData.ownerName}
                    onChange={e => setFormData({ ...formData, ownerName: e.target.value })}
                    className={`w-full px-3.5 py-2.5 bg-slate-50 border rounded-xl text-xs font-bold ${errors.ownerName ? 'border-rose-400 bg-rose-50' : 'border-slate-300'}`}
                    placeholder="e.g. Aarav Sharma"
                  />
                  {errors.ownerName && <span className="text-[10px] font-bold text-rose-600">{errors.ownerName}</span>}
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Business Email *</label>
                  <input
                    type="email"
                    value={formData.businessEmail}
                    onChange={e => setFormData({ ...formData, businessEmail: e.target.value })}
                    className={`w-full px-3.5 py-2.5 bg-slate-50 border rounded-xl text-xs font-bold ${errors.businessEmail ? 'border-rose-400 bg-rose-50' : 'border-slate-300'}`}
                    placeholder="e.g. manager@spiceroute.in"
                  />
                  {errors.businessEmail && <span className="text-[10px] font-bold text-rose-600">{errors.businessEmail}</span>}
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Contact Number *</label>
                  <input
                    type="tel"
                    value={formData.contactNumber}
                    onChange={e => setFormData({ ...formData, contactNumber: e.target.value })}
                    className={`w-full px-3.5 py-2.5 bg-slate-50 border rounded-xl text-xs font-bold ${errors.contactNumber ? 'border-rose-400 bg-rose-50' : 'border-slate-300'}`}
                    placeholder="e.g. +91 98450 12345"
                  />
                  {errors.contactNumber && <span className="text-[10px] font-bold text-rose-600">{errors.contactNumber}</span>}
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Alternate Contact Number</label>
                  <input
                    type="tel"
                    value={formData.alternatePhone}
                    onChange={e => setFormData({ ...formData, alternatePhone: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-bold"
                  />
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-slate-900 text-white text-xs font-black flex items-center justify-center">B</span>
                  <h3 className="text-sm font-black text-slate-900">Location</h3>
                </div>
                <button
                  type="button"
                  onClick={handleUseLocation}
                  className="px-3 py-1 bg-brand-50 text-brand-800 border border-brand-200 rounded-lg text-xs font-black hover:bg-brand-100 transition"
                >
                  📍 Use My Location
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-slate-700 mb-1">Street Address *</label>
                  <input
                    type="text"
                    value={formData.address}
                    onChange={e => setFormData({ ...formData, address: e.target.value })}
                    className={`w-full px-3.5 py-2.5 bg-slate-50 border rounded-xl text-xs font-bold ${errors.address ? 'border-rose-400 bg-rose-50' : 'border-slate-300'}`}
                    placeholder="e.g. 14 Indiranagar 100ft Road"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Area / Neighborhood</label>
                  <input
                    type="text"
                    value={formData.area}
                    onChange={e => setFormData({ ...formData, area: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-bold"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">City</label>
                  <input
                    type="text"
                    value={formData.city}
                    onChange={e => setFormData({ ...formData, city: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-bold"
                  />
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
              <span className="text-xs text-slate-500 font-medium">Free registration with instant 60-Day Trial.</span>
              <button
                type="submit"
                className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-brand-600 hover:bg-brand-700 text-white font-black text-sm shadow-glow-sm hover:scale-102 transition"
              >
                Register My Restaurant ➔
              </button>
            </div>
          </form>
        </div>
      );
    }

    // --- RESCUE DEALS MARKETPLACE ---
    function RescueDeals() {
      const { rescueDeals, purchaseRescueDeal, navigate } = useApp();
      const timer = use7pmTimer();
      const [filterCat, setFilterCat] = useState('All');

      const filteredDeals = rescueDeals.filter(d => filterCat === 'All' || d.category === filterCat);

      return (
        <div className="space-y-8 max-w-5xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 bg-amber-100 text-amber-900 text-xs font-black rounded-full uppercase">
                  ⚡ 75% OFF Surplus Deals
                </span>
                <span className="text-xs text-slate-400 font-bold">• Strict 7 PM Daily Cutoff</span>
              </div>
              <h1 className="text-3xl font-black text-slate-900 mt-1">
                Rescue Deals 💰
              </h1>
              <p className="text-xs sm:text-sm text-slate-600 font-medium mt-0.5">
                Good food should not become waste. Sell today's surplus before 7 PM at 25% of the original price (75% OFF).
              </p>
            </div>

            <button
              onClick={() => navigate('add-surplus')}
              className="px-5 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-black shadow-glow-sm transition flex items-center gap-1.5 self-start sm:self-auto hover:scale-105"
            >
              <span>🍱 Identify Surplus Food</span>
            </button>
          </div>

          <div className={`p-6 rounded-3xl border-2 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-card ${
            timer.isClosed
              ? 'bg-slate-900 text-white border-slate-700'
              : timer.urgency === 'ending-soon'
              ? 'bg-rose-50/95 border-rose-300 ring-4 ring-rose-500/10'
              : timer.urgency === 'limited-time'
              ? 'bg-amber-50/95 border-amber-300 ring-4 ring-amber-500/10'
              : 'bg-brand-50/95 border-brand-300'
          }`}>
            <div className="space-y-1">
              <span className="text-[10px] font-black uppercase tracking-wider opacity-80">Strict Daily Window</span>
              <h3 className="text-xl font-black">
                {timer.isClosed ? '🔴 Rescue Deal Closed (7 PM Cutoff Reached)' : timer.urgency === 'ending-soon' ? '🔥 Ending Soon! Less than 30 mins left' : timer.urgency === 'limited-time' ? '⏳ Limited Time Deal Window' : '🟢 7 PM Rescue Window Active'}
              </h3>
              <p className="text-xs opacity-90 font-medium">
                {timer.isClosed
                  ? 'All discounted surplus sales conclude at 7:00 PM. Unsold food is safely routed to EcoCycle Biogas & Composting.'
                  : 'Customer pays only 25% of original price. Restaurants recover revenue while preventing landfill waste.'}
              </p>
            </div>

            <div className="flex items-center gap-3">
              <div className="font-mono text-3xl font-black bg-white text-slate-900 px-5 py-2.5 rounded-2xl border border-slate-200 shadow-sm">
                {timer.isClosed ? '00:00:00' : `${String(timer.hours).padStart(2, '0')}:${String(timer.minutes).padStart(2, '0')}:${String(timer.seconds).padStart(2, '0')}`}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredDeals.map(deal => {
              const isClosed = timer.isClosed || deal.quantity === 0;
              return (
                <div
                  key={deal.id}
                  className={`p-6 rounded-3xl glass-card border-2 transition-all flex flex-col justify-between space-y-4 shadow-card hover:shadow-card-hover ${
                    isClosed ? 'opacity-70 bg-slate-100 border-slate-300' : 'border-amber-300/80 hover:border-amber-400'
                  }`}
                >
                  <div className="space-y-3">
                    <div className="flex justify-between items-start">
                      <div className="flex items-center gap-2">
                        <span className="text-3xl">{deal.image}</span>
                        <div>
                          <span className="text-[10px] font-extrabold uppercase text-slate-400 block">{deal.category}</span>
                          <h3 className="text-base font-black text-slate-900 leading-tight">{deal.foodName}</h3>
                        </div>
                      </div>

                      <div className="text-right">
                        <span className="px-3 py-1 rounded-xl bg-amber-500 text-slate-950 text-xs font-black shadow-glow-amber block">
                          75% OFF
                        </span>
                        <span className="text-[10px] font-bold text-slate-400 block mt-0.5">25% Price</span>
                      </div>
                    </div>

                    <p className="text-xs text-slate-600 font-medium leading-relaxed">
                      {deal.description}
                    </p>

                    <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-200/80 space-y-1.5 text-xs">
                      <div className="flex justify-between font-bold">
                        <span className="text-slate-500">Original Restaurant Price:</span>
                        <span className="line-through text-slate-400 font-mono">₹{deal.originalPrice}</span>
                      </div>
                      <div className="flex justify-between font-black text-slate-900">
                        <span className="text-brand-700">RescueBite Price (Customer Pays):</span>
                        <span className="text-base font-mono text-brand-700">₹{deal.rescuePrice}</span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-3">
                    <span className="text-xs font-extrabold text-slate-700">
                      {deal.quantity > 0 ? `${deal.quantity} portions remaining` : '❌ Sold Out'}
                    </span>

                    <button
                      disabled={isClosed}
                      onClick={() => purchaseRescueDeal(deal.id, 1)}
                      className={`px-6 py-3 rounded-xl text-xs font-black transition shadow-sm ${
                        isClosed
                          ? 'bg-slate-300 text-slate-500 cursor-not-allowed'
                          : 'bg-brand-600 hover:bg-brand-700 text-white shadow-glow-sm hover:scale-105'
                      }`}
                    >
                      {isClosed ? (timer.isClosed ? 'Deal Closed (7 PM)' : 'Sold Out') : `Rescue Meal for ₹${deal.rescuePrice} ➔`}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      );
    }

    // --- SMALL HOTEL DASHBOARD ---
    function SmallHotelDashboard() {
      const { rescueDeals, addRescueDeal, currentUser, navigate } = useApp();
      const [showListForm, setShowListForm] = useState(false);

      const [newDeal, setNewDeal] = useState({
        foodName: '',
        category: 'Cooked Meal',
        originalPrice: 200,
        quantity: 10,
        prepTime: 'Prepared at 1:00 PM',
        pickupLocation: 'Hotel Lobby Front Desk',
        availableUntil: '6:45 PM',
        image: '🍛',
        description: ''
      });

      const hotelDeals = rescueDeals.filter(d => d.restaurantId === currentUser.id || d.restaurantName.includes('Sunrise') || d.restaurantName.includes('Green Spoon'));
      const orig = parseFloat(newDeal.originalPrice) || 200;
      const calculatedRescuePrice = Math.round(orig * 0.25);
      const customerSavings = orig - calculatedRescuePrice;

      const handleListSubmit = (e) => {
        e.preventDefault();
        if (!newDeal.foodName.trim()) {
          alert('Food item name is required.');
          return;
        }
        addRescueDeal(newDeal);
        setShowListForm(false);
      };

      return (
        <div className="space-y-8 max-w-5xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-widest text-amber-700">Small Hotel & Restaurant Desk</span>
              <h1 className="text-2xl sm:text-3xl font-black text-slate-900 mt-1">
                Small Hotel Surplus Operations 🏨
              </h1>
              <p className="text-xs sm:text-sm text-slate-500 font-medium mt-0.5">
                Sell today's excess buffet and kitchen prep before 7 PM at 25% price to recover revenue and prevent food waste.
              </p>
            </div>

            <button
              onClick={() => navigate('add-surplus')}
              className="px-6 py-3 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-black text-xs shadow-glow-sm transition hover:scale-105 self-start sm:self-auto"
            >
              <span>🍱 Identify Surplus Food</span>
            </button>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-5 glass-card rounded-3xl shadow-card">
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">Today's Rescue Sales</span>
              <div className="text-2xl font-black text-brand-700 mt-1">₹2,450</div>
              <p className="text-[10px] text-slate-500 mt-0.5">+₹600 today</p>
            </div>

            <div className="p-5 glass-card rounded-3xl shadow-card">
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">Meals Rescued</span>
              <div className="text-2xl font-black text-slate-900 mt-1">38 meals</div>
              <p className="text-[10px] text-brand-600 font-bold mt-0.5">Sold to community</p>
            </div>

            <div className="p-5 glass-card rounded-3xl shadow-card">
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">Waste Prevented</span>
              <div className="text-2xl font-black text-purple-700 mt-1">12.5 kg</div>
              <p className="text-[10px] text-slate-500 mt-0.5">Organic food saved</p>
            </div>

            <div className="p-5 glass-card rounded-3xl shadow-card">
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">Revenue Recovered</span>
              <div className="text-2xl font-black text-amber-700 mt-1">₹2,450</div>
              <p className="text-[10px] text-amber-800 font-bold mt-0.5">Recovered vs ₹0 waste</p>
            </div>
          </div>
        </div>
      );
    }

    // --- AI PREDICTION HUB ---
    function PredictionHub() {
      const { historyData, navigate, setIsPricingModalOpen } = useApp();
      const [uploadStep, setUploadStep] = useState(0);
      const [uploadedFileInfo, setUploadedFileInfo] = useState(null);
      const [uploadStats, setUploadStats] = useState(null);

      const handleSimulatedUpload = (file) => {
        if (!file) return;
        const info = { name: file.name, size: '45.2 KB' };
        setUploadedFileInfo(info);
        setUploadStep(1);
        setTimeout(() => {
          setUploadStep(3);
          setUploadStats({ totalRecords: 30, avgDailyDemand: 465, avgWaste: 48, highestItem: 'Dum Biryani Meal Trays' });
        }, 1000);
      };

      return (
        <div className="space-y-8 max-w-5xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-extrabold uppercase tracking-widest text-purple-700">Demand Forecasting & Prevention</span>
                <span className="text-xs text-slate-400 font-bold">• Machine Learning Heuristics</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-black text-slate-900 mt-1">
                🔮 AI Demand Prediction Hub
              </h1>
              <p className="text-xs sm:text-sm text-slate-500 font-medium mt-0.5">
                Upload historical kitchen data to calibrate neural forecasts and prevent overproduction.
              </p>
            </div>

            <button
              onClick={() => navigate('add-surplus')}
              className="px-5 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-black shadow-glow-sm transition hover:scale-105"
            >
              🍱 Identify Surplus Food
            </button>
          </div>

          <div className="glass-card rounded-3xl p-6 sm:p-8 border-2 border-purple-200 shadow-card space-y-6">
            <div className="flex justify-between items-start">
              <div>
                <span className="text-[10px] font-black uppercase text-purple-700 tracking-wider">Step 1: Train Demand Model</span>
                <h3 className="text-lg font-black text-slate-900 mt-0.5">Upload Historical Sales Data</h3>
              </div>
            </div>

            <div className="p-8 rounded-2xl border-2 border-dashed border-slate-300 text-center bg-slate-50/70">
              <div className="w-14 h-14 rounded-2xl bg-purple-100 text-purple-700 text-3xl flex items-center justify-center mx-auto mb-3">
                📂
              </div>
              <h4 className="text-sm font-black text-slate-900">Drag & Drop your sales or kitchen data file here</h4>
              <div className="mt-4 flex items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => handleSimulatedUpload({ name: 'August_2026_Kitchen_Sales_Log.csv' })}
                  className="px-4 py-2 bg-purple-600 text-white rounded-xl text-xs font-extrabold hover:bg-purple-700 shadow-xs"
                >
                  ⚡ Load Sample CSV
                </button>
              </div>
            </div>
          </div>
        </div>
      );
    }

    // --- REWARDS + LEADERBOARD PAGE ---
    function ImpactLeagueRewards() {
      const { leaderboard, currentUser, setSelectedRestaurantProfile, setIsScoreInfoOpen, navigate } = useApp();

      return (
        <div className="space-y-8 max-w-5xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-widest text-brand-700">Gamified Sustainability Recognition</span>
              <h1 className="text-2xl sm:text-3xl font-black text-slate-900 mt-1">
                🏆 RescueBite Impact League
              </h1>
              <p className="text-xs sm:text-sm text-slate-500 font-medium mt-0.5">
                Every donation counts. Every rescued meal moves you higher.
              </p>
            </div>

            <button
              onClick={() => navigate('add-surplus')}
              className="px-5 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-black shadow-glow-sm transition hover:scale-105"
            >
              🍱 Identify Surplus Food
            </button>
          </div>

          <div className="glass-card rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-card space-y-4">
            <div className="overflow-x-auto rounded-2xl border border-slate-200">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 text-slate-500 font-black uppercase text-[10px]">
                  <tr>
                    <th className="p-3.5">Rank</th>
                    <th className="p-3.5">Restaurant / Business</th>
                    <th className="p-3.5">Tier</th>
                    <th className="p-3.5">Meals Rescued</th>
                    <th className="p-3.5">Waste Prevented</th>
                    <th className="p-3.5">Impact Score</th>
                    <th className="p-3.5">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
                  {leaderboard.map(r => (
                    <tr
                      key={r.id}
                      onClick={() => setSelectedRestaurantProfile(r)}
                      className={`cursor-pointer hover:bg-brand-50/50 transition ${r.id === currentUser.id ? 'bg-brand-50/70 font-bold' : ''}`}
                    >
                      <td className="p-3.5 font-mono text-sm font-black">
                        {r.rank === 1 ? '🥇 #1' : r.rank === 2 ? '🥈 #2' : r.rank === 3 ? '🥉 #3' : `#${r.rank}`}
                      </td>
                      <td className="p-3.5">
                        <div className="flex items-center gap-2">
                          <span className="text-lg">{r.avatar}</span>
                          <div>
                            <span className="font-black text-slate-900 block leading-tight">{r.name}</span>
                            <span className="text-[10px] text-slate-400">{r.type} • {r.location}</span>
                          </div>
                        </div>
                      </td>
                      <td className="p-3.5">
                        <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-black ${r.tier === 'Gold' ? 'bg-amber-100 text-amber-900 border border-amber-300' : r.tier === 'Silver' ? 'bg-slate-200 text-slate-800' : 'bg-amber-50 text-amber-900'}`}>
                          {r.tier}
                        </span>
                      </td>
                      <td className="p-3.5 font-bold">{r.mealsRescued} meals</td>
                      <td className="p-3.5 font-bold text-brand-700">{r.wastePreventedKg} kg</td>
                      <td className="p-3.5 font-mono text-sm font-black text-slate-900">{r.impactScore}</td>
                      <td className="p-3.5">
                        <span className="text-brand-700 font-bold hover:underline">View Profile ➔</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      );
    }

    // --- RESTAURANT DASHBOARD ---
    function ProviderDashboard() {
      const { currentUser, surplusItems, navigate, setSelectedSurplusId, setActiveTrackingId } = useApp();

      return (
        <div className="space-y-8 max-w-5xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-extrabold uppercase tracking-widest text-brand-700">Food Provider Portal</span>
                <span className="text-xs text-slate-400 font-bold">• FSSAI Verified</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-black text-slate-900 mt-0.5">
                Good Morning, {currentUser.name} 👋
              </h1>
            </div>
            <button
              onClick={() => navigate('add-surplus')}
              className="px-5 py-2.5 bg-brand-600 hover:bg-brand-700 text-white font-black text-xs rounded-xl shadow-glow-sm transition hover:scale-105"
            >
              🍱 Identify Surplus Food ➔
            </button>
          </div>

          <div className="glass-card rounded-3xl p-6 sm:p-7 border border-slate-200/90 shadow-card space-y-4">
            <div className="flex justify-between items-center pb-3 border-b border-slate-100">
              <h3 className="text-base font-black text-slate-900">Active Kitchen Surplus Items</h3>
              <button onClick={() => navigate('add-surplus')} className="px-3.5 py-1.5 bg-brand-50 text-brand-800 border border-brand-200 text-xs font-bold rounded-xl hover:bg-brand-100">
                + Identify Surplus
              </button>
            </div>

            <div className="space-y-3">
              {surplusItems.map(item => (
                <div key={item.id} className="p-4.5 rounded-2xl bg-slate-50/80 border border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-slate-100/60 transition">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-black ${item.status === 'YELLOW' ? 'bg-amber-100 text-amber-800' : item.status === 'RED' ? 'bg-emerald-100 text-emerald-800' : 'bg-brand-100 text-brand-800'}`}>
                        {item.classificationTitle}
                      </span>
                      <span className="text-xs text-slate-400">{item.foodCategory}</span>
                    </div>
                    <h4 className="text-sm font-black text-slate-900 mt-1">{item.foodName}</h4>
                    <p className="text-xs text-slate-500">{item.quantityServings ? `${item.quantityServings} servings` : `${item.quantityKg} kg`} • {item.packaging}</p>
                  </div>

                  <button
                    onClick={() => {
                      setSelectedSurplusId(item.id);
                      setActiveTrackingId(item.id);
                      if (item.status === 'RED') navigate('ecocycle-recovery');
                      else if (item.trackingStage >= 4) navigate('tracking');
                      else navigate('matching');
                    }}
                    className="px-5 py-2.5 rounded-xl bg-slate-900 text-white text-xs font-black hover:bg-slate-800 transition shadow-2xs"
                  >
                    {item.status === 'RED' ? 'EcoCycle Batch ➔' : item.trackingStage >= 4 ? 'Track Pickup ➔' : 'Find Match ➔'}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      );
    }

    // --- SMART MATCHING COMPONENT ---
    function Matching() {
      const { recipients, activeSurplusItem, confirmMatch, navigate } = useApp();

      return (
        <div className="space-y-6 max-w-4xl mx-auto">
          <div className="flex justify-between items-center pb-3 border-b border-slate-200">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-widest text-brand-700">AI Matching Engine</span>
              <h2 className="text-2xl font-black text-slate-900 mt-0.5">Top Matched Recipients</h2>
              <p className="text-xs text-slate-500">Listing: <strong>{activeSurplusItem?.foodName}</strong> ({activeSurplusItem?.quantityServings || 50} servings)</p>
            </div>
            <button onClick={() => navigate('add-surplus')} className="text-xs font-bold text-slate-600 hover:underline">
              ← Edit Surplus Details
            </button>
          </div>

          <div className="space-y-4">
            {recipients.map(r => (
              <div key={r.id} className="p-6 rounded-3xl glass-card border-2 border-brand-200 shadow-card flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div className="space-y-2 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="px-3 py-1 rounded-full bg-brand-100 text-brand-900 text-xs font-black">
                      Match Score: {r.matchScore}%
                    </span>
                    <span className="text-xs text-slate-400 font-bold">• {r.distanceKm} km away</span>
                  </div>

                  <h3 className="text-lg font-black text-slate-900">{r.name}</h3>
                  <p className="text-xs text-slate-600 font-medium">{r.category} • {r.address}</p>

                  <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-xs space-y-1">
                    <div className="text-slate-700 font-bold">Intake Capacity: {r.currentCapacity} / {r.totalCapacity} meals</div>
                    <div className="text-slate-500 text-[11px]">{r.foodRequirements}</div>
                  </div>
                </div>

                <div className="space-y-2 text-right self-stretch sm:self-auto flex flex-col justify-between">
                  <div className="text-xs font-bold text-brand-700">🚚 {r.estimatedPickupMinutes} mins ETA</div>
                  <button
                    onClick={() => confirmMatch(activeSurplusItem?.id, { recipientName: r.name })}
                    className="px-6 py-3 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-black shadow-glow-sm transition hover:scale-105"
                  >
                    Confirm Match & Dispatch ➔
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    }

    // --- TRACKING & LOGISTICS (7-STAGE DISPATCH) ---
    function Tracking() {
      const { activeTrackingItem, advanceStage, navigate } = useApp();
      const stage = activeTrackingItem?.trackingStage || 4;

      const stages = [
        { num: 1, title: 'Reported', desc: 'Surplus logged' },
        { num: 2, title: 'Classified', desc: 'Safety verified' },
        { num: 3, title: 'Matched', desc: 'NGO verified' },
        { num: 4, title: 'Dispatch', desc: 'EV van on route' },
        { num: 5, title: 'Pickup', desc: 'Temperature verified' },
        { num: 6, title: 'Transit', desc: 'Geo-tracked' },
        { num: 7, title: 'Delivered', desc: 'Verified & Completed' },
      ];

      return (
        <div className="space-y-8 max-w-4xl mx-auto">
          <div className="flex justify-between items-center pb-3 border-b border-slate-200">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-widest text-brand-700">Live Logistics Stream</span>
              <h2 className="text-2xl font-black text-slate-900 mt-0.5">Surplus Delivery Tracking</h2>
              <p className="text-xs text-slate-500">Tracking Item: <strong>{activeTrackingItem?.foodName}</strong></p>
            </div>
            <button onClick={() => navigate('add-surplus')} className="text-xs font-bold text-brand-700 hover:underline">
              + Identify Another Surplus
            </button>
          </div>

          <div className="glass-card rounded-3xl p-6 sm:p-8 shadow-card space-y-6">
            <div className="grid grid-cols-2 sm:grid-cols-7 gap-2">
              {stages.map(s => {
                const isPassed = s.num <= stage;
                return (
                  <div key={s.num} className={`p-3 rounded-2xl border text-center space-y-1 ${isPassed ? 'bg-brand-50 border-brand-400 text-brand-950 font-bold' : 'bg-slate-50 border-slate-200 text-slate-400'}`}>
                    <span className={`w-6 h-6 rounded-full mx-auto text-xs font-black flex items-center justify-center ${isPassed ? 'bg-brand-600 text-white' : 'bg-slate-200 text-slate-500'}`}>
                      {s.num}
                    </span>
                    <h4 className="text-xs font-black">{s.title}</h4>
                    <p className="text-[10px] opacity-80">{s.desc}</p>
                  </div>
                );
              })}
            </div>

            <div className="p-5 bg-slate-900 text-white rounded-2xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div className="space-y-1">
                <span className="text-[10px] font-black uppercase text-brand-400">Current Live State</span>
                <h3 className="text-base font-black">
                  {stage === 4 ? '🚚 EV Logistics Van Dispatched (ETA 12 mins)' : stage === 5 ? '📦 Food Inspected & Picked Up' : stage === 6 ? '🛣️ In Temperature-Controlled Transit' : stage === 7 ? '✅ Handover Complete & Verified' : 'Surplus Staged for Pickup'}
                </h3>
                <p className="text-xs text-slate-300">Recipient: <strong>{activeTrackingItem?.assignedRecipient || 'Hope Food Foundation'}</strong></p>
              </div>

              {stage < 7 ? (
                <button
                  onClick={() => advanceStage(activeTrackingItem?.id, stage + 1)}
                  className="px-5 py-2.5 bg-brand-500 hover:bg-brand-600 text-slate-950 text-xs font-black rounded-xl shadow-glow-sm transition hover:scale-105"
                >
                  Advance Stage ➔
                </button>
              ) : (
                <span className="px-4 py-2 bg-brand-500/20 text-brand-300 border border-brand-400/30 rounded-xl text-xs font-black">
                  ✓ Delivery Verified & Points Awarded
                </span>
              )}
            </div>
          </div>
        </div>
      );
    }

    // --- NGO RECIPIENT DASHBOARD ---
    function NgoDashboard() {
      const { currentUser, updateCapacity, surplusItems, navigate } = useApp();
      const [cap, setCap] = useState(currentUser.currentCapacity || 70);

      const handleCapSave = () => {
        updateCapacity(cap);
        alert(`Intake capacity updated to ${cap} meals.`);
      };

      return (
        <div className="space-y-8 max-w-4xl mx-auto">
          <div className="flex justify-between items-center pb-3 border-b border-slate-200">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-widest text-brand-700">NGO Partner Desk</span>
              <h2 className="text-2xl font-black text-slate-900 mt-0.5">{currentUser.name} 🤝</h2>
              <p className="text-xs text-slate-500">Receive edible surplus from verified commercial kitchens.</p>
            </div>
          </div>

          <div className="glass-card rounded-3xl p-6 sm:p-8 shadow-card space-y-4">
            <h3 className="text-sm font-black text-slate-900">Update Today's Intake Capacity</h3>
            <div className="flex items-center gap-3">
              <input
                type="number"
                min="0"
                max="500"
                value={cap}
                onChange={e => setCap(parseInt(e.target.value, 10) || 0)}
                className="w-32 px-3.5 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs font-black text-slate-900"
              />
              <button onClick={handleCapSave} className="px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold shadow-xs">
                Update Capacity
              </button>
            </div>
          </div>

          <div className="glass-card rounded-3xl p-6 sm:p-8 shadow-card space-y-4">
            <h3 className="text-sm font-black text-slate-900">Incoming Handover Matches</h3>
            <div className="space-y-3">
              {surplusItems.filter(s => s.status !== 'RED').map(s => (
                <div key={s.id} className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex justify-between items-center text-xs">
                  <div>
                    <h4 className="font-black text-slate-900">{s.foodName}</h4>
                    <p className="text-slate-500">{s.providerName} • {s.quantityServings} meals • {s.packaging}</p>
                  </div>
                  <button onClick={() => navigate('tracking')} className="px-4 py-2 bg-brand-600 text-white rounded-xl font-bold shadow-glow-sm">
                    View Live Van ➔
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      );
    }

    // --- MONTHLY IMPACT DASHBOARD ---
    function ImpactDashboard() {
      const { currentUser } = useApp();

      return (
        <div className="space-y-8 max-w-5xl mx-auto">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-widest text-brand-700">Verified ESG Metrics</span>
            <h2 className="text-3xl font-black text-slate-900 mt-1">Monthly Sustainability Impact 📊</h2>
            <p className="text-xs text-slate-500 mt-0.5">Automated accounting for environmental, social, and energy recovery.</p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-6 rounded-3xl bg-brand-600 text-white shadow-glow-sm">
              <span className="text-xs font-bold text-brand-200 uppercase">Total Meals Rescued</span>
              <div className="text-3xl font-black mt-1">{currentUser.mealsRescued} meals</div>
              <p className="text-[10px] text-brand-100 mt-1">+45 this week</p>
            </div>
            <div className="p-6 rounded-3xl bg-emerald-800 text-white shadow-card">
              <span className="text-xs font-bold text-emerald-300 uppercase">Biogas Produced</span>
              <div className="text-3xl font-black mt-1">14,200 kWh</div>
              <p className="text-[10px] text-emerald-200 mt-1">Via Anaerobic Cells</p>
            </div>
            <div className="p-6 rounded-3xl bg-amber-600 text-white shadow-glow-amber">
              <span className="text-xs font-bold text-amber-200 uppercase">Revenue Recovered</span>
              <div className="text-3xl font-black mt-1">₹{currentUser.revenueRecovered}</div>
              <p className="text-[10px] text-amber-100 mt-1">Via 7 PM Rescue Deals</p>
            </div>
            <div className="p-6 rounded-3xl glass-card text-slate-900 shadow-card">
              <span className="text-xs font-bold text-slate-400 uppercase">CO2 Avoided</span>
              <div className="text-3xl font-black text-brand-700 mt-1">{(currentUser.wastePreventedKg * 2.5).toFixed(1)} kg</div>
              <p className="text-[10px] text-slate-500 mt-1">EPA carbon standard</p>
            </div>
          </div>
        </div>
      );
    }

    // --- CSR & AUDIT REPORTS ---
    function AuditReports() {
      const { currentUser } = useApp();

      return (
        <div className="max-w-3xl mx-auto glass-card rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-card space-y-6">
          <div className="text-center max-w-md mx-auto space-y-1 pb-4 border-b border-slate-100">
            <span className="text-xs font-extrabold uppercase tracking-widest text-brand-700">Compliance & Tax Relief</span>
            <h2 className="text-2xl font-black text-slate-900">CSR & Section 80G Audit Trail</h2>
            <p className="text-xs text-slate-500">Download verified certification of surplus food donations for corporate accounting.</p>
          </div>

          <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-3 text-xs">
            <div className="flex justify-between font-bold">
              <span className="text-slate-500">Business Entity:</span>
              <span className="text-slate-900">{currentUser.name}</span>
            </div>
            <div className="flex justify-between font-bold">
              <span className="text-slate-500">FSSAI Registration:</span>
              <span className="font-mono text-slate-900">{currentUser.fssaiNumber}</span>
            </div>
            <div className="flex justify-between font-bold">
              <span className="text-slate-500">Total Donated Value:</span>
              <span className="text-brand-700 font-mono">₹{(currentUser.mealsDonated * 45).toLocaleString()}</span>
            </div>
            <div className="flex justify-between font-bold">
              <span className="text-slate-500">Eligible Tax Deduction:</span>
              <span className="text-brand-800 font-mono font-black">50% under Section 80G</span>
            </div>
          </div>

          <button
            onClick={() => alert('📑 Generating Section 80G Donation Certificate (PDF)...')}
            className="w-full py-4 bg-slate-900 hover:bg-slate-800 text-white font-black text-xs rounded-2xl shadow-card transition"
          >
            Download Verified Section 80G Certificate (PDF) ➔
          </button>
        </div>
      );
    }

    // --- FREEMIUM PRICING MODAL (₹299/mo) ---
    function PricingModal() {
      const { isPricingModalOpen, setIsPricingModalOpen, upgradeToProPlan, currentUser } = useApp();
      if (!isPricingModalOpen) return null;

      return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md animate-in fade-in">
          <div className="bg-white rounded-3xl shadow-2xl max-w-3xl w-full p-6 sm:p-10 max-h-[92vh] overflow-y-auto space-y-6">
            <div className="flex justify-between items-start pb-4 border-b border-slate-100">
              <div>
                <span className="px-3 py-1 bg-amber-100 text-amber-900 text-xs font-black rounded-full uppercase">
                  Freemium Business Model
                </span>
                <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mt-1.5">RescueBite Freemium & Pro Plans</h2>
                <p className="text-xs sm:text-sm text-slate-500 mt-0.5">First 2 Months (60 Days) are 100% Free for every food business. Upgrade for ₹299/mo anytime.</p>
              </div>
              <button onClick={() => setIsPricingModalOpen(false)} className="text-slate-400 hover:text-slate-600 text-xl font-bold">✕</button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Free Plan Card */}
              <div className="p-6 rounded-3xl border-2 border-slate-200 bg-slate-50/80 space-y-4 flex flex-col justify-between">
                <div>
                  <span className="px-3 py-1 bg-slate-200 text-slate-700 text-[10px] font-black rounded-full uppercase">Starter Free Trial</span>
                  <h3 className="text-xl font-black text-slate-900 mt-2">60-Day Free Trial</h3>
                  <div className="text-3xl font-black text-slate-900 mt-1">₹0 <span className="text-xs font-normal text-slate-500">/ first 2 months</span></div>
                  <p className="text-xs text-slate-500 mt-1">Zero commitment. Experience the circular ecosystem.</p>

                  <ul className="space-y-2.5 mt-5 text-xs text-slate-600 font-medium">
                    <li className="flex items-center gap-2 text-brand-800 font-bold">✓ Unlimited Food Surplus Donations</li>
                    <li className="flex items-center gap-2">✓ Smart NGO Shelter Matching</li>
                    <li className="flex items-center gap-2">✓ EcoCycle Biogas Routing</li>
                    <li className="flex items-center gap-2">✓ Live EV Logistics Dispatch</li>
                  </ul>
                </div>

                <div className="pt-4 border-t border-slate-200">
                  <div className="text-[11px] font-bold text-slate-500 mb-2">
                    Active Status: <strong>Day 42 of 60 days remaining</strong>
                  </div>
                  <button onClick={() => setIsPricingModalOpen(false)} className="w-full py-3 rounded-xl bg-slate-200 text-slate-800 text-xs font-bold hover:bg-slate-300 transition">
                    Keep Active Trial
                  </button>
                </div>
              </div>

              {/* Pro Plan Card (₹299/mo) */}
              <div className="p-6 sm:p-8 rounded-3xl border-2 border-amber-400 bg-gradient-to-b from-amber-50/60 via-white to-amber-50/30 space-y-4 flex flex-col justify-between shadow-card ring-4 ring-amber-500/10">
                <div>
                  <div className="flex justify-between items-center">
                    <span className="px-3 py-1 bg-amber-500 text-slate-950 text-[10px] font-black rounded-full uppercase shadow-glow-amber">
                      ⭐ Recommended Pro
                    </span>
                    <span className="text-xs font-bold text-amber-800">Cancel Anytime</span>
                  </div>

                  <h3 className="text-xl font-black text-slate-900 mt-2">RescueBite Pro</h3>
                  <div className="text-4xl font-black text-slate-900 mt-1">
                    ₹299 <span className="text-xs font-normal text-slate-500">/ month per kitchen</span>
                  </div>
                  <p className="text-xs text-slate-600 mt-1">Full AI intelligence, zero overproduction, and tax write-off certificates.</p>

                  <ul className="space-y-2.5 mt-5 text-xs text-slate-800 font-bold">
                    <li className="flex items-center gap-2 text-purple-700">✓ 🔮 Full AI Demand Prediction Engine & File Uploads</li>
                    <li className="flex items-center gap-2 text-amber-900">✓ 🛑 Overproduction Cost Savings Analytics</li>
                    <li className="flex items-center gap-2 text-brand-800">✓ 📑 Automated Section 80G Tax & CSR Audit Trails</li>
                    <li className="flex items-center gap-2 text-blue-800">✓ ⚡ Priority EV Logistics Fast-Track Dispatch</li>
                    <li className="flex items-center gap-2 text-amber-700">✓ 🏆 Verified Gold/Silver Partner Badge on Impact League</li>
                  </ul>
                </div>

                <div className="pt-4 border-t border-amber-200">
                  <button
                    onClick={upgradeToProPlan}
                    className="w-full py-4 rounded-2xl bg-gradient-to-r from-amber-500 via-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-slate-950 text-xs font-black shadow-glow-amber transition hover:scale-102"
                  >
                    {currentUser.isPro ? '✓ Pro Plan Active' : 'Upgrade to Pro for ₹299 / Month ➔'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      );
    }

    // --- MODALS & EXTENSIONS ---
    function RestaurantProfileModal() {
      const { selectedRestaurantProfile, setSelectedRestaurantProfile } = useApp();
      if (!selectedRestaurantProfile) return null;

      const p = selectedRestaurantProfile;

      return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md">
          <div className="bg-white rounded-3xl shadow-2xl max-w-lg w-full p-6 sm:p-8 space-y-5 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-start pb-3 border-b border-slate-100">
              <div className="flex items-center gap-3">
                <span className="text-3xl">{p.avatar}</span>
                <div>
                  <span className="px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 text-[10px] font-black uppercase">{p.tier} Partner</span>
                  <h3 className="text-lg font-black text-slate-900 leading-tight mt-0.5">{p.name}</h3>
                  <p className="text-xs text-slate-500">{p.type} • {p.location}</p>
                </div>
              </div>
              <button onClick={() => setSelectedRestaurantProfile(null)} className="text-slate-400 hover:text-slate-600 text-lg">✕</button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
              <div className="p-3 bg-slate-50 rounded-xl">
                <span className="text-[10px] text-slate-400 uppercase font-bold block">Impact Score</span>
                <span className="text-lg font-black text-brand-700 font-mono">{p.impactScore}</span>
              </div>
              <div className="p-3 bg-slate-50 rounded-xl">
                <span className="text-[10px] text-slate-400 uppercase font-bold block">Meals Rescued</span>
                <span className="text-lg font-black text-slate-900">{p.mealsRescued}</span>
              </div>
              <div className="p-3 bg-slate-50 rounded-xl">
                <span className="text-[10px] text-slate-400 uppercase font-bold block">Waste Saved</span>
                <span className="text-lg font-black text-purple-700">{p.wastePreventedKg} kg</span>
              </div>
              <div className="p-3 bg-slate-50 rounded-xl">
                <span className="text-[10px] text-slate-400 uppercase font-bold block">Leaderboard</span>
                <span className="text-lg font-black text-amber-700">Rank #{p.rank}</span>
              </div>
            </div>

            <button
              onClick={() => setSelectedRestaurantProfile(null)}
              className="w-full py-3 bg-slate-900 text-white rounded-xl text-xs font-bold hover:bg-slate-800"
            >
              Close Profile
            </button>
          </div>
        </div>
      );
    }

    function ScoreInfoModal() {
      const { isScoreInfoOpen, setIsScoreInfoOpen } = useApp();
      if (!isScoreInfoOpen) return null;

      return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md">
          <div className="bg-white rounded-3xl shadow-2xl max-w-lg w-full p-6 sm:p-8 space-y-4">
            <div className="flex justify-between items-center pb-3 border-b border-slate-100">
              <h3 className="text-lg font-black text-slate-900">How is my Impact Score calculated?</h3>
              <button onClick={() => setIsScoreInfoOpen(false)} className="text-slate-400 hover:text-slate-600">✕</button>
            </div>

            <div className="space-y-2.5 text-xs font-bold text-slate-700">
              <div className="p-3 rounded-xl bg-brand-50 flex justify-between">
                <span>🍲 Food Donated to NGOs:</span>
                <span className="text-brand-800">+10 points per 10 meals</span>
              </div>
              <div className="p-3 rounded-xl bg-emerald-50 flex justify-between">
                <span>♻️ Organic Scraps Routed to Biogas/Compost:</span>
                <span className="text-emerald-900">+2 points per kg</span>
              </div>
              <div className="p-3 rounded-xl bg-amber-50 flex justify-between">
                <span>💰 Discounted Surplus Sold (Rescue Deals):</span>
                <span className="text-amber-900">+5 points per 10 meals</span>
              </div>
            </div>

            <button
              onClick={() => setIsScoreInfoOpen(false)}
              className="w-full py-3 bg-slate-900 text-white rounded-xl text-xs font-bold hover:bg-slate-800 mt-2"
            >
              Understood
            </button>
          </div>
        </div>
      );
    }

    function DemoUserSwitcher() {
      const { isDemoSwitcherOpen, setIsDemoSwitcherOpen, currentRole, switchRole, resetDemo } = useApp();
      if (!isDemoSwitcherOpen) return null;

      const roles = [
        { id: 'provider', emoji: '🍽️', title: 'Restaurant / Food Provider', desc: 'Green Spoon Restaurant (Chef Aarav)' },
        { id: 'smallHotel', emoji: '🏨', title: 'Small Hotel / Business', desc: 'Sunrise Residency & Cafe (Sell 75% OFF)' },
        { id: 'ngo', emoji: '🤝', title: 'NGO / Food Recipient', desc: 'Hope Food Foundation (Priya Mukherjee)' },
        { id: 'delivery', emoji: '🚚', title: 'Delivery & Logistics Partner', desc: 'Ramesh K. (EV Temperature-Controlled Van)' },
        { id: 'recovery', emoji: '♻️', title: 'EcoCycle Recovery Partner', desc: 'EcoCycle Industrial Biogas & Composting Plant' },
      ];

      return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md">
          <div className="bg-white rounded-3xl shadow-2xl max-w-lg w-full p-6 space-y-4">
            <div className="flex justify-between items-center pb-3 border-b border-slate-100">
              <div>
                <h3 className="text-lg font-black text-slate-900">Switch Ecosystem User</h3>
                <p className="text-xs text-slate-500">Explore RescueBite from any operational stakeholder perspective.</p>
              </div>
              <button onClick={() => setIsDemoSwitcherOpen(false)} className="text-slate-400 hover:text-slate-600 text-lg">✕</button>
            </div>

            <div className="space-y-2.5">
              {roles.map(r => (
                <div
                  key={r.id}
                  onClick={() => switchRole(r.id)}
                  className={`p-4 rounded-2xl border-2 cursor-pointer flex items-center gap-3.5 transition ${currentRole === r.id ? 'border-brand-500 bg-brand-50 shadow-2xs' : 'border-slate-200 hover:bg-slate-50'}`}
                >
                  <div className="text-2xl">{r.emoji}</div>
                  <div className="flex-1">
                    <h4 className="text-xs font-black text-slate-900">{r.title}</h4>
                    <p className="text-[11px] text-slate-500 font-medium">{r.desc}</p>
                  </div>
                  {currentRole === r.id && <span className="text-xs font-black text-brand-600">Active</span>}
                </div>
              ))}
            </div>

            <div className="flex justify-between items-center pt-3 border-t border-slate-100">
              <button onClick={() => { resetDemo(); setIsDemoSwitcherOpen(false); }} className="text-xs font-bold text-rose-600">🔄 Reset Demo Data</button>
              <button onClick={() => setIsDemoSwitcherOpen(false)} className="px-5 py-2.5 bg-slate-900 text-white text-xs font-bold rounded-xl">Close</button>
            </div>
          </div>
        </div>
      );
    }

    function NotificationPanel() {
      const { isNotificationOpen, setIsNotificationOpen, notifications } = useApp();
      if (!isNotificationOpen) return null;

      return (
        <div className="fixed inset-0 z-50 flex justify-end bg-slate-900/40">
          <div className="w-full max-w-sm bg-white h-full shadow-2xl p-6 flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-center pb-3 border-b border-slate-100">
                <h3 className="text-sm font-black text-slate-900">Activity Notifications</h3>
                <button onClick={() => setIsNotificationOpen(false)} className="text-slate-400 hover:text-slate-600">✕</button>
              </div>
              <div className="space-y-2.5 my-4">
                {notifications.map(n => (
                  <div key={n.id} className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 text-xs space-y-0.5">
                    <h4 className="font-black text-slate-900">{n.title}</h4>
                    <p className="text-slate-600 text-[11px] font-medium">{n.message}</p>
                    <span className="text-[9px] text-slate-400 font-bold">{n.time}</span>
                  </div>
                ))}
              </div>
            </div>
            <button onClick={() => setIsNotificationOpen(false)} className="w-full py-3 rounded-xl bg-slate-900 text-white text-xs font-bold">Close Feed</button>
          </div>
        </div>
      );
    }

    // --- MAIN APP ROUTER ---
    function MainApp() {
      const { currentPage } = useApp();

      const renderView = () => {
        switch (currentPage) {
          case 'add-surplus': return <AddSurplus />;
          case 'landing': return <LandingPage />;
          case 'provider': return <ProviderDashboard />;
          case 'restaurant-register': return <RestaurantRegistration />;
          case 'rescue-deals': return <RescueDeals />;
          case 'small-hotels': return <SmallHotelDashboard />;
          case 'ecocycle-recovery': return <EcoCycleRecovery />;
          case 'prediction': return <PredictionHub />;
          case 'rewards': return <ImpactLeagueRewards />;
          case 'matching': return <Matching />;
          case 'tracking': return <Tracking />;
          case 'ngo': return <NgoDashboard />;
          case 'impact': return <ImpactDashboard />;
          case 'reports': return <AuditReports />;
          default: return <AddSurplus />;
        }
      };

      return (
        <div className="min-h-screen flex flex-col justify-between">
          <Navbar />

          <div className="flex-1 flex w-full max-w-7xl mx-auto">
            <Sidebar />
            <main className="flex-1 p-3 sm:p-6 lg:p-8 max-w-5xl">
              {renderView()}
            </main>
          </div>

          <DemoUserSwitcher />
          <NotificationPanel />
          <PricingModal />
          <RestaurantProfileModal />
          <ScoreInfoModal />

          <footer className="bg-white border-t border-slate-200 py-4 text-slate-400 text-xs text-center">
            RescueBite • From Overproduction to Opportunity • Circular Food Ecosystem
          </footer>
        </div>
      );
    }

    const rootEl = document.getElementById('root');
    ReactDOM.createRoot(rootEl).render(
      <AppProvider>
        <MainApp />
      </AppProvider>
    );
'''

full_html = html_template.replace('__APP_CODE__', app_code)

with open('index.html', 'w', encoding='utf-8') as f:
    f.write(full_html)

print("SUCCESS: index.html updated with exact 4-slide Surplus wizard matching user photos and Surplus as main character.")
