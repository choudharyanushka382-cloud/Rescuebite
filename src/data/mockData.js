/**
 * Initial Realistic Mock Data for RescueBite Platform
 */

export const INITIAL_DEMO_USERS = {
  provider: {
    id: 'usr_provider_1',
    role: 'provider',
    roleLabel: 'Food Provider',
    name: 'Green Spoon Restaurant',
    tagline: 'Farm-to-Table & Authentic Regional Cuisine',
    contactPerson: 'Chef Aarav Sharma',
    address: '14 Indiranagar 100ft Road, Bengaluru, KA',
    phone: '+91 98450 12345',
    fssaiNumber: '21523098000142',
    avatar: '🍽️',
    rating: 4.9,
    verified: true,
    impactScore: 780,
    tier: 'Gold',
    mealsSavedTotal: 2450,
    kgWastePrevented: 640
  },
  ngo: {
    id: 'usr_ngo_1',
    role: 'ngo',
    roleLabel: 'Food Recipient (NGO)',
    name: 'Hope Food Foundation',
    tagline: 'Zero Hunger Community Food Rescue Network',
    contactPerson: 'Priya Mukherjee (Director)',
    address: '88 Koramangala 4th Block, Bengaluru, KA',
    phone: '+91 98201 54321',
    fssaiNumber: '11221003000876',
    avatar: '🤝',
    rating: 4.95,
    verified: true,
    impactScore: 1140,
    tier: 'Green Food Champion',
    totalCapacity: 200,
    currentCapacity: 120, // 120 available right now
    dietPreference: 'All', // accepts Veg & Non-Veg
    pickupAvailable: true,
    estimatedPickupMinutes: 18,
    distanceKm: 2.1
  },
  recovery: {
    id: 'usr_recovery_1',
    role: 'recovery',
    roleLabel: 'Recovery Partner',
    name: 'EcoCycle Recovery',
    tagline: 'Industrial Composting & Clean Biogas Solutions',
    contactPerson: 'Vikram Joshi (Operations Lead)',
    address: 'Plot 42 Peenya Industrial Area, Bengaluru, KA',
    phone: '+91 97110 88990',
    fssaiNumber: 'BIO-RECOV-2025-99',
    avatar: '♻️',
    rating: 4.85,
    verified: true,
    impactScore: 920,
    tier: 'Gold',
    processingTypes: ['Composting', 'Biogas', 'Animal Feed'],
    activeCollectionsToday: 4,
    totalKgProcessed: 18500,
    earningsMonth: 28400
  },
  event: {
    id: 'usr_event_1',
    role: 'event',
    roleLabel: 'Event & Wedding Caterer',
    name: 'Grand Celebration Events',
    tagline: 'Luxury Banquets & Corporate Conferences',
    contactPerson: 'Sunita Reddy (Catering Director)',
    address: 'Palace Grounds Banquet Hall 3, Bengaluru, KA',
    phone: '+91 99800 77665',
    fssaiNumber: '21524001000987',
    avatar: '🎉',
    rating: 4.9,
    verified: true,
    impactScore: 560,
    tier: 'Silver',
    currentEvent: {
      name: 'Mehta & Kapoor Wedding Reception',
      expectedGuests: 1000,
      currentAttendance: 750,
      mealsPrepared: 950,
      mealsConsumed: 700,
      potentialSurplusRisk: 'HIGH',
      estimatedSurplusMin: 180,
      estimatedSurplusMax: 250,
      hoursRemaining: '03:20'
    }
  },
  admin: {
    id: 'usr_admin_1',
    role: 'admin',
    roleLabel: 'Platform Administrator',
    name: 'RescueBite Governance Admin',
    tagline: 'Ecosystem Trust & Safety Monitor',
    contactPerson: 'Platform Operations Desk',
    address: 'RescueBite HQ, Tech Hub Bangalore',
    phone: '+91 80 4000 1000',
    avatar: '👨‍💼',
    rating: 5.0,
    verified: true,
    impactScore: 9999,
    tier: 'Green Food Champion'
  }
};

