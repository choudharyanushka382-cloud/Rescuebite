import React, { createContext, useContext, useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import {
  INITIAL_DEMO_USERS,
  INITIAL_RECIPIENTS,
  INITIAL_RECOVERY_PARTNERS,
  INITIAL_SURPLUS_ITEMS,
  INITIAL_NOTIFICATIONS,
  INITIAL_ACTIVITY_HISTORY
} from '../data/mockData';
import { classifySurplus } from '../utils/classificationLogic';
import { rankRecipients } from '../utils/matchScoring';
import { getImpactTier, calculateEnvironmentalImpact } from '../utils/impactCalculations';

const AppContext = createContext();

const STORAGE_KEY = 'rescuebite_platform_state_v1';

export function AppProvider({ children }) {
  // 1. Current Navigation & View State
  const [currentPage, setCurrentPage] = useState('landing');
  const [currentRole, setCurrentRole] = useState('provider'); // 'provider' | 'ngo' | 'recovery' | 'event' | 'admin' | 'public'
  const [isDemoSwitcherOpen, setIsDemoSwitcherOpen] = useState(false);
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const [isScenarioModalOpen, setIsScenarioModalOpen] = useState(false);

  // 2. Core Entities
  const [users, setUsers] = useState(INITIAL_DEMO_USERS);
  const [surplusItems, setSurplusItems] = useState(INITIAL_SURPLUS_ITEMS);
  const [recipients, setRecipients] = useState(INITIAL_RECIPIENTS);
  const [recoveryPartners, setRecoveryPartners] = useState(INITIAL_RECOVERY_PARTNERS);
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);
  const [history, setHistory] = useState(INITIAL_ACTIVITY_HISTORY);

  // 3. Active in-progress flow pointers
  const [selectedSurplusId, setSelectedSurplusId] = useState(INITIAL_SURPLUS_ITEMS[0]?.id || null);
  const [activeTrackingId, setActiveTrackingId] = useState(INITIAL_SURPLUS_ITEMS[0]?.id || null);

  // 4. Load from LocalStorage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.currentRole) setCurrentRole(parsed.currentRole);
        if (parsed.currentPage) setCurrentPage(parsed.currentPage);
        if (parsed.users) setUsers(parsed.users);
        if (parsed.surplusItems) setSurplusItems(parsed.surplusItems);
        if (parsed.recipients) setRecipients(parsed.recipients);
        if (parsed.history) setHistory(parsed.history);
        if (parsed.notifications) setNotifications(parsed.notifications);
        if (parsed.selectedSurplusId) setSelectedSurplusId(parsed.selectedSurplusId);
        if (parsed.activeTrackingId) setActiveTrackingId(parsed.activeTrackingId);
      }
    } catch (e) {
      console.warn('Failed to load state from localStorage:', e);
    }
  }, []);

  // 5. Auto-sync to LocalStorage
  useEffect(() => {
    try {
      const stateToSave = {
        currentRole,
        currentPage,
        users,
        surplusItems,
        recipients,
        history,
        notifications,
        selectedSurplusId,
        activeTrackingId
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(stateToSave));
    } catch (e) {
      console.warn('Failed to persist state to localStorage:', e);
    }
  }, [currentRole, currentPage, users, surplusItems, recipients, history, notifications, selectedSurplusId, activeTrackingId]);

  // Current active user object
  const currentUser = users[currentRole] || users.provider;

  // Selected active item
  const activeSurplusItem = surplusItems.find(item => item.id === selectedSurplusId) || surplusItems[0];
  const activeTrackingItem = surplusItems.find(item => item.id === activeTrackingId) || surplusItems[0];

  // Helper navigation
  const navigate = (page, roleOverride = null) => {
    if (roleOverride) {
      setCurrentRole(roleOverride);
    }
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Switch demo persona
  const switchRole = (role) => {
    setCurrentRole(role);
    setIsDemoSwitcherOpen(false);
    
    // Map role to default primary dashboard
    if (role === 'provider') setCurrentPage('provider');
    else if (role === 'ngo') setCurrentPage('ngo');
    else if (role === 'recovery') setCurrentPage('recovery');
    else if (role === 'event') setCurrentPage('event');
    else if (role === 'admin') setCurrentPage('admin');
    else setCurrentPage('landing');

    addNotification({
      type: 'info',
      title: `Switched to ${users[role]?.roleLabel || role}`,
      message: `Now exploring RescueBite as ${users[role]?.name || role}.`,
      time: 'Just now'
    });
  };

  // Trigger celebration confetti
  const triggerCelebration = () => {
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#16a34a', '#22c55e', '#f59e0b', '#064e3b']
      });
    } catch {
      // fallback
    }
  };

  // Add new notification
  const addNotification = (notif) => {
    const newNotif = {
      id: `notif_${Date.now()}`,
      unread: true,
      time: 'Just now',
      ...notif
    };
    setNotifications(prev => [newNotif, ...prev]);
  };

  // Mark all notifications read
  const markNotificationsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, unread: false })));
  };

  // Award impact points to current provider / user
  const awardImpactPoints = (points, reason) => {
    setUsers(prev => {
      const user = prev[currentRole] || prev.provider;
      const newScore = (user.impactScore || 0) + points;
      return {
        ...prev,
        [currentRole]: {
          ...user,
          impactScore: newScore,
          tier: getImpactTier(newScore).tier
        }
      };
    });

    addNotification({
      type: 'success',
      title: `+${points} Impact Points!`,
      message: `Earned for: ${reason}`,
      time: 'Just now'
    });
  };

  // Create new Surplus Listing
  const createSurplusListing = (formData) => {
    const classification = classifySurplus({
      foodName: formData.foodName,
      foodCategory: formData.foodCategory,
      foodType: formData.foodType,
      storageCondition: formData.storageCondition,
      packaging: formData.packaging,
      minutesRemaining: formData.minutesRemaining || 120,
      isExpired: formData.isExpired || false
    });

    const newId = `srp_${Date.now().toString().slice(-4)}`;
    const newItem = {
      id: newId,
      ...formData,
      status: classification.status,
      classificationTitle: classification.title,
      classificationData: classification,
      createdAt: new Date().toISOString(),
      providerName: currentUser.name,
      providerPhone: currentUser.phone,
      location: currentUser.address,
      matchStatus: 'Classified',
      assignedRecipient: null,
      trackingStage: 2, // Classified
    };

    setSurplusItems(prev => [newItem, ...prev]);
    setSelectedSurplusId(newId);
    setActiveTrackingId(newId);

    // Award +20 points for quick reporting
    awardImpactPoints(20, 'Rapid Food Surplus Reporting');

    addNotification({
      type: classification.status === 'GREEN' ? 'success' : (classification.status === 'YELLOW' ? 'urgent' : 'recovery'),
      title: `Food Classified: ${classification.title}`,
      message: `${formData.foodName} (${formData.quantityServings || formData.quantityKg} ${formData.quantityServings ? 'servings' : 'kg'}) is ready for next action.`,
      time: 'Just now'
    });

    // Navigate to matching
    navigate('matching');
    return newItem;
  };

  // Accept Recipient Match (Single or Partial)
  const confirmMatch = (surplusId, matchDetails) => {
    setSurplusItems(prev => prev.map(item => {
      if (item.id === surplusId) {
        return {
          ...item,
          matchStatus: 'Matched',
          assignedRecipient: matchDetails.recipientName || 'Hope Food Foundation',
          matchScore: matchDetails.score || 94,
          splits: matchDetails.splits || null,
          trackingStage: 4 // Request Accepted
        };
      }
      return item;
    }));

    setActiveTrackingId(surplusId);

    // Update NGO remaining capacity
    if (matchDetails.recipientId) {
      setRecipients(prev => prev.map(ngo => {
        if (ngo.id === matchDetails.recipientId) {
          const claimed = matchDetails.quantity || 40;
          return {
            ...ngo,
            currentCapacity: Math.max(0, ngo.currentCapacity - claimed)
          };
        }
        return ngo;
      }));
    }

    // Award +30 points
    const points = activeSurplusItem?.status === 'YELLOW' ? 40 : 30;
    awardImpactPoints(points, `Matched with ${matchDetails.recipientName || 'NGO Partner'}`);
    triggerCelebration();

    addNotification({
      type: 'success',
      title: 'Match Confirmed!',
      message: `${matchDetails.recipientName || 'Recipient'} accepted collection. Pickup driver assigned.`,
      time: 'Just now'
    });

    navigate('tracking');
  };

  // Advance Tracking Timeline Step
  const advanceTrackingStage = (surplusId, nextStage) => {
    setSurplusItems(prev => prev.map(item => {
      if (item.id === surplusId) {
        const updated = { ...item, trackingStage: nextStage };
        if (nextStage === 7) {
          updated.matchStatus = 'Completed';
          updated.status = 'DELIVERED';
        }
        return updated;
      }
      return item;
    }));

    if (nextStage === 6) {
      addNotification({
        type: 'info',
        title: 'Food Collected',
        message: 'Logistics partner has picked up surplus from Green Spoon Restaurant.',
        time: 'Just now'
      });
    } else if (nextStage === 7) {
      // Completed Delivery!
      triggerCelebration();
      awardImpactPoints(30, 'Verified Food Delivery Completion');
      
      const item = surplusItems.find(s => s.id === surplusId);
      const newHistoryEntry = {
        id: `TXN-${Math.floor(10000 + Math.random() * 90000)}`,
        timestamp: new Date().toISOString().replace('T', ' ').slice(0, 16),
        type: item?.foodCategory === 'Raw/Organic Waste' ? 'Recovery' : (item?.status === 'YELLOW' ? 'Urgent Rescue' : 'Redistribution'),
        foodName: item?.foodName || 'Meal Redistribution',
        foodCategory: item?.foodCategory || 'Cooked Meal',
        quantityServings: item?.quantityServings || 50,
        quantityKg: item?.quantityKg || 20,
        partnerName: item?.assignedRecipient || 'Hope Food Foundation',
        status: 'Delivered',
        impactPoints: 30,
        co2SavedKg: Math.round((item?.quantityKg || 20) * 2.5)
      };

      setHistory(prev => [newHistoryEntry, ...prev]);

      addNotification({
        type: 'success',
        title: '🎉 Delivery Confirmed & Verified!',
        message: `Successfully redistributed ${item?.foodName || 'food'} to beneficiaries. Impact logged for CSR.`,
        time: 'Just now'
      });
    }
  };

  // Update NGO receiving capacity
  const updateNgoCapacity = (ngoId, newCapacity) => {
    setRecipients(prev => prev.map(ngo => {
      if (ngo.id === ngoId) {
        return { ...ngo, currentCapacity: Math.max(0, parseInt(newCapacity, 10) || 0) };
      }
      return ngo;
    }));

    addNotification({
      type: 'info',
      title: 'Receiving Capacity Updated',
      message: `Available receiving capacity set to ${newCapacity} meals.`,
      time: 'Just now'
    });
  };

  // Reset demo state back to pristine default
  const resetDemoData = () => {
    localStorage.removeItem(STORAGE_KEY);
    setUsers(INITIAL_DEMO_USERS);
    setSurplusItems(INITIAL_SURPLUS_ITEMS);
    setRecipients(INITIAL_RECIPIENTS);
    setRecoveryPartners(INITIAL_RECOVERY_PARTNERS);
    setNotifications(INITIAL_NOTIFICATIONS);
    setHistory(INITIAL_ACTIVITY_HISTORY);
    setSelectedSurplusId(INITIAL_SURPLUS_ITEMS[0].id);
    setActiveTrackingId(INITIAL_SURPLUS_ITEMS[0].id);
    setCurrentRole('provider');
    setCurrentPage('provider');

    addNotification({
      type: 'info',
      title: 'Demo State Reset',
      message: 'All mock metrics, surplus listings, and histories have been restored to defaults.',
      time: 'Just now'
    });
  };

  // Global Impact Summary
  const mealsRedistributed = history
    .filter(h => h.type !== 'Recovery')
    .reduce((acc, h) => acc + (h.quantityServings || 0), 0) + 2450;

  const kgWastePrevented = history
    .reduce((acc, h) => acc + (h.quantityKg || 0), 0) + 640;

  const kgRecovered = history
    .filter(h => h.type === 'Recovery')
    .reduce((acc, h) => acc + (h.quantityKg || 0), 0) + 1850;

  const environmentalMetrics = calculateEnvironmentalImpact(mealsRedistributed, kgWastePrevented, kgRecovered);
  const currentTierInfo = getImpactTier(currentUser?.impactScore || 780);

  const value = {
    currentPage,
    currentRole,
    currentUser,
    users,
    surplusItems,
    recipients,
    recoveryPartners,
    notifications,
    history,
    selectedSurplusId,
    activeSurplusItem,
    activeTrackingId,
    activeTrackingItem,
    isDemoSwitcherOpen,
    isNotificationOpen,
    isScenarioModalOpen,
    mealsRedistributed,
    kgWastePrevented,
    kgRecovered,
    environmentalMetrics,
    currentTierInfo,
    unreadNotifCount: notifications.filter(n => n.unread).length,
    // Actions
    setCurrentPage,
    setCurrentRole,
    setIsDemoSwitcherOpen,
    setIsNotificationOpen,
    setIsScenarioModalOpen,
    setSelectedSurplusId,
    setActiveTrackingId,
    navigate,
    switchRole,
    createSurplusListing,
    confirmMatch,
    advanceTrackingStage,
    updateNgoCapacity,
    awardImpactPoints,
    addNotification,
    markNotificationsRead,
    resetDemoData,
    triggerCelebration
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
