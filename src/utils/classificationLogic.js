/**
 * Classification Logic Engine for RescueBite Prototype Decision Support
 * 
 * NOTE: RescueBite provides prototype decision support and does not
 * independently guarantee food safety. Final food safety responsibility
 * remains with verified organizations and applicable food safety guidelines.
 */

export const DISCLAIMER_TEXT = "Final food safety responsibility remains with verified organizations and applicable food safety guidelines. RescueBite provides prototype decision support and does not independently guarantee food safety.";

/**
 * Classifies food surplus based on time window, category, storage, and handling.
 * 
 * @param {Object} item
 * @param {string} item.foodName
 * @param {string} item.foodCategory - 'Cooked Meal' | 'Packaged Food' | 'Bakery Item' | 'Raw/Organic Waste' | 'Other'
 * @param {string} item.foodType - 'Veg' | 'Non-Veg'
 * @param {string} item.storageCondition - 'Properly Stored' | 'Refrigerated' | 'Room Temperature'
 * @param {string} item.packaging - 'Sealed' | 'Covered' | 'Unpacked'
 * @param {number} item.minutesRemaining - Minutes until configured collection deadline
 * @param {boolean} item.isExpired - Manual or computed expiration flag
 * @param {number} item.segregationScore - 0 to 100 (for organic recovery)
 * @returns {Object} classification result
 */
export function classifySurplus(item) {
  const {
    foodCategory = 'Cooked Meal',
    storageCondition = 'Properly Stored',
    packaging = 'Covered',
    minutesRemaining = 120,
    isExpired = false,
  } = item;

  // Rule 1: Explicit Organic Waste or Category 'Raw/Organic Waste' -> ROUTE TO RECOVERY (RED)
  if (foodCategory === 'Raw/Organic Waste') {
    return {
      status: 'RED',
      code: 'RECOVERY_ORGANIC',
      title: 'ROUTE TO RECOVERY',
      subtitle: 'Not suitable for human redistribution based on prototype decision rules.',
      color: 'red',
      badgeBg: 'bg-red-50',
      badgeBorder: 'border-red-200',
      badgeText: 'text-red-700',
      accentColor: '#dc2626',
      icon: 'Recycle',
      actions: [
        { id: 'composting', label: 'Route to Composting Partner', primary: true },
        { id: 'biogas', label: 'Route to Biogas Energy Plant', primary: false },
        { id: 'authorized', label: 'Authorized Food Waste Processing', primary: false },
      ],
      reasons: [
        'Classified as raw organic / kitchen preparation scraps',
        'Not intended for direct human consumption',
        'High value for organic composting or biogas recovery'
      ],
      explanation: 'The food is raw or organic waste suitable for circular conversion into nutrient-rich compost or renewable biogas.',
      disclaimer: DISCLAIMER_TEXT
    };
  }

  // Rule 2: Expired deadline or unsafe storage (e.g. Unpacked + Room Temperature after long delay) -> ROUTE TO RECOVERY (RED)
  if (isExpired || minutesRemaining <= 0 || (packaging === 'Unpacked' && storageCondition === 'Room Temperature' && minutesRemaining < 60)) {
    return {
      status: 'RED',
      code: 'RECOVERY_EXPIRED',
      title: 'ROUTE TO RECOVERY',
      subtitle: 'Redistribution window expired or handling parameters exceed safe threshold.',
      color: 'red',
      badgeBg: 'bg-red-50',
      badgeBorder: 'border-red-200',
      badgeText: 'text-red-700',
      accentColor: '#dc2626',
      icon: 'AlertTriangle',
      actions: [
        { id: 'composting', label: 'Find Recovery Partner (Composting)', primary: true },
        { id: 'biogas', label: 'Find Biogas Partner', primary: false }
      ],
      reasons: [
        minutesRemaining <= 0 ? 'Safe redistribution deadline has elapsed' : 'Storage and packaging conditions exceed safe human redistribution limits',
        'Avoid human health hazards by routing to authorized circular processors'
      ],
      explanation: 'The redistribution deadline has passed or the selected safety conditions do not meet the prototype redistribution requirements.',
      disclaimer: DISCLAIMER_TEXT
    };
  }

  // Rule 3: Less than 60 minutes remaining -> URGENT REDISTRIBUTION (YELLOW)
  if (minutesRemaining <= 60) {
    return {
      status: 'YELLOW',
      code: 'URGENT_REDISTRIBUTION',
      title: 'URGENT REDISTRIBUTION',
      subtitle: `Only ${Math.max(1, Math.round(minutesRemaining))} minutes remaining. Nearest verified recipient prioritized.`,
      color: 'amber',
      badgeBg: 'bg-amber-50',
      badgeBorder: 'border-amber-200',
      badgeText: 'text-amber-700',
      accentColor: '#f59e0b',
      icon: 'Clock',
      actions: [
        { id: 'fast_match', label: 'Find Fastest Match', primary: true },
        { id: 'social_discount', label: 'Offer at Social Discount', primary: false }
      ],
      reasons: [
        'Food is edible and within prototype window, but under 60 minutes left',
        'Prioritizing recipients within 3 km radius with instant pickup readiness',
        'Automated notification dispatched to active logistics drivers'
      ],
      explanation: 'The food is safe for redistribution but requires rapid collection to ensure fresh delivery to beneficiaries.',
      disclaimer: DISCLAIMER_TEXT
    };
  }

  // Rule 4: Normal safe window (> 60 minutes) -> READY FOR REDISTRIBUTION (GREEN)
  return {
    status: 'GREEN',
    code: 'SAFE_REDISTRIBUTION',
    title: 'READY FOR REDISTRIBUTION',
    subtitle: 'Optimal redistribution window active. Storage and safety parameters verified.',
    color: 'emerald',
    badgeBg: 'bg-emerald-50',
    badgeBorder: 'border-emerald-200',
    badgeText: 'text-emerald-700',
    accentColor: '#16a34a',
    icon: 'CheckCircle2',
    actions: [
      { id: 'match_ngo', label: 'Match Recipient (NGO / Shelter)', primary: true },
      { id: 'donate', label: 'Direct Donation', primary: false },
      { id: 'social_discount', label: 'Offer at Social Discount', primary: false }
    ],
    reasons: [
      'Redistribution deadline is comfortably within the safe window',
      'Storage and packaging meet prototype standards',
      'Suitable for immediate matching with verified NGOs and community kitchens'
    ],
    explanation: 'The food is within the configured redistribution window and the selected storage and handling conditions meet the prototype requirements.',
    disclaimer: DISCLAIMER_TEXT
  };
}

