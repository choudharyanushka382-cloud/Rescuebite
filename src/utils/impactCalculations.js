/**
 * Impact Calculations and RescueBite Impact Score System
 * 
 * CORE PRINCIPLE:
 * "Reward prevention more than overproduction followed by donation."
 * 
 * Score Points breakdown:
 * - Demand prediction accuracy / adherence: +20 pts
 * - Food overproduction prevented: +50 pts (Highest weight)
 * - Safe redistribution completed: +30 pts
 * - Urgent food saved (<1h window): +40 pts
 * - Proper organic recovery routed: +20 pts
 * - High segregation quality (>80%): +10 pts bonus
 */

export const IMPACT_TIERS = [
  {
    tier: 'Bronze',
    minScore: 0,
    maxScore: 299,
    icon: '🥉',
    badge: 'Bronze Steward',
    color: 'text-amber-700',
    bg: 'bg-amber-100',
    border: 'border-amber-300',
    description: 'Beginning the zero-waste circular food journey'
  },
  {
    tier: 'Silver',
    minScore: 300,
    maxScore: 699,
    icon: '🥈',
    badge: 'Silver Reducer',
    color: 'text-slate-700',
    bg: 'bg-slate-200',
    border: 'border-slate-400',
    description: 'Consistently optimizing preparation and matching surplus'
  },
  {
    tier: 'Gold',
    minScore: 700,
    maxScore: 1199,
    icon: '🥇',
    badge: 'Gold Sustainability Leader',
    color: 'text-yellow-800',
    bg: 'bg-yellow-100',
    border: 'border-yellow-400',
    description: 'High prevention discipline with over 90% rescue rate'
  },
  {
    tier: 'Green Food Champion',
    minScore: 1200,
    maxScore: 999999,
    icon: '🏆',
    badge: 'Verified Green Food Champion',
    color: 'text-emerald-800',
    bg: 'bg-emerald-100',
    border: 'border-emerald-400',
    description: 'Top-tier circular ecosystem benchmark organization'
  }
];

export function getImpactTier(score = 0) {
  const currentTier = IMPACT_TIERS.find(t => score >= t.minScore && score <= t.maxScore) || IMPACT_TIERS[0];
  const currentIndex = IMPACT_TIERS.indexOf(currentTier);
  const nextTier = currentIndex < IMPACT_TIERS.length - 1 ? IMPACT_TIERS[currentIndex + 1] : null;
  
  let progressPercent = 100;
  let pointsToNext = 0;

  if (nextTier) {
    const range = nextTier.minScore - currentTier.minScore;
    const progress = score - currentTier.minScore;
    progressPercent = Math.min(100, Math.max(0, Math.round((progress / range) * 100)));
    pointsToNext = Math.max(0, nextTier.minScore - score);
  }

  return {
    ...currentTier,
    nextTier,
    progressPercent,
    pointsToNext
  };
}

/**
 * Calculates environmental and financial impacts
 */
export function calculateEnvironmentalImpact(mealsSaved, kgWastePrevented, kgRecovered) {
  // 1 kg of food waste = ~2.5 kg CO2 equivalent emissions
  const totalKg = kgWastePrevented + (mealsSaved * 0.4) + kgRecovered;
  const co2AvoidedKg = Math.round(totalKg * 2.5);
  
  // Water saved: ~250 liters per meal saved
  const waterSavedLiters = Math.round(mealsSaved * 250);

  // Economic value preserved (approx ₹30-40 per meal saved)
  const costSavingsRupees = Math.round(mealsSaved * 35 + kgWastePrevented * 45);

  return {
    co2AvoidedKg,
    waterSavedLiters,
    costSavingsRupees,
    totalKgManaged: Math.round(totalKg)
  };
}

/**
 * Calculates recovery value economics
 * Transparent breakdown: Estimated recovery value, restaurant credit, platform service
 */
export function calculateRecoveryValue(kgQuantity = 50, wasteType = 'Organic Food Waste', segregationScore = 90) {
  // Rate approx ₹2.00 to ₹3.50 per kg of high-quality organic waste
  const baseRatePerKg = wasteType.includes('Bakery') ? 3.0 : 2.0;
  const qualityMultiplier = segregationScore >= 80 ? 1.0 : (segregationScore >= 50 ? 0.75 : 0.4);

  const estimatedValue = Math.round(kgQuantity * baseRatePerKg * qualityMultiplier);
  
  // Restaurant credit: 95% - 98%
  const restaurantCreditPercent = segregationScore >= 80 ? 98 : 95;
  const restaurantCredit = Math.round(estimatedValue * (restaurantCreditPercent / 100));
  const platformFee = Math.max(2, estimatedValue - restaurantCredit);

  return {
    estimatedValue: Math.max(50, estimatedValue),
    restaurantCredit: Math.max(48, restaurantCredit),
    platformFee,
    creditPercent: restaurantCreditPercent,
    note: "Final value depends on quantity, waste type, segregation quality and partner agreement. This is demo data for the MVP."
  };
}