export const INITIAL_RECIPIENTS = [
  {
    id: 'ngo_1',
    name: 'Hope Food Foundation',
    category: 'Children & Community Shelter',
    address: 'Koramangala 4th Block (2.1 km)',
    distanceKm: 2.1,
    currentCapacity: 70,
    totalCapacity: 150,
    pickupAvailable: true,
    estimatedPickupMinutes: 18,
    dietPreference: 'All',
    verificationLevel: 'Verified Partner',
    rating: 4.9,
    phone: '+91 98201 54321'
  },
  {
    id: 'ngo_2',
    name: 'Community Kitchen Indiranagar',
    category: 'Daily Free Meal Program',
    address: 'Indiranagar Stage 2 (3.4 km)',
    distanceKm: 3.4,
    currentCapacity: 45,
    totalCapacity: 100,
    pickupAvailable: true,
    estimatedPickupMinutes: 24,
    dietPreference: 'Veg Only',
    verificationLevel: 'Verified Partner',
    rating: 4.8,
    phone: '+91 98451 99887'
  },
  {
    id: 'ngo_3',
    name: 'Shelter Support Center',
    category: 'Night Shelter & Transit Relief',
    address: 'Domlur Flyover Reach (4.5 km)',
    distanceKm: 4.5,
    currentCapacity: 35,
    totalCapacity: 80,
    pickupAvailable: true,
    estimatedPickupMinutes: 30,
    dietPreference: 'All',
    verificationLevel: 'Verified Partner',
    rating: 4.75,
    phone: '+91 97400 11223'
  },
  {
    id: 'ngo_4',
    name: 'MealShare Trust',
    category: 'Urban Care & Senior Kitchen',
    address: 'Ulsoor Lake Road (5.2 km)',
    distanceKm: 5.2,
    currentCapacity: 80,
    totalCapacity: 120,
    pickupAvailable: false,
    estimatedPickupMinutes: 45,
    dietPreference: 'Veg Only',
    verificationLevel: 'Verified Partner',
    rating: 4.85,
    phone: '+91 99160 44556'
  }
];

export const INITIAL_RECOVERY_PARTNERS = [
  {
    id: 'rec_1',
    name: 'EcoCycle Recovery',
    facilityType: 'Composting & Biogas Facility',
    address: 'Peenya Industrial Area (4.3 km)',
    distanceKm: 4.3,
    acceptedTypes: ['Organic Food Waste', 'Kitchen Preparation Scraps', 'Expired Bakery Items'],
    dailyCapacityKg: 2000,
    pickupAvailable: true,
    estimatedPickupMinutes: 35,
    rating: 4.9,
    minSegregationScore: 50
  },
  {
    id: 'rec_2',
    name: 'GreenLoop Composting Co.',
    facilityType: 'Aerobic High-Yield Composting',
    address: 'Whitefield Agri Zone (6.1 km)',
    distanceKm: 6.1,
    acceptedTypes: ['Organic Food Waste', 'Raw Kitchen Scraps'],
    dailyCapacityKg: 1500,
    pickupAvailable: true,
    estimatedPickupMinutes: 40,
    rating: 4.8,
    minSegregationScore: 75
  },
  {
    id: 'rec_3',
    name: 'BioFuel Renewable Solutions',
    facilityType: 'Methanation Biogas Plant',
    address: 'Hosur Road Suburbs (7.8 km)',
    distanceKm: 7.8,
    acceptedTypes: ['Cooked Food Waste', 'Mixed Bakery', 'High-Starch Scraps'],
    dailyCapacityKg: 3500,
    pickupAvailable: true,
    estimatedPickupMinutes: 50,
    rating: 4.85,
    minSegregationScore: 60
  }
];