/**
 * Calculates Segregation Quality Score (0 - 100%)
 * based on 5 checklist items
 */
export function calculateSegregationScore(checklist) {
  const items = [
    checklist.noPlastic,
    checklist.noGlass,
    checklist.noMetal,
    checklist.noChemicals,
    checklist.organicSeparated
  ];
  
  const passedCount = items.filter(Boolean).length;
  const score = Math.round((passedCount / 5) * 100);

  let rating = 'Poor';
  let color = 'red';
  let badgeClass = 'bg-red-50 text-red-700 border-red-200';
  let tip = 'Remove all plastic packaging, foils, and foreign materials before submitting for recovery.';

  if (score >= 80) {
    rating = 'Excellent';
    color = 'emerald';
    badgeClass = 'bg-emerald-50 text-emerald-700 border-emerald-200';
    tip = 'Great job! High quality segregation maximizes nutrient recovery and earns +10 Impact Score bonus.';
  } else if (score >= 50) {
    rating = 'Needs Improvement';
    color = 'amber';
    badgeClass = 'bg-amber-50 text-amber-700 border-amber-200';
    tip = 'Please double-check for mixed non-biodegradable wrappers to boost organic composting yield.';
  }

  return {
    passedCount,
    totalCount: 5,
    score,
    rating,
    color,
    badgeClass,
    tip,
    explanation: 'Better segregation improves recovery value, prevents contamination, and accelerates processing.'
  };
}
