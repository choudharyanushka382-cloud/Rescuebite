/**
 * Match Scoring Algorithm & Partial Distribution Calculator
 * 
 * Formula:
 * - Distance Weight: 30%
 * - Urgency / Speed Compatibility: 25%
 * - Recipient Capacity Match: 20%
 * - Pickup Availability: 15%
 * - Category / Dietary Compatibility: 10%
 */

/**
 * Computes match score (0-100%) for an NGO given a surplus item
 */
export function calculateMatchScore(surplusItem, recipient) {
  // 1. Distance Score (0-30 pts): Max score if <= 1.0 km, drops linearly up to 10 km
  const distanceKm = recipient.distanceKm || 3.0;
  const distanceScore = Math.max(0, Math.min(30, 30 * (1 - (distanceKm - 0.5) / 9.5)));

  // 2. Urgency & ETA Score (0-25 pts)
  const isUrgent = surplusItem.status === 'YELLOW' || surplusItem.minutesRemaining < 60;
  let urgencyScore = 20;
  if (isUrgent) {
    // If urgent, ETA < 20 min gives full 25 pts, slower reduces score
    const etaMin = recipient.estimatedPickupMinutes || 25;
    urgencyScore = etaMin <= 20 ? 25 : Math.max(10, 25 - (etaMin - 20));
  } else {
    urgencyScore = recipient.pickupAvailable ? 25 : 18;
  }

  // 3. Capacity Match (0-20 pts)
  const neededServings = surplusItem.quantityServings || 50;
  const availableCapacity = recipient.currentCapacity || 50;
  let capacityScore = 15;
  if (availableCapacity >= neededServings) {
    capacityScore = 20;
  } else {
    // Partial fit ratio
    capacityScore = Math.max(5, Math.round(20 * (availableCapacity / neededServings)));
  }

  // 4. Pickup Logistics Readiness (0-15 pts)
  const pickupScore = recipient.pickupAvailable ? 15 : 8;

  // 5. Food / Dietary Compatibility (0-10 pts)
  let dietScore = 10;
  if (surplusItem.foodType === 'Non-Veg' && recipient.dietPreference === 'Veg Only') {
    dietScore = 0;
  }

  const rawScore = distanceScore + urgencyScore + capacityScore + pickupScore + dietScore;
  const finalScore = Math.min(99, Math.max(45, Math.round(rawScore)));

  // Build match reasons
  const reasons = [];
  if (distanceKm <= 2.5) reasons.push(`Closest location (${distanceKm} km away)`);
  if (availableCapacity >= neededServings) reasons.push(`Has capacity for full quantity (${availableCapacity} meals available)`);
  else reasons.push(`Can accept ${availableCapacity} of ${neededServings} meals`);
  
  if (recipient.pickupAvailable) reasons.push(`Pickup driver ready (${recipient.estimatedPickupMinutes} mins ETA)`);
  if (surplusItem.foodType === 'Veg' || recipient.dietPreference === 'All') reasons.push(`Compatible with ${surplusItem.foodType} requirements`);
  if (recipient.verificationLevel === 'Verified Partner') reasons.push('100% Verified Food Safety compliance');

  return {
    score: finalScore,
    isBestMatch: false, // set by ranker
    distanceScore: Math.round(distanceScore),
    urgencyScore: Math.round(urgencyScore),
    capacityScore: Math.round(capacityScore),
    pickupScore: Math.round(pickupScore),
    dietScore: Math.round(dietScore),
    reasons
  };
}

/**
 * Ranks all available NGO recipients for a given surplus item
 */
export function rankRecipients(surplusItem, recipientsList) {
  const scored = recipientsList.map(ngo => {
    const match = calculateMatchScore(surplusItem, ngo);
    return {
      ...ngo,
      matchScore: match.score,
      matchReasons: match.reasons
    };
  });

  // Sort descending by match score
  scored.sort((a, b) => b.matchScore - a.matchScore);

  if (scored.length > 0) {
    scored[0].isBestMatch = true;
  }

  return scored;
}

/**
 * Calculates suggested partial distribution across top recipients
 * when total surplus quantity exceeds a single recipient's current capacity
 */
export function calculatePartialSplit(totalQuantity, recipients) {
  let remaining = totalQuantity;
  const split = [];

  for (const recipient of recipients) {
    if (remaining <= 0) break;
    const alloc = Math.min(remaining, recipient.currentCapacity || remaining);
    if (alloc > 0) {
      split.push({
        id: recipient.id,
        name: recipient.name,
        allocatedServings: alloc,
        capacity: recipient.currentCapacity,
        distanceKm: recipient.distanceKm,
        etaMinutes: recipient.estimatedPickupMinutes
      });
      remaining -= alloc;
    }
  }

  // If still remaining, assign remainder to top recipient
  if (remaining > 0 && split.length > 0) {
    split[0].allocatedServings += remaining;
    remaining = 0;
  }

  const totalAllocated = split.reduce((acc, curr) => acc + curr.allocatedServings, 0);
  const isFullyMatched = totalAllocated >= totalQuantity;

  return {
    totalQuantity,
    totalAllocated,
    isFullyMatched,
    splits: split
  };
}