export const INITIAL_SURPLUS_ITEMS = [
  {
    id: 'srp_001',
    foodName: 'Vegetable Dum Biryani with Raita',
    foodCategory: 'Cooked Meal',
    foodType: 'Veg',
    quantityServings: 80,
    quantityKg: 32,
    prepTime: 'Today, 11:30 AM',
    storageCondition: 'Properly Stored',
    packaging: 'Covered',
    minutesRemaining: 135, // > 2 hours -> GREEN
    status: 'GREEN',
    classificationTitle: 'READY FOR REDISTRIBUTION',
    providerName: 'Green Spoon Restaurant',
    providerPhone: '+91 98450 12345',
    location: '14 Indiranagar 100ft Road',
    createdAt: new Date(Date.now() - 30 * 60000).toISOString(),
    matchStatus: 'Unmatched',
    assignedRecipient: null,
    trackingStage: 2, // 1: Created, 2: Classified, 3: Matched, 4: Accepted, 5: Pickup Assigned, 6: Food Collected, 7: Delivered
    notes: 'Steamed aromatic basmati rice with farm fresh carrots, beans, peas, and paneer.'
  },
  {
    id: 'srp_002',
    foodName: 'Paneer Tikka Kathi Rolls',
    foodCategory: 'Cooked Meal',
    foodType: 'Veg',
    quantityServings: 50,
    quantityKg: 18,
    prepTime: 'Today, 10:45 AM',
    storageCondition: 'Properly Stored',
    packaging: 'Sealed',
    minutesRemaining: 42, // < 60 min -> YELLOW (Urgent)
    status: 'YELLOW',
    classificationTitle: 'URGENT REDISTRIBUTION',
    providerName: 'Campus Bites Canteen',
    providerPhone: '+91 99001 22334',
    location: 'HAL 2nd Stage, Bangalore (1.8 km)',
    createdAt: new Date(Date.now() - 90 * 60000).toISOString(),
    matchStatus: 'Matching',
    assignedRecipient: 'Hope Food Foundation',
    trackingStage: 4,
    notes: 'Freshly grilled paneer rolls packed in hygienic food-grade foil.'
  },
  {
    id: 'srp_003',
    foodName: 'Organic Kitchen Prep Trimmings & Peels',
    foodCategory: 'Raw/Organic Waste',
    foodType: 'Veg',
    quantityServings: 0,
    quantityKg: 50,
    prepTime: 'Morning Batch (09:00 AM)',
    storageCondition: 'Room Temperature',
    packaging: 'Covered',
    minutesRemaining: 0,
    status: 'RED',
    classificationTitle: 'ROUTE TO RECOVERY',
    providerName: 'Green Spoon Restaurant',
    providerPhone: '+91 98450 12345',
    location: '14 Indiranagar 100ft Road',
    createdAt: new Date(Date.now() - 180 * 60000).toISOString(),
    matchStatus: 'Recovery Assigned',
    assignedRecipient: 'EcoCycle Recovery',
    trackingStage: 4,
    segregationScore: 92,
    recoveryValueRupees: 100,
    restaurantCreditRupees: 98,
    platformFeeRupees: 2,
    notes: '100% vegetable and fruit cuttings segregated into clean food-grade bins.'
  }
];

export const INITIAL_NOTIFICATIONS = [
  {
    id: 'notif_1',
    type: 'urgent',
    title: 'Urgent Redistribution Alert',
    message: 'Only 42 minutes left to redistribute 50 meals of Paneer Tikka Rolls.',
    time: '5 mins ago',
    unread: true,
    targetPage: 'tracking'
  },
  {
    id: 'notif_2',
    type: 'success',
    title: 'Delivery Confirmed',
    message: 'Your 60 lunch meals were successfully handed over to Hope Food Foundation.',
    time: '2 hours ago',
    unread: true,
    targetPage: 'impact'
  },
  {
    id: 'notif_3',
    type: 'recovery',
    title: 'Recovery Accepted',
    message: 'EcoCycle Recovery scheduled pickup for 50 kg organic kitchen waste at 3:30 PM.',
    time: '3 hours ago',
    unread: false,
    targetPage: 'recovery'
  },
  {
    id: 'notif_4',
    type: 'prevention',
    title: 'AI Demand Forecast Insight',
    message: 'Tomorrow is forecast with 15% lower rainy afternoon footfall. Recommended prep: 380 meals.',
    time: '6 hours ago',
    unread: false,
    targetPage: 'provider'
  }
];

export const INITIAL_ACTIVITY_HISTORY = [
  {
    id: 'TXN-98210',
    timestamp: '2026-08-25 14:30',
    type: 'Redistribution',
    foodName: 'South Indian Thali Sets',
    foodCategory: 'Cooked Meal',
    quantityServings: 60,
    quantityKg: 24,
    partnerName: 'Hope Food Foundation',
    status: 'Delivered',
    impactPoints: 30,
    co2SavedKg: 60
  },
  {
    id: 'TXN-98209',
    timestamp: '2026-08-24 18:45',
    type: 'Urgent Rescue',
    foodName: 'Assorted Bakery Loaves & Croissants',
    foodCategory: 'Bakery Item',
    quantityServings: 45,
    quantityKg: 15,
    partnerName: 'Community Kitchen Indiranagar',
    status: 'Delivered',
    impactPoints: 40,
    co2SavedKg: 38
  },
  {
    id: 'TXN-98208',
    timestamp: '2026-08-23 10:15',
    type: 'Recovery',
    foodName: 'Organic Kitchen Peels & Spent Grounds',
    foodCategory: 'Raw/Organic Waste',
    quantityServings: 0,
    quantityKg: 65,
    partnerName: 'EcoCycle Recovery',
    status: 'Delivered',
    impactPoints: 30,
    co2SavedKg: 162
  },
  {
    id: 'TXN-98207',
    timestamp: '2026-08-22 13:00',
    type: 'Prevention',
    foodName: 'Demand Optimization Savings',
    foodCategory: 'Cooked Meal',
    quantityServings: 70,
    quantityKg: 28,
    partnerName: 'Direct Kitchen Reduction',
    status: 'Prevented',
    impactPoints: 50,
    co2SavedKg: 70
  }
];
