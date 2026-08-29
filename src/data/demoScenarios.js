/**
 * Guided Demo Scenarios for Hackathon / Product Demonstrations
 * 
 * Implements the 8 core user journeys:
 * 1. Demand Prediction & Overproduction Prevention
 * 2. Rapid <1 min Add Surplus
 * 3. Smart Prototype Classification (Green / Yellow / Red)
 * 4. AI Recipient Match Ranking (94% Best Match)
 * 5. Confirm & Accept Match
 * 6. Real-time Live Tracking & Status Progression
 * 7. Delivery Completion & Impact Score Rewards
 * 8. Organic Recovery Route & Segregation Quality Economics
 */

export const DEMO_SCENARIOS = [
  {
    id: 'scenario_1',
    title: 'Scenario 1: Demand Prediction & Prevention',
    role: 'provider',
    stepNumber: 1,
    badge: '🔮 Predict & Prevent',
    targetPage: 'provider',
    headline: 'Prevent Waste Before It Happens',
    description: 'Green Spoon Restaurant reviews today\'s forecast (420 meals vs. 500 yesterday). Proactive warning prevents overproducing ~60 meals.',
    actionLabel: 'Go to Provider Forecast'
  },
  {
    id: 'scenario_2',
    title: 'Scenario 2: Add Surplus Food (< 1 Min)',
    role: 'provider',
    stepNumber: 2,
    badge: '🍱 Add Surplus',
    targetPage: 'add-surplus',
    headline: 'Rapid Surplus Registration',
    description: 'Kitchen reports 80 servings of freshly prepared Veg Biryani with storage and packaging checks in under 60 seconds.',
    actionLabel: 'Open Add Surplus Wizard'
  },
  {
    id: 'scenario_3',
    title: 'Scenario 3: Smart Classification',
    role: 'provider',
    stepNumber: 3,
    badge: '🟢 Smart Classification',
    targetPage: 'matching',
    headline: 'Prototype Decision Support',
    description: 'System validates 2h+ collection window, storage, and handling to return 🟢 READY FOR REDISTRIBUTION with clear rationale.',
    actionLabel: 'View Classification Result'
  },
  {
    id: 'scenario_4',
    title: 'Scenario 4: Recipient Matching & Split',
    role: 'provider',
    stepNumber: 4,
    badge: '🤝 94% Best Match',
    targetPage: 'matching',
    headline: 'Multi-Factor Matching Engine',
    description: 'Hope Food Foundation is ranked as #1 match (2.1 km, 18 min pickup ETA). Partial distribution auto-splits large batches seamlessly.',
    actionLabel: 'Explore Smart Matching'
  },
  {
    id: 'scenario_5',
    title: 'Scenario 5: Live Logistics Tracking',
    role: 'provider',
    stepNumber: 5,
    badge: '🚚 Real-Time Tracking',
    targetPage: 'tracking',
    headline: '7-Stage Pickup Progress',
    description: 'Simulate driver dispatch, live route simulation, countdown to safe delivery, and OTP verification.',
    actionLabel: 'View Live Tracking'
  },
  {
    id: 'scenario_6',
    title: 'Scenario 6: NGO Available Food Feed',
    role: 'ngo',
    stepNumber: 6,
    badge: '📍 NGO Hub',
    targetPage: 'ngo',
    headline: 'Nearby Food Rescue & Capacity Management',
    description: 'Switch to Hope Food Foundation to view nearby surplus listings, filter by urgency, and manage receiving capacity (120/200 meals).',
    actionLabel: 'Switch to NGO Portal'
  },
  {
    id: 'scenario_7',
    title: 'Scenario 7: Organic Waste & Recovery Value',
    role: 'recovery',
    stepNumber: 7,
    badge: '♻️ Circular Recovery',
    targetPage: 'recovery',
    headline: 'Composting, Biogas & Segregation Quality',
    description: 'Switch to EcoCycle Recovery to inspect 50 kg kitchen scraps with 92% Segregation Score and transparent recovery economics.',
    actionLabel: 'Switch to Recovery Portal'
  },
  {
    id: 'scenario_8',
    title: 'Scenario 8: Rewards & CSR Audit Documentation',
    role: 'provider',
    stepNumber: 8,
    badge: '🌱 Impact & CSR',
    targetPage: 'impact',
    headline: 'Gamified Impact Score & Tax Compliance',
    description: 'Review updated RescueBite Impact Score, Gold Tier badge, and generate 1-click verifiable CSR & Tax Audit reports.',
    actionLabel: 'View Impact & Reports'
  }
];
