
    const { useState, useEffect, useContext, createContext } = React;

    // --- 1. CONSTANTS & INITIAL DATA ---
    const STORAGE_KEY = 'rescuebite_platform_v3';
    const DISCLAIMER_TEXT = "Final food safety responsibility remains with verified organizations and applicable food safety guidelines. RescueBite provides prototype decision support and does not independently guarantee food safety.";

    // Organizations / Users
    const INITIAL_USERS = {
      provider: {
        id: 'usr_provider_1',
        role: 'provider',
        roleLabel: 'Food Provider',
        name: 'Green Spoon Restaurant',
        tagline: 'Farm-to-Table Gourmet & Banquet Kitchen',
        contactPerson: 'Chef Aarav Sharma',
        address: '14 Indiranagar 100ft Road, Bengaluru',
        phone: '+91 98450 12345',
        fssaiNumber: '21523098000142',
        avatar: '🍽️',
        impactScore: 840,
        tier: 'Gold',
        plan: 'Free Trial',
        trialDaysUsed: 42,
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
        fssaiNumber: '11221003000876',
        avatar: '🤝',
        impactScore: 1220,
        tier: 'Green Food Champion',
        totalCapacity: 200,
        currentCapacity: 120,
        dietPreference: 'All (Veg & Non-Veg)',
      },
      recovery: {
        id: 'usr_recovery_1',
        role: 'recovery',
        roleLabel: 'Recovery Partner',
        name: 'EcoCycle Recovery',
        tagline: 'Industrial Composting & Biogas Energy Plants',
        contactPerson: 'Vikram Joshi (Operations Lead)',
        address: 'Plot 42 Peenya Industrial Area, Bengaluru',
        phone: '+91 97110 88990',
        avatar: '♻️',
        impactScore: 980,
        tier: 'Gold',
        dailyProcessingKg: 2500,
      },
      event: {
        id: 'usr_event_1',
        role: 'event',
        roleLabel: 'Event & Wedding Caterer',
        name: 'Grand Celebration Events',
        tagline: 'Luxury Banquets & Conventions',
        contactPerson: 'Sunita Reddy',
        address: 'Palace Grounds Banquet 3, Bengaluru',
        phone: '+91 99800 77665',
        avatar: '🎉',
        impactScore: 610,
        tier: 'Silver',
      },
      admin: {
        id: 'usr_admin_1',
        role: 'admin',
        roleLabel: 'Platform Administrator',
        name: 'RescueBite Governance Admin',
        tagline: 'Trust, Safety & Compliance Desk',
        contactPerson: 'Admin Desk',
        address: 'Tech Hub Bangalore',
        phone: '+91 80 4000 1000',
        avatar: '👨‍💼',
        impactScore: 9999,
        tier: 'Green Food Champion'
      }
    };

    // Smart NGO Matches (with distance, ETA, requirements, capacity)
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
        scoreFactors: { distance: 30, urgency: 25, capacity: 20, pickup: 15, diet: 10 },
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
        scoreFactors: { distance: 26, urgency: 24, capacity: 18, pickup: 12, diet: 8 },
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
        scoreFactors: { distance: 22, urgency: 22, capacity: 16, pickup: 12, diet: 10 },
        reasons: [
          'Verified night shelter (4.5 km away)',
          'Intake capacity for 35 meals',
          'Self-organized pickup available'
        ]
      }
    ];

    // Dedicated Composting & Biogas Partners (for Red/Expired/Organic Waste)
    const RECOVERY_PARTNERS = [
      {
        id: 'rec_compost_1',
        type: 'Composting',
        badge: '🌱 Aerobic Composting',
        name: 'EcoCycle Industrial Composting Facility',
        address: 'Peenya Industrial Area (4.3 km away)',
        distanceKm: 4.3,
        etaMinutes: 35,
        capacityKgDay: 2000,
        acceptedFeedstock: 'Cooked food scraps, fruit/vegetable peels, expired bakery, coffee grounds',
        segregationRequirement: 'Min. 75% Segregation Quality Score',
        vehicleType: 'EV Organic Bin Collection Truck',
        economicModel: {
          ratePerKg: '₹2.00 / kg',
          estimatedCredit: '₹95 - ₹98 credited to restaurant account',
          platformFee: '₹2 - ₹5 service fee'
        },
        reasons: [
          'Fastest collection response (35 mins ETA)',
          'Converted into Grade-1 organic agricultural compost',
          '98% direct credit rebate to your food business'
        ]
      },
      {
        id: 'rec_biogas_1',
        type: 'Biogas',
        badge: '⚡ Clean Biogas & Energy',
        name: 'BioFuel Renewable Solutions (Methanation Plant)',
        address: 'Whitefield Agri-Industrial Zone (6.8 km away)',
        distanceKm: 6.8,
        etaMinutes: 45,
        capacityKgDay: 3500,
        acceptedFeedstock: 'High-starch cooked waste, curries, oily gravies, stale rice & bread',
        segregationRequirement: 'Min. 60% Segregation Quality Score',
        vehicleType: 'High-Capacity Bio-Tanker',
        economicModel: {
          ratePerKg: '₹2.80 / kg',
          estimatedCredit: '₹135 - ₹140 credited for 50 kg batch',
          platformFee: '₹4 service fee'
        },
        reasons: [
          'High calorific feedstock conversion into renewable methane electricity',
          'Accepts oily gravies & heavy cooked starch without issues',
          'Direct carbon offset credit certificate issued'
        ]
      },
      {
        id: 'rec_compost_2',
        type: 'Composting',
        badge: '🪱 Vermicompost Agro',
        name: 'GreenLoop Community Soil Labs',
        address: 'Sarjapur Eco Corridor (8.2 km away)',
        distanceKm: 8.2,
        etaMinutes: 50,
        capacityKgDay: 1200,
        acceptedFeedstock: 'Raw kitchen vegetable trimmings, fruit peels, spent tea',
        segregationRequirement: 'Min. 85% Segregation Quality Score',
        vehicleType: 'Compact Eco Van',
        economicModel: {
          ratePerKg: '₹2.20 / kg',
          estimatedCredit: '₹105 credit per 50 kg',
          platformFee: '₹3 service fee'
        },
        reasons: [
          'Specialized in raw fruit & vegetable prep scraps',
          'Produces organic vermicompost for urban farms'
        ]
      }
    ];

    // Historical Prediction Training Dataset
    const INITIAL_HISTORICAL_DATA = [
      { id: 'h1', date: '2026-08-25', day: 'Tuesday', weather: 'Sunny', reservations: 18, prepared: 480, sold: 430, waste: 50, overprodRate: '10.4%' },
      { id: 'h2', date: '2026-08-24', day: 'Monday', weather: 'Rainy', reservations: 12, prepared: 450, sold: 370, waste: 80, overprodRate: '17.7%' },
      { id: 'h3', date: '2026-08-23', day: 'Sunday', weather: 'Sunny (Peak)', reservations: 42, prepared: 620, sold: 610, waste: 10, overprodRate: '1.6%' },
      { id: 'h4', date: '2026-08-22', day: 'Saturday', weather: 'Sunny', reservations: 38, prepared: 580, sold: 560, waste: 20, overprodRate: '3.4%' },
      { id: 'h5', date: '2026-08-21', day: 'Friday', weather: 'Overcast', reservations: 28, prepared: 530, sold: 490, waste: 40, overprodRate: '7.5%' },
      { id: 'h6', date: '2026-08-20', day: 'Thursday', weather: 'Sunny', reservations: 20, prepared: 490, sold: 440, waste: 50, overprodRate: '10.2%' },
      { id: 'h7', date: '2026-08-19', day: 'Wednesday', weather: 'Rainy', reservations: 14, prepared: 500, sold: 430, waste: 70, overprodRate: '14.0%' }
    ];

    // Initial Surplus Items
    const INITIAL_SURPLUS = [
      {
        id: 'srp_001',
        foodName: 'Vegetable Dum Biryani with Raita',
        foodCategory: 'Cooked Meal',
        foodType: 'Veg',
        quantityServings: 80,
        quantityKg: 32,
        prepTime: 'Today, 11:30 AM (45 mins ago)',
        timeElapsedMins: 45,
        storageCondition: 'Hot Holding (>60°C)',
        packaging: 'Food-grade Foil Covered',
        minutesRemaining: 135,
        status: 'GREEN',
        classificationTitle: 'READY FOR REDISTRIBUTION',
        providerName: 'Green Spoon Restaurant',
        matchStatus: 'Classified',
        assignedRecipient: 'Hope Food Foundation',
        trackingStage: 2,
        dietaryTags: ['Vegetarian', 'Nut-Free', 'Gluten-Contain'],
        storageTemp: '65°C Insulated'
      },
      {
        id: 'srp_002',
        foodName: 'Paneer Tikka Kathi Rolls',
        foodCategory: 'Cooked Meal',
        foodType: 'Veg',
        quantityServings: 50,
        quantityKg: 18,
        prepTime: 'Today, 10:45 AM (90 mins ago)',
        timeElapsedMins: 90,
        storageCondition: 'Ambient Room Temp (25°C)',
        packaging: 'Airtight Sealed Foil',
        minutesRemaining: 42,
        status: 'YELLOW',
        classificationTitle: 'URGENT REDISTRIBUTION',
        providerName: 'Campus Bites Canteen',
        matchStatus: 'Matching',
        assignedRecipient: 'Hope Food Foundation',
        trackingStage: 4,
        dietaryTags: ['Vegetarian', 'Dairy'],
        storageTemp: '24°C Room'
      },
      {
        id: 'srp_003',
        foodName: 'Organic Kitchen Prep Trimmings & Peels',
        foodCategory: 'Raw/Organic Waste',
        foodType: 'Veg',
        quantityServings: 0,
        quantityKg: 50,
        prepTime: 'Morning Batch (09:00 AM)',
        timeElapsedMins: 180,
        storageCondition: 'Designated Organic Bin',
        packaging: 'Covered Food-grade Bins',
        minutesRemaining: 0,
        status: 'RED',
        classificationTitle: 'ROUTE TO RECOVERY',
        providerName: 'Green Spoon Restaurant',
        matchStatus: 'Recovery Assigned',
        assignedRecipient: 'EcoCycle Industrial Composting',
        trackingStage: 4,
        segregationScore: 92,
        dietaryTags: ['100% Biodegradable', 'No Plastic'],
        storageTemp: 'Ambient Clean Bin'
      }
    ];

    const INITIAL_NOTIFICATIONS = [
      { id: 'n1', type: 'urgent', title: 'Urgent Redistribution Alert', message: 'Only 42 minutes left to redistribute 50 meals of Paneer Tikka Rolls.', time: '5 mins ago', unread: true },
      { id: 'n2', type: 'success', title: 'Delivery Confirmed', message: 'Your 60 lunch meals were handed over to Hope Food Foundation.', time: '2 hours ago', unread: true },
      { id: 'n3', type: 'recovery', title: 'Recovery Accepted', message: 'EcoCycle scheduled pickup for 50 kg organic scraps (Compost route).', time: '3 hours ago', unread: false },
      { id: 'n4', type: 'prevention', title: 'AI Demand Forecast', message: 'Overcast afternoon predicted. Recommended dinner prep: 400-440 meals.', time: '6 hours ago', unread: false },
      { id: 'n5', type: 'billing', title: 'Free Trial Status', message: '18 Days remaining in your 60-Day Full Platform Free Trial.', time: '1 day ago', unread: false }
    ];

    // --- 2. GLOBAL CONTEXT PROVIDER ---
    const AppContext = createContext();

    function AppProvider({ children }) {
      const [currentPage, setCurrentPage] = useState('landing');
      const [currentRole, setCurrentRole] = useState('provider');
      const [users, setUsers] = useState(INITIAL_USERS);
      const [surplusItems, setSurplusItems] = useState(INITIAL_SURPLUS);
      const [recipients, setRecipients] = useState(INITIAL_RECIPIENTS);
      const [historyData, setHistoryData] = useState(INITIAL_HISTORICAL_DATA);
      const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);
      const [selectedSurplusId, setSelectedSurplusId] = useState('srp_001');
      const [activeTrackingId, setActiveTrackingId] = useState('srp_001');
      
      const [isDemoSwitcherOpen, setIsDemoSwitcherOpen] = useState(false);
      const [isNotificationOpen, setIsNotificationOpen] = useState(false);
      const [isScenarioModalOpen, setIsScenarioModalOpen] = useState(false);
      const [isPricingModalOpen, setIsPricingModalOpen] = useState(false);

      // Load saved state
      useEffect(() => {
        try {
          const saved = localStorage.getItem(STORAGE_KEY);
          if (saved) {
            const p = JSON.parse(saved);
            if (p.currentPage) setCurrentPage(p.currentPage);
            if (p.currentRole) setCurrentRole(p.currentRole);
            if (p.surplusItems) setSurplusItems(p.surplusItems);
            if (p.users) setUsers(p.users);
            if (p.historyData) setHistoryData(p.historyData);
          }
        } catch(e){}
      }, []);

      // Auto-save
      useEffect(() => {
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify({
            currentPage, currentRole, surplusItems, users, historyData
          }));
        } catch(e){}
      }, [currentPage, currentRole, surplusItems, users, historyData]);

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
        else if (role === 'ngo') setCurrentPage('ngo');
        else if (role === 'recovery') setCurrentPage('recovery');
        else if (role === 'event') setCurrentPage('event');
        else if (role === 'admin') setCurrentPage('admin');
        else setCurrentPage('landing');
      };

      const triggerConfetti = () => {
        try {
          if (window.confetti) {
            window.confetti({ particleCount: 80, spread: 70, origin: { y: 0.6 }, colors: ['#16a34a', '#22c55e', '#f59e0b', '#064e3b'] });
          }
        } catch(e){}
      };

      // Add a past training record to prediction model
      const addHistoricalRecord = (record) => {
        const newEntry = {
          id: `h_${Date.now()}`,
          date: record.date || new Date().toISOString().slice(0, 10),
          day: record.day || 'Today',
          weather: record.weather || 'Sunny',
          reservations: parseInt(record.reservations, 10) || 20,
          prepared: parseInt(record.prepared, 10) || 500,
          sold: parseInt(record.sold, 10) || 440,
          waste: Math.max(0, (parseInt(record.prepared, 10) || 500) - (parseInt(record.sold, 10) || 440)),
          overprodRate: `${(((parseInt(record.prepared, 10) - parseInt(record.sold, 10)) / parseInt(record.prepared, 10)) * 100).toFixed(1)}%`
        };
        setHistoryData(prev => [newEntry, ...prev]);
        awardImpact(20, 'Historical Kitchen Data Contribution');
        triggerConfetti();
      };

      // Add new surplus with safety computation
      const addSurplusListing = (data) => {
        let status = 'GREEN';
        let title = 'READY FOR REDISTRIBUTION';
        if (data.foodCategory === 'Raw/Organic Waste' || data.isExpired || data.minutesRemaining <= 0) {
          status = 'RED';
          title = 'ROUTE TO RECOVERY';
        } else if (data.minutesRemaining <= 60) {
          status = 'YELLOW';
          title = 'URGENT REDISTRIBUTION';
        }

        const newItem = {
          id: `srp_${Date.now().toString().slice(-4)}`,
          ...data,
          status,
          classificationTitle: title,
          providerName: currentUser.name,
          matchStatus: 'Classified',
          assignedRecipient: null,
          trackingStage: 2
        };

        setSurplusItems(prev => [newItem, ...prev]);
        setSelectedSurplusId(newItem.id);
        setActiveTrackingId(newItem.id);

        awardImpact(20, 'Rapid Surplus Food Reporting');
        navigate('matching');
        return newItem;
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
        awardImpact(30, `Matched with ${details.recipientName}`);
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
          awardImpact(30, 'Delivery Completed');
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

      const awardImpact = (points, reason) => {
        setUsers(prev => {
          const u = prev[currentRole] || prev.provider;
          const newScore = (u.impactScore || 0) + points;
          let tier = 'Bronze';
          if (newScore >= 1200) tier = 'Green Food Champion';
          else if (newScore >= 700) tier = 'Gold';
          else if (newScore >= 300) tier = 'Silver';
          return {
            ...prev,
            [currentRole]: { ...u, impactScore: newScore, tier }
          };
        });
      };

      const upgradeToProPlan = () => {
        setUsers(prev => ({
          ...prev,
          provider: {
            ...prev.provider,
            plan: 'Pro Plan (₹299/mo)',
            trialDaysUsed: 60
          }
        }));
        triggerConfetti();
        setIsPricingModalOpen(false);
      };

      const resetDemo = () => {
        localStorage.removeItem(STORAGE_KEY);
        setUsers(INITIAL_USERS);
        setSurplusItems(INITIAL_SURPLUS);
        setRecipients(INITIAL_RECIPIENTS);
        setHistoryData(INITIAL_HISTORICAL_DATA);
        setNotifications(INITIAL_NOTIFICATIONS);
        setSelectedSurplusId('srp_001');
        setActiveTrackingId('srp_001');
        setCurrentRole('provider');
        setCurrentPage('provider');
      };

      return (
        <AppContext.Provider value={{
          currentPage, currentRole, currentUser, users, surplusItems, recipients, historyData, notifications,
          selectedSurplusId, activeSurplusItem, activeTrackingId, activeTrackingItem,
          isDemoSwitcherOpen, isNotificationOpen, isScenarioModalOpen, isPricingModalOpen,
          setIsDemoSwitcherOpen, setIsNotificationOpen, setIsScenarioModalOpen, setIsPricingModalOpen,
          navigate, switchRole, addHistoricalRecord, addSurplusListing, confirmMatch, advanceStage,
          updateCapacity, awardImpact, upgradeToProPlan, resetDemo, triggerConfetti, setSelectedSurplusId, setActiveTrackingId
        }}>
          {children}
        </AppContext.Provider>
      );
    }

    function useApp() {
      return useContext(AppContext);
    }

    // --- 3. COMPONENTS ---

    // Top Navigation
    function Navbar() {
      const { currentPage, currentRole, currentUser, setIsDemoSwitcherOpen, setIsNotificationOpen, setIsScenarioModalOpen, setIsPricingModalOpen, navigate, resetDemo } = useApp();
      const [mobileOpen, setMobileOpen] = useState(false);

      return (
        <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-xs">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              
              {/* Logo & Brand */}
              <div className="flex items-center gap-4">
                <button onClick={() => navigate('landing')} className="flex items-center gap-2.5 group text-left">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-600 to-emerald-800 flex items-center justify-center text-white font-black text-xl shadow-md group-hover:scale-105 transition-transform">
                    🌱
                  </div>
                  <div>
                    <span className="text-xl font-extrabold tracking-tight text-slate-900">
                      Rescue<span className="text-emerald-600">Bite</span>
                    </span>
                    <span className="hidden sm:block text-[10px] font-bold text-slate-400 uppercase tracking-widest -mt-1">
                      Circular Food Platform
                    </span>
                  </div>
                </button>

                {currentPage !== 'landing' && (
                  <button
                    onClick={() => setIsDemoSwitcherOpen(true)}
                    className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-800 border border-emerald-200"
                  >
                    <span>{currentUser.avatar}</span>
                    <span>{currentUser.name}</span>
                    <span className="text-[10px] text-emerald-600 opacity-60">▼</span>
                  </button>
                )}
              </div>

              {/* Freemium Trial Pill */}
              <div className="hidden xl:flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 border border-slate-200 text-xs">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                <span className="font-bold text-slate-700">Day 42 of 60 Free Trial</span>
                <button onClick={() => setIsPricingModalOpen(true)} className="text-[11px] font-extrabold text-emerald-700 hover:text-emerald-800 underline ml-1">
                  Pro Plan (₹299/mo)
                </button>
              </div>

              {/* Center Navigation Links */}
              <nav className="hidden lg:flex items-center gap-1">
                {currentPage === 'landing' ? (
                  <>
                    <button onClick={() => navigate('landing')} className="px-3 py-1.5 text-xs font-bold text-slate-700 hover:text-emerald-600 rounded-lg hover:bg-slate-50 transition">Home</button>
                    <a href="#how-it-works" className="px-3 py-1.5 text-xs font-bold text-slate-700 hover:text-emerald-600 rounded-lg hover:bg-slate-50 transition">How It Works</a>
                    <button onClick={() => navigate('prediction')} className="px-3 py-1.5 text-xs font-bold text-slate-700 hover:text-emerald-600 rounded-lg hover:bg-slate-50 transition">🔮 AI Prediction Hub</button>
                    <button onClick={() => navigate('ngo', 'ngo')} className="px-3 py-1.5 text-xs font-bold text-slate-700 hover:text-emerald-600 rounded-lg hover:bg-slate-50 transition">Find Food</button>
                    <button onClick={() => navigate('impact')} className="px-3 py-1.5 text-xs font-bold text-slate-700 hover:text-emerald-600 rounded-lg hover:bg-slate-50 transition">Impact</button>
                  </>
                ) : (
                  <div className="flex items-center gap-1.5">
                    <button onClick={() => navigate('provider', 'provider')} className={`px-3 py-1.5 text-xs font-bold rounded-lg transition ${currentRole === 'provider' && currentPage === 'provider' ? 'bg-emerald-50 text-emerald-800 border border-emerald-200' : 'text-slate-600 hover:bg-slate-100'}`}>🍽️ Provider</button>
                    <button onClick={() => navigate('prediction')} className={`px-3 py-1.5 text-xs font-bold rounded-lg transition ${currentPage === 'prediction' ? 'bg-purple-50 text-purple-800 border border-purple-200' : 'text-slate-600 hover:bg-slate-100'}`}>🔮 Prediction Hub</button>
                    <button onClick={() => navigate('ngo', 'ngo')} className={`px-3 py-1.5 text-xs font-bold rounded-lg transition ${currentRole === 'ngo' ? 'bg-blue-50 text-blue-800 border border-blue-200' : 'text-slate-600 hover:bg-slate-100'}`}>🤝 NGO Hub</button>
                    <button onClick={() => navigate('recovery', 'recovery')} className={`px-3 py-1.5 text-xs font-bold rounded-lg transition ${currentRole === 'recovery' ? 'bg-amber-50 text-amber-800 border border-amber-200' : 'text-slate-600 hover:bg-slate-100'}`}>♻️ Recovery</button>
                  </div>
                )}
              </nav>

              {/* Action Buttons */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setIsPricingModalOpen(true)}
                  className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-amber-50 text-amber-800 border border-amber-300 text-xs font-bold hover:bg-amber-100 transition shadow-2xs"
                >
                  <span>₹299/mo Pro</span>
                </button>

                <button
                  onClick={() => setIsScenarioModalOpen(true)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-300 text-xs font-extrabold hover:bg-emerald-100 transition shadow-2xs"
                >
                  <span className="animate-pulse">▶</span>
                  <span className="hidden sm:inline">Scenarios</span>
                </button>

                <button
                  onClick={() => setIsDemoSwitcherOpen(true)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition shadow-xs"
                >
                  <span>Switch User</span>
                </button>

                <button
                  onClick={() => setIsNotificationOpen(prev => !prev)}
                  className="relative p-2 rounded-xl text-slate-600 hover:bg-slate-100 transition"
                  title="Notifications"
                >
                  🔔
                  <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-amber-500 rounded-full"></span>
                </button>

                {currentPage === 'landing' ? (
                  <button
                    onClick={() => navigate('onboarding')}
                    className="hidden sm:inline-flex items-center px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold shadow-md shadow-emerald-600/20 transition hover:scale-105"
                  >
                    Join Free
                  </button>
                ) : (
                  <button
                    onClick={() => navigate('add-surplus')}
                    className="inline-flex items-center px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold shadow-md shadow-emerald-600/20 transition hover:scale-105"
                  >
                    + Add Surplus
                  </button>
                )}

                <button onClick={() => setMobileOpen(prev => !prev)} className="lg:hidden p-2 text-slate-600">
                  ☰
                </button>
              </div>
            </div>

            {/* Mobile Dropdown */}
            {mobileOpen && (
              <div className="lg:hidden py-3 border-t border-slate-100 space-y-1.5 animate-in fade-in">
                <button onClick={() => { navigate('landing'); setMobileOpen(false); }} className="w-full text-left px-3 py-2 text-xs font-bold text-slate-700 hover:bg-slate-100 rounded-lg">🏠 Home</button>
                <button onClick={() => { navigate('prediction'); setMobileOpen(false); }} className="w-full text-left px-3 py-2 text-xs font-bold text-purple-700 hover:bg-purple-50 rounded-lg">🔮 AI Demand Prediction Hub</button>
                <button onClick={() => { navigate('provider', 'provider'); setMobileOpen(false); }} className="w-full text-left px-3 py-2 text-xs font-bold text-slate-700 hover:bg-slate-100 rounded-lg">🍽️ Food Provider (Green Spoon)</button>
                <button onClick={() => { navigate('ngo', 'ngo'); setMobileOpen(false); }} className="w-full text-left px-3 py-2 text-xs font-bold text-slate-700 hover:bg-slate-100 rounded-lg">🤝 NGO Food Rescue (Hope Food)</button>
                <button onClick={() => { navigate('recovery', 'recovery'); setMobileOpen(false); }} className="w-full text-left px-3 py-2 text-xs font-bold text-slate-700 hover:bg-slate-100 rounded-lg">♻️ Recovery Partner (EcoCycle)</button>
                <button onClick={() => { navigate('event', 'event'); setMobileOpen(false); }} className="w-full text-left px-3 py-2 text-xs font-bold text-slate-700 hover:bg-slate-100 rounded-lg">🎉 Event & Banquet Mode</button>
                <button onClick={() => { navigate('impact'); setMobileOpen(false); }} className="w-full text-left px-3 py-2 text-xs font-bold text-slate-700 hover:bg-slate-100 rounded-lg">📊 Monthly Impact Details</button>
                <button onClick={() => { setIsPricingModalOpen(true); setMobileOpen(false); }} className="w-full text-left px-3 py-2 text-xs font-bold text-amber-700 hover:bg-amber-50 rounded-lg">⭐ Freemium Pro Plan (₹299/mo)</button>
                <button onClick={() => { resetDemo(); setMobileOpen(false); }} className="w-full text-left px-3 py-2 text-xs font-bold text-rose-600 hover:bg-rose-50 rounded-lg">🔄 Reset Demo Data</button>
              </div>
            )}
          </div>
        </header>
      );
    }

    // Sidebar
    function Sidebar() {
      const { currentPage, currentRole, currentUser, navigate, resetDemo, setIsDemoSwitcherOpen, setIsPricingModalOpen } = useApp();

      const navByRole = {
        provider: [
          { id: 'provider', label: 'Dashboard', icon: '📊' },
          { id: 'prediction', label: 'Prediction Hub', icon: '🔮', badge: 'AI' },
          { id: 'add-surplus', label: 'Add Surplus', icon: '🍱', badge: 'Fast' },
          { id: 'matching', label: 'Match Recipient', icon: '🤝' },
          { id: 'tracking', label: 'Live Tracking', icon: '🚚' },
          { id: 'impact', label: 'Monthly Impact', icon: '🌱' },
          { id: 'reports', label: 'CSR & Tax Audit', icon: '📑' }
        ],
        ngo: [
          { id: 'ngo', label: 'Available Food', icon: '🍱', badge: 'Live' },
          { id: 'tracking', label: 'Pickup Tracking', icon: '🚚' },
          { id: 'impact', label: 'Rescue Impact', icon: '🌱' },
          { id: 'reports', label: 'Audit Records', icon: '📑' }
        ],
        recovery: [
          { id: 'recovery', label: 'Recovery Requests', icon: '♻️', badge: 'Active' },
          { id: 'tracking', label: 'Collection Fleet', icon: '🚚' },
          { id: 'impact', label: 'Circular Value', icon: '🌱' },
          { id: 'reports', label: 'Compliance Reports', icon: '📑' }
        ],
        event: [
          { id: 'event', label: 'Event Surplus Monitor', icon: '🎉', badge: 'Monitor' },
          { id: 'prediction', label: 'Demand Forecast', icon: '🔮' },
          { id: 'add-surplus', label: 'Report Surplus', icon: '🍱' },
          { id: 'matching', label: 'Early Matching', icon: '🤝' },
          { id: 'tracking', label: 'Live Tracking', icon: '🚚' },
          { id: 'impact', label: 'Event Impact', icon: '🌱' }
        ],
        admin: [
          { id: 'admin', label: 'Governance Desk', icon: '👨‍💼', badge: 'Master' },
          { id: 'prediction', label: 'Global Forecasts', icon: '🔮' },
          { id: 'provider', label: 'Provider View', icon: '🍽️' },
          { id: 'ngo', label: 'NGO Network', icon: '🤝' },
          { id: 'recovery', label: 'Recovery Desk', icon: '♻️' },
          { id: 'impact', label: 'Ecosystem Analytics', icon: '📊' },
          { id: 'reports', label: 'Global Audit Logs', icon: '📑' }
        ]
      };

      const links = navByRole[currentRole] || navByRole.provider;

      return (
        <aside className="w-64 shrink-0 hidden md:flex flex-col justify-between bg-white border-r border-slate-200 min-h-[calc(100vh-4rem)] p-4 shadow-xs">
          <div>
            {/* Org Card */}
            <div className="p-3.5 mb-4 rounded-2xl bg-slate-50 border border-slate-200">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-xl shadow-2xs">
                  {currentUser.avatar}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-xs font-bold text-slate-900 truncate leading-tight">{currentUser.name}</h3>
                  <p className="text-[10px] font-semibold text-emerald-700 truncate mt-0.5">{currentUser.roleLabel}</p>
                </div>
              </div>

              {/* Freemium Pill */}
              <div className="mt-2.5 p-2 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-between text-[10px]">
                <span className="font-bold text-amber-900">Trial: Day 42/60</span>
                <button onClick={() => setIsPricingModalOpen(true)} className="font-extrabold text-amber-700 underline">
                  ₹299/mo Pro
                </button>
              </div>
            </div>

            {/* Links */}
            <nav className="space-y-1">
              <span className="px-3 pb-2 text-[10px] font-extrabold uppercase tracking-wider text-slate-400 block">Workspace</span>
              {links.map(l => {
                const active = currentPage === l.id;
                return (
                  <button
                    key={l.id}
                    onClick={() => navigate(l.id)}
                    className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-bold transition ${
                      active ? 'bg-emerald-600 text-white shadow-sm shadow-emerald-600/20' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <span>{l.icon}</span>
                      <span>{l.label}</span>
                    </div>
                    {l.badge && (
                      <span className={`text-[9px] font-extrabold px-1.5 py-0.5 rounded-md ${active ? 'bg-emerald-700 text-white' : 'bg-slate-100 text-slate-600'}`}>
                        {l.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Impact Mini Meter */}
          <div className="pt-4 border-t border-slate-100 space-y-3">
            <div onClick={() => navigate('impact')} className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 hover:bg-emerald-100 transition cursor-pointer">
              <div className="flex justify-between text-xs font-extrabold mb-1 text-emerald-900">
                <span>🌱 {currentUser.tier}</span>
                <span className="text-emerald-700">{currentUser.impactScore} pts</span>
              </div>
              <div className="w-full h-1.5 bg-emerald-200 rounded-full overflow-hidden">
                <div className="h-full bg-emerald-600 rounded-full" style={{ width: '80%' }}></div>
              </div>
              <p className="text-[9px] text-emerald-800 mt-1 font-semibold text-center">+50 for prevention • +30 redistribution</p>
            </div>

            <button onClick={resetDemo} className="w-full text-center text-[10px] font-bold text-slate-400 hover:text-rose-600 transition">
              🔄 Reset Demo State
            </button>
          </div>
        </aside>
      );
    }

    // Dynamic Countdown Clock Component
    function CountdownClock({ initialMinutes = 135 }) {
      const [seconds, setSeconds] = useState(initialMinutes * 60);

      useEffect(() => {
        setSeconds(initialMinutes * 60);
      }, [initialMinutes]);

      useEffect(() => {
        const t = setInterval(() => setSeconds(s => (s > 0 ? s - 1 : 0)), 1000);
        return () => clearInterval(t);
      }, []);

      const h = Math.floor(seconds / 3600);
      const m = Math.floor((seconds % 3600) / 60);
      const s = seconds % 60;
      const pad = n => String(n).padStart(2, '0');

      const isUrgent = seconds <= 3600;
      const isCritical = seconds <= 1800;

      return (
        <div className={`p-4 rounded-2xl border-2 transition-all ${
          isCritical ? 'bg-rose-50 border-rose-300 ring-4 ring-rose-500/10' : isUrgent ? 'bg-amber-50 border-amber-300 ring-4 ring-amber-500/10' : 'bg-emerald-50 border-emerald-300 ring-4 ring-emerald-500/10'
        }`}>
          <div className="flex items-center justify-between gap-3">
            <div>
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500">Safe Consumption Deadline</span>
              <span className={`block text-xs font-bold ${isCritical ? 'text-rose-700' : isUrgent ? 'text-amber-800' : 'text-emerald-800'}`}>
                {isCritical ? '🔴 Critical (under 30 mins remaining)' : isUrgent ? '🟡 Urgent (under 1 hour Remaining)' : '🟢 Safe Redistribution Window'}
              </span>
            </div>
            <div className="font-mono text-2xl sm:text-3xl font-black bg-white px-4 py-1.5 rounded-xl border border-slate-200 shadow-2xs">
              <span className={isCritical ? 'text-rose-600' : isUrgent ? 'text-amber-600' : 'text-emerald-700'}>
                {pad(h)}:{pad(m)}:{pad(s)}
              </span>
              <span className="text-[10px] font-sans font-bold text-slate-400 ml-1">LEFT</span>
            </div>
          </div>
          <p className="text-[11px] text-slate-600 mt-2 font-medium">
            {isUrgent ? '⚠️ Urgent: Approaching safe window. Nearest available recipients are prioritized automatically.' : 'Food is securely within the safe priority redistribution threshold.'}
          </p>
        </div>
      );
    }

    // --- 4. NEW & UPDATED PAGES ---

    // PAGE 1: PREDICTION & HISTORICAL DATA HUB (Workable Previous Data Entry Page)
    function PredictionPage() {
      const { historyData, addHistoricalRecord, navigate } = useApp();
      const [showAddForm, setShowAddForm] = useState(false);

      const [newRecord, setNewRecord] = useState({
        date: new Date().toISOString().slice(0, 10),
        day: 'Wednesday',
        weather: 'Sunny',
        reservations: 24,
        prepared: 500,
        sold: 430
      });

      // Calculate live stats from historical data
      const avgPrepared = Math.round(historyData.reduce((s, h) => s + h.prepared, 0) / (historyData.length || 1));
      const avgSold = Math.round(historyData.reduce((s, h) => s + h.sold, 0) / (historyData.length || 1));
      const avgWaste = Math.round(historyData.reduce((s, h) => s + h.waste, 0) / (historyData.length || 1));
      
      // Dynamic AI recommendation for today
      const todayForecastExpected = Math.round(avgSold * 0.98 + (newRecord.weather === 'Rainy' ? -35 : 15));
      const recommendedMin = Math.round(todayForecastExpected * 0.95);
      const recommendedMax = Math.round(todayForecastExpected * 1.05);
      const estimatedOverprodIfUnchanged = Math.max(0, avgPrepared - todayForecastExpected);

      const handleSubmitRecord = (e) => {
        e.preventDefault();
        addHistoricalRecord(newRecord);
        setShowAddForm(false);
      };

      return (
        <div className="space-y-8 max-w-5xl mx-auto">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-extrabold uppercase tracking-widest text-purple-700">Demand Forecasting & Prevention</span>
                <span className="text-xs text-slate-400">• Historical Training Engine</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-black text-slate-900 mt-1">
                🔮 AI Demand Prediction & Historical Hub
              </h1>
              <p className="text-xs sm:text-sm text-slate-500 font-medium mt-0.5">
                Enter previous preparation vs sales data to calibrate machine learning forecasts and stop kitchen waste before prep starts.
              </p>
            </div>

            <button
              onClick={() => setShowAddForm(p => !p)}
              className="px-4 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-extrabold transition shadow-md shadow-purple-600/20 flex items-center gap-1.5 self-start sm:self-auto"
            >
              <span>{showAddForm ? '✕ Close Form' : '+ Enter Previous Day Data'}</span>
            </button>
          </div>

          {/* Add Historical Record Form */}
          {showAddForm && (
            <div className="bg-white rounded-3xl p-6 border-2 border-purple-300 shadow-lg animate-in fade-in duration-200 space-y-4">
              <div className="flex justify-between items-center pb-2 border-b border-slate-100">
                <h3 className="text-sm font-extrabold text-slate-900">Enter Previous Kitchen Operational Record</h3>
                <span className="text-[11px] text-purple-700 font-bold bg-purple-50 px-2 py-0.5 rounded-full">+20 Impact Score Pts</span>
              </div>

              <form onSubmit={handleSubmitRecord} className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                <div>
                  <label className="block text-[11px] font-bold text-slate-600 mb-1">Date</label>
                  <input
                    type="date"
                    value={newRecord.date}
                    onChange={e => setNewRecord({ ...newRecord, date: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs font-bold"
                    required
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-600 mb-1">Day of Week</label>
                  <select
                    value={newRecord.day}
                    onChange={e => setNewRecord({ ...newRecord, day: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs font-bold"
                  >
                    {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map(d => (
                      <option key={d} value={d}>{d}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-600 mb-1">Weather Condition</label>
                  <select
                    value={newRecord.weather}
                    onChange={e => setNewRecord({ ...newRecord, weather: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs font-bold"
                  >
                    <option value="Sunny">☀️ Sunny / Normal</option>
                    <option value="Rainy">🌧️ Rainy / Heavy Storm (-15% footfall)</option>
                    <option value="Overcast">⛅ Overcast / Mild</option>
                    <option value="Festival">🎉 Festive / Holiday Rush (+25%)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-600 mb-1">Table Bookings / Covers</label>
                  <input
                    type="number"
                    min="0"
                    value={newRecord.reservations}
                    onChange={e => setNewRecord({ ...newRecord, reservations: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs font-bold"
                    required
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-600 mb-1">Total Meals Prepared</label>
                  <input
                    type="number"
                    min="0"
                    value={newRecord.prepared}
                    onChange={e => setNewRecord({ ...newRecord, prepared: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs font-bold"
                    required
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-600 mb-1">Total Meals Sold</label>
                  <input
                    type="number"
                    min="0"
                    value={newRecord.sold}
                    onChange={e => setNewRecord({ ...newRecord, sold: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs font-bold"
                    required
                  />
                </div>

                <div className="sm:col-span-3 pt-2 flex justify-end gap-2">
                  <button type="button" onClick={() => setShowAddForm(false)} className="px-4 py-2 bg-slate-100 text-slate-700 text-xs font-bold rounded-xl">Cancel</button>
                  <button type="submit" className="px-6 py-2 bg-purple-600 hover:bg-purple-700 text-white text-xs font-extrabold rounded-xl shadow-md">Save & Retrain Model ➔</button>
                </div>
              </form>
            </div>
          )}

          {/* Live Recalculated Forecast Output Card */}
          <div className="bg-gradient-to-br from-purple-950 via-slate-900 to-slate-950 rounded-3xl p-6 sm:p-8 text-white shadow-xl space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-purple-800/60">
              <div>
                <span className="px-3 py-1 bg-purple-500/20 text-purple-300 border border-purple-500/30 text-xs font-extrabold rounded-full uppercase">
                  Calibrated Prediction Model
                </span>
                <h2 className="text-xl sm:text-2xl font-black text-white mt-1">
                  Today's AI Demand & Preparation Guide
                </h2>
              </div>
              <div className="px-3.5 py-1.5 rounded-xl bg-purple-500/30 border border-purple-400/40 text-purple-200 text-xs font-bold self-start sm:self-auto">
                Model Accuracy: 91.4%
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-4 rounded-2xl bg-white/10 border border-white/10 backdrop-blur-md">
                <span className="text-[11px] font-bold text-slate-300 uppercase">Historical Average Sold</span>
                <div className="text-3xl font-black text-white mt-1">{avgSold} meals</div>
                <p className="text-[11px] text-slate-400 mt-1">Based on past {historyData.length} recorded days</p>
              </div>

              <div className="p-4 rounded-2xl bg-emerald-500/20 border border-emerald-400/30 backdrop-blur-md">
                <span className="text-[11px] font-bold text-emerald-300 uppercase">Recommended Prep Range</span>
                <div className="text-3xl font-black text-emerald-400 mt-1">{recommendedMin} – {recommendedMax}</div>
                <p className="text-[11px] text-emerald-200 mt-1">Optimal +5% safety buffer for dinner rush</p>
              </div>

              <div className="p-4 rounded-2xl bg-amber-500/20 border border-amber-400/30 backdrop-blur-md">
                <span className="text-[11px] font-bold text-amber-300 uppercase">Prevented Overproduction</span>
                <div className="text-3xl font-black text-amber-400 mt-1">~{estimatedOverprodIfUnchanged} meals</div>
                <p className="text-[11px] text-amber-200 mt-1">Saved ~₹{estimatedOverprodIfUnchanged * 35} in raw materials</p>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-between text-xs">
              <span className="text-slate-300">💡 By sticking to <strong>{recommendedMax} meals</strong> instead of historical <strong>{avgPrepared} meals</strong>, you eliminate waste at the root!</span>
              <button onClick={() => navigate('add-surplus')} className="px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-extrabold rounded-xl transition ml-3 shrink-0">
                Log Any Remaining Surplus ➔
              </button>
            </div>
          </div>

          {/* Historical Training Records Table */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4">
            <div className="flex justify-between items-center pb-3 border-b border-slate-100">
              <h3 className="text-sm font-extrabold text-slate-900">Historical Kitchen Records ({historyData.length} Days)</h3>
              <span className="text-xs text-slate-400">Used by AI training neural heuristics</span>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-slate-200">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 text-slate-500 font-extrabold uppercase text-[10px]">
                  <tr>
                    <th className="p-3">Date & Day</th>
                    <th className="p-3">Weather</th>
                    <th className="p-3">Bookings</th>
                    <th className="p-3">Prepared</th>
                    <th className="p-3">Sold</th>
                    <th className="p-3">Surplus Waste</th>
                    <th className="p-3">Overprod Rate</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
                  {historyData.map(h => (
                    <tr key={h.id} className="hover:bg-slate-50 transition">
                      <td className="p-3 font-bold text-slate-900">{h.date} ({h.day})</td>
                      <td className="p-3">{h.weather}</td>
                      <td className="p-3 font-bold text-purple-700">{h.reservations} covers</td>
                      <td className="p-3 font-bold">{h.prepared}</td>
                      <td className="p-3 font-bold text-emerald-700">{h.sold}</td>
                      <td className="p-3 font-bold text-amber-700">{h.waste} meals</td>
                      <td className="p-3">
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${parseFloat(h.overprodRate) > 10 ? 'bg-amber-100 text-amber-800' : 'bg-emerald-100 text-emerald-800'}`}>
                          {h.overprodRate}
                        </span>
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

    // PAGE 2: EXPANDED 4-SLIDE ADD SURPLUS WIZARD (With all detailed options & slide stepper)
    function AddSurplus() {
      const { addSurplusListing, navigate } = useApp();
      const [currentSlide, setCurrentSlide] = useState(1);

      const [formData, setFormData] = useState({
        foodName: 'Vegetable Dum Biryani with Raita',
        foodCategory: 'Cooked Meal', // 'Cooked Meal' | 'Packaged Food' | 'Bakery Item' | 'Raw/Organic Waste' | 'Other'
        foodType: 'Veg', // 'Veg' | 'Non-Veg' | 'Vegan' | 'Egg'
        quantityServings: 80,
        quantityKg: 32,
        prepTimeOption: '45 mins ago',
        prepTimeExact: '11:30 AM',
        storageCondition: 'Hot Holding (>60°C)',
        packaging: 'Food-grade Foil Covered',
        consumptionDeadlineHours: 2.5,
        minutesRemaining: 150,
        isExpired: false,
        batchNumber: 'BATCH-26A',
        allergens: ['Nut-Free'],
        segregationChecklist: { noPlastic: true, noGlass: true, noMetal: true, noChemicals: true, organicSeparated: true }
      });

      // Quick food presets
      const quickPresets = [
        { name: 'Veg Dum Biryani with Raita', type: 'Veg', cat: 'Cooked Meal', servings: 80, kg: 32 },
        { name: 'Paneer Butter Masala & Rotis', type: 'Veg', cat: 'Cooked Meal', servings: 50, kg: 20 },
        { name: 'Chicken Curry & Steamed Rice', type: 'Non-Veg', cat: 'Cooked Meal', servings: 60, kg: 25 },
        { name: 'Fresh Artisan Croissants & Loaves', type: 'Veg', cat: 'Bakery Item', servings: 40, kg: 12 },
        { name: 'Organic Kitchen Prep Vegetable Scraps', type: 'Veg', cat: 'Raw/Organic Waste', servings: 0, kg: 50 }
      ];

      const applyPreset = (preset) => {
        setFormData(p => ({
          ...p,
          foodName: preset.name,
          foodType: preset.type,
          foodCategory: preset.cat,
          quantityServings: preset.servings,
          quantityKg: preset.kg,
          minutesRemaining: preset.cat === 'Raw/Organic Waste' ? 0 : 150,
          isExpired: preset.cat === 'Raw/Organic Waste'
        }));
      };

      const handleStorageChange = (storage) => {
        let mins = 150;
        if (storage === 'Hot Holding (>60°C)') mins = 240;
        else if (storage === 'Chilled Cold Room (&lt;4°C)') mins = 1440; // 24h
        else if (storage === 'Ambient Room Temp (25°C)') mins = 90;

        setFormData(p => ({ ...p, storageCondition: storage, minutesRemaining: mins }));
      };

      const handleFinish = () => {
        addSurplusListing(formData);
      };

      return (
        <div className="max-w-2xl mx-auto bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-md space-y-6">
          
          {/* Header & Step Slide Tracker */}
          <div className="flex justify-between items-center pb-4 border-b border-slate-100">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-700">Slide {currentSlide} of 4</span>
              <h2 className="text-2xl font-black text-slate-900 mt-0.5">🍱 Identify Surplus Food</h2>
            </div>
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4].map(s => (
                <div key={s} className={`w-6 h-2 rounded-full transition-all ${currentSlide >= s ? 'bg-emerald-600' : 'bg-slate-200'}`}></div>
              ))}
            </div>
          </div>

          {/* SLIDE 1: FOOD BASICS */}
          {currentSlide === 1 && (
            <div className="space-y-4 animate-in fade-in duration-150">
              <h3 className="text-sm font-extrabold text-slate-900">Slide 1: Food Details & Dietary Category</h3>

              {/* Quick Presets */}
              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">⚡ 1-Click Popular Presets:</span>
                <div className="flex flex-wrap gap-1.5">
                  {quickPresets.map(qp => (
                    <button
                      key={qp.name}
                      type="button"
                      onClick={() => applyPreset(qp)}
                      className="px-2.5 py-1 bg-slate-100 hover:bg-emerald-50 hover:text-emerald-800 text-[11px] font-bold rounded-lg transition"
                    >
                      {qp.name.split(' ')[0]} {qp.name.split(' ')[1]}
                    </button>
                  ))}
                </div>
              </div>

              {/* Food Name */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Food Item Name / Title</label>
                <input
                  type="text"
                  value={formData.foodName}
                  onChange={e => setFormData({ ...formData, foodName: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-bold"
                  placeholder="e.g. Vegetable Dum Biryani with Raita"
                  required
                />
              </div>

              {/* Dietary Badges */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Dietary Classification</label>
                <div className="grid grid-cols-4 gap-2">
                  {[
                    { id: 'Veg', label: '🥦 Veg' },
                    { id: 'Non-Veg', label: '🍗 Non-Veg' },
                    { id: 'Vegan', label: '🌱 Vegan' },
                    { id: 'Egg', label: '🥚 Egg' }
                  ].map(dt => (
                    <button
                      key={dt.id}
                      type="button"
                      onClick={() => setFormData({ ...formData, foodType: dt.id })}
                      className={`p-2.5 rounded-xl border text-xs font-extrabold transition ${formData.foodType === dt.id ? 'border-emerald-500 bg-emerald-50 text-emerald-900' : 'border-slate-200 bg-slate-50 text-slate-600'}`}
                    >
                      {dt.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Food Category */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Food Category</label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {['Cooked Meal', 'Packaged Food', 'Bakery Item', 'Raw/Organic Waste'].map(cat => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setFormData({ ...formData, foodCategory: cat, isExpired: cat === 'Raw/Organic Waste' })}
                      className={`p-2.5 rounded-xl border text-xs font-bold ${formData.foodCategory === cat ? 'border-emerald-500 bg-emerald-50 text-emerald-900 ring-2 ring-emerald-500/20' : 'border-slate-200 bg-slate-50 text-slate-600'}`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity in Servings and Kg */}
              <div className="grid grid-cols-2 gap-3 pt-1">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Quantity (Servings)</label>
                  <div className="flex items-center gap-1.5">
                    <input
                      type="number"
                      min="0"
                      value={formData.quantityServings}
                      onChange={e => setFormData({ ...formData, quantityServings: parseInt(e.target.value, 10) || 0 })}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs font-black text-center"
                    />
                    <button type="button" onClick={() => setFormData(p => ({ ...p, quantityServings: p.quantityServings + 10 }))} className="px-2.5 py-2 bg-slate-100 hover:bg-slate-200 rounded-xl text-xs font-bold">+10</button>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Weight (Kilograms)</label>
                  <div className="flex items-center gap-1.5">
                    <input
                      type="number"
                      min="0"
                      value={formData.quantityKg}
                      onChange={e => setFormData({ ...formData, quantityKg: parseInt(e.target.value, 10) || 0 })}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs font-black text-center"
                    />
                    <button type="button" onClick={() => setFormData(p => ({ ...p, quantityKg: p.quantityKg + 5 }))} className="px-2.5 py-2 bg-slate-100 hover:bg-slate-200 rounded-xl text-xs font-bold">+5kg</button>
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 flex justify-end">
                <button onClick={() => setCurrentSlide(2)} className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold shadow-md">
                  Slide 2: Preparation Timing ➔
                </button>
              </div>
            </div>
          )}

          {/* SLIDE 2: PREPARATION TIMING & SAFE CONSUMPTION DEADLINE */}
          {currentSlide === 2 && (
            <div className="space-y-5 animate-in fade-in duration-150">
              <h3 className="text-sm font-extrabold text-slate-900">Slide 2: When Prepared & Safe Consumption Window</h3>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">When was this food batch cooked / prepared?</label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { label: '30 mins ago', val: 'Today, 12:00 PM', mins: 150 },
                    { label: '1 - 2 hours ago', val: 'Today, 11:00 AM', mins: 110 },
                    { label: '3+ hours ago (Urgent)', val: 'Today, 09:30 AM', mins: 42 },
                  ].map(opt => (
                    <button
                      key={opt.label}
                      type="button"
                      onClick={() => setFormData({ ...formData, prepTimeOption: opt.label, prepTimeExact: opt.val, minutesRemaining: opt.mins })}
                      className={`p-3 rounded-xl border text-left text-xs font-bold ${formData.prepTimeOption === opt.label ? 'border-emerald-500 bg-emerald-50 text-emerald-900' : 'border-slate-200 bg-slate-50'}`}
                    >
                      <span className="block">{opt.label}</span>
                      <span className="text-[10px] text-slate-400 font-normal">{opt.val}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Live Safe Consumption Countdown Clock */}
              <div className="pt-2">
                <CountdownClock initialMinutes={formData.minutesRemaining} />
              </div>

              <div className="flex justify-between pt-3 border-t border-slate-100">
                <button onClick={() => setCurrentSlide(1)} className="px-4 py-2 bg-slate-100 text-slate-700 text-xs font-bold rounded-xl">Back</button>
                <button onClick={() => setCurrentSlide(3)} className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold rounded-xl shadow-md">
                  Slide 3: Storage & Packaging ➔
                </button>
              </div>
            </div>
          )}

          {/* SLIDE 3: STORAGE CONDITIONS & PACKAGING STATUS */}
          {currentSlide === 3 && (
            <div className="space-y-5 animate-in fade-in duration-150">
              <h3 className="text-sm font-extrabold text-slate-900">Slide 3: Storage Conditions & Packaging Integrity</h3>

              {/* Storage Condition */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Storage Condition</label>
                <div className="space-y-1.5">
                  {[
                    { id: 'Hot Holding (>60°C)', desc: 'Insulated hot cabinet (Keeps food hot & safe)' },
                    { id: 'Chilled Cold Room (&lt;4°C)', desc: 'Refrigerated cold chain (24h preservation)' },
                    { id: 'Ambient Room Temp (25°C)', desc: 'Short window (under 90 mins safe consumption)' }
                  ].map(st => (
                    <button
                      key={st.id}
                      type="button"
                      onClick={() => handleStorageChange(st.id)}
                      className={`w-full p-3 rounded-xl border text-left flex justify-between items-center transition ${formData.storageCondition === st.id ? 'border-emerald-500 bg-emerald-50 text-emerald-950 font-extrabold' : 'border-slate-200 bg-slate-50 text-slate-700'}`}
                    >
                      <div>
                        <span className="text-xs block">{st.id}</span>
                        <span className="text-[10px] text-slate-400 font-normal">{st.desc}</span>
                      </div>
                      {formData.storageCondition === st.id && <span className="text-emerald-600 font-bold">✓</span>}
                    </button>
                  ))}
                </div>
              </div>

              {/* Packaging Status */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Packaging Status</label>
                <div className="grid grid-cols-3 gap-2">
                  {['Airtight Sealed', 'Food-grade Foil Covered', 'Open Pan / Unpacked'].map(pk => (
                    <button
                      key={pk}
                      type="button"
                      onClick={() => setFormData({ ...formData, packaging: pk })}
                      className={`p-2.5 rounded-xl border text-xs font-bold ${formData.packaging === pk ? 'border-emerald-500 bg-emerald-50 text-emerald-900' : 'border-slate-200 bg-slate-50'}`}
                    >
                      {pk}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex justify-between pt-3 border-t border-slate-100">
                <button onClick={() => setCurrentSlide(2)} className="px-4 py-2 bg-slate-100 text-slate-700 text-xs font-bold rounded-xl">Back</button>
                <button onClick={() => setCurrentSlide(4)} className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold rounded-xl shadow-md">
                  Slide 4: View Smart Classification ➔
                </button>
              </div>
            </div>
          )}

          {/* SLIDE 4: INSTANT CLASSIFICATION & COMPOST/BIOGAS PARTNER SUGGESTIONS */}
          {currentSlide === 4 && (
            <div className="space-y-6 animate-in zoom-in-95 duration-200">
              <div className={`p-5 rounded-2xl border-2 ${
                formData.minutesRemaining === 0 || formData.foodCategory === 'Raw/Organic Waste'
                  ? 'bg-rose-50 border-rose-300'
                  : formData.minutesRemaining <= 60
                  ? 'bg-amber-50 border-amber-300'
                  : 'bg-emerald-50 border-emerald-300'
              }`}>
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500">Prototype Decision Result</span>
                <h3 className="text-xl font-black text-slate-900 mt-1">
                  {formData.minutesRemaining === 0 || formData.foodCategory === 'Raw/Organic Waste'
                    ? '🔴 ROUTE TO RECOVERY (Non-Edible / Organic Waste)'
                    : formData.minutesRemaining <= 60
                    ? '🟡 URGENT REDISTRIBUTION (under 45 mins)'
                    : '🟢 READY FOR SAFE REDISTRIBUTION'}
                </h3>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                  {formData.minutesRemaining === 0 || formData.foodCategory === 'Raw/Organic Waste'
                    ? 'The safe human consumption window has passed or item is raw kitchen trimmings. Below are verified Composting & Biogas energy facilities ready for pickup.'
                    : 'The food satisfies temperature and storage parameters. We will automatically rank the highest-compatibility NGO recipients nearby.'}
                </p>
              </div>

              {/* IF RED / NON-EDIBLE: DIRECTLY SUGGEST COMPOSTING & BIOGAS PARTNERS */}
              {(formData.minutesRemaining === 0 || formData.foodCategory === 'Raw/Organic Waste') && (
                <div className="space-y-3 pt-2">
                  <div className="flex justify-between items-center">
                    <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-700">
                      ♻️ Recommended Composting & Biogas Recovery Partners:
                    </h4>
                    <span className="text-[10px] font-bold text-amber-700">Organic Feedstock Value Model</span>
                  </div>

                  <div className="space-y-2.5">
                    {RECOVERY_PARTNERS.map(rp => (
                      <div key={rp.id} className="p-4 rounded-2xl bg-slate-50 border border-slate-200 hover:border-amber-400 transition space-y-2">
                        <div className="flex justify-between items-start">
                          <div>
                            <span className="px-2 py-0.5 rounded-md bg-amber-100 text-amber-900 text-[10px] font-extrabold">{rp.badge}</span>
                            <h5 className="text-xs font-extrabold text-slate-900 mt-1">{rp.name}</h5>
                            <p className="text-[11px] text-slate-500">{rp.address} • ETA: ~{rp.etaMinutes} mins</p>
                          </div>
                          <div className="text-right">
                            <span className="text-xs font-black text-emerald-700">{rp.economicModel.ratePerKg}</span>
                            <span className="block text-[9px] text-slate-400">Recovery Value</span>
                          </div>
                        </div>

                        <div className="p-2 bg-white rounded-xl text-[10px] text-slate-600 font-medium border border-slate-100 flex justify-between">
                          <span>Accepted: {rp.acceptedFeedstock.slice(0, 45)}...</span>
                          <span className="font-bold text-amber-800">{rp.vehicleType}</span>
                        </div>

                        <button
                          type="button"
                          onClick={handleFinish}
                          className="w-full py-2 bg-amber-500 hover:bg-amber-600 text-slate-950 font-extrabold text-xs rounded-xl shadow-xs transition"
                        >
                          Dispatch to {rp.type} Partner ➔
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* IF GREEN OR YELLOW: PROCEED TO SMART NGO MATCHING */}
              {formData.minutesRemaining > 0 && formData.foodCategory !== 'Raw/Organic Waste' && (
                <button
                  type="button"
                  onClick={handleFinish}
                  className="w-full py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-black shadow-md transition"
                >
                  Proceed to Smart Recipient Matching ➔
                </button>
              )}

              <div className="p-3 bg-slate-100 rounded-xl text-[10px] text-slate-500 font-medium">
                {DISCLAIMER_TEXT}
              </div>

              <button type="button" onClick={() => setCurrentSlide(3)} className="text-xs font-bold text-slate-400 hover:text-slate-600">
                ← Edit Parameters
              </button>
            </div>
          )}

        </div>
      );
    }

    // PAGE 3: SMART MATCHING (With detailed distance, ETA, food requirements, breakdown)
    function Matching() {
      const { activeSurplusItem, recipients, confirmMatch, navigate } = useApp();
      const [splitMode, setSplitMode] = useState(false);

      const isRecovery = activeSurplusItem?.status === 'RED' || activeSurplusItem?.foodCategory === 'Raw/Organic Waste';

      return (
        <div className="max-w-4xl mx-auto space-y-6">
          <div className="flex justify-between items-center">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-700">Step 3: Smart Matching</span>
              <h2 className="text-2xl font-black text-slate-900 mt-0.5">
                {isRecovery ? '♻️ Circular Recovery Partner Match' : '🤝 Smart Recipient Compatibility Matching'}
              </h2>
            </div>
            {!isRecovery && (
              <button
                onClick={() => setSplitMode(p => !p)}
                className="px-3 py-1.5 rounded-xl bg-slate-100 text-xs font-bold text-slate-700 hover:bg-slate-200"
              >
                {splitMode ? 'Single Top Match' : 'Multi-NGO Split Mode'}
              </button>
            )}
          </div>

          {/* If Non-Edible / Organic Scraps: Show Composting & Biogas Partners */}
          {isRecovery ? (
            <div className="space-y-4">
              <div className="p-4 bg-rose-50 border border-rose-300 rounded-2xl text-xs font-bold text-rose-900">
                🔴 Item classified for circular recovery. NGOs are excluded to protect human safety. Select a verified industrial composting or biogas plant below:
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {RECOVERY_PARTNERS.map(rp => (
                  <div key={rp.id} className="p-6 rounded-3xl bg-white border-2 border-amber-300 shadow-sm space-y-3 flex flex-col justify-between">
                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 text-xs font-extrabold">{rp.badge}</span>
                        <span className="text-xs font-bold text-slate-500">{rp.distanceKm} km away</span>
                      </div>
                      <h3 className="text-base font-black text-slate-900">{rp.name}</h3>
                      <p className="text-xs text-slate-500">Pickup ETA: ~{rp.etaMinutes} mins • {rp.vehicleType}</p>
                      <div className="p-3 bg-slate-50 rounded-xl text-xs space-y-1 text-slate-700">
                        <p><strong>Feedstock:</strong> {rp.acceptedFeedstock}</p>
                        <p><strong>Credit Rebate:</strong> {rp.economicModel.estimatedCredit}</p>
                      </div>
                    </div>

                    <button
                      onClick={() => confirmMatch(activeSurplusItem.id, { recipientName: rp.name, score: 98 })}
                      className="w-full py-3 bg-amber-500 hover:bg-amber-600 text-slate-950 font-extrabold text-xs rounded-xl shadow-md transition"
                    >
                      Confirm Dispatch to {rp.type} ➔
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <>
              {!splitMode ? (
                <div className="space-y-4">
                  {recipients.map((ngo, idx) => (
                    <div
                      key={ngo.id}
                      className={`p-6 rounded-3xl border-2 transition-all space-y-4 ${
                        idx === 0 ? 'bg-emerald-50/50 border-emerald-400 shadow-md ring-4 ring-emerald-500/10' : 'bg-white border-slate-200'
                      }`}
                    >
                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                        <div>
                          <div className="flex items-center gap-2">
                            {idx === 0 && <span className="px-2.5 py-0.5 rounded-full bg-emerald-600 text-white text-[10px] font-extrabold">⭐ #1 Best Match</span>}
                            <span className="text-xs font-bold text-slate-500">{ngo.category}</span>
                          </div>
                          <h3 className="text-lg font-black text-slate-900 mt-1">{ngo.name}</h3>
                          <p className="text-xs text-slate-500">{ngo.address} ({ngo.distanceKm} km away)</p>
                        </div>

                        <div className="text-left sm:text-right">
                          <div className="inline-block px-3.5 py-1.5 rounded-xl bg-emerald-100 text-emerald-900 font-mono text-base font-black border border-emerald-300">
                            {ngo.matchScore}% Match
                          </div>
                        </div>
                      </div>

                      {/* Explicit Match Factors: Distance, Pickup Time, Food Requirements, Capacity */}
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
                        <div className="p-3 bg-white rounded-xl border border-slate-200">
                          <span className="text-[10px] text-slate-400 uppercase font-bold block">📍 Distance & Route</span>
                          <span className="font-extrabold text-slate-900 block mt-0.5">{ngo.distanceKm} km</span>
                          <span className="text-[10px] text-slate-500">{ngo.trafficStatus}</span>
                        </div>

                        <div className="p-3 bg-white rounded-xl border border-slate-200">
                          <span className="text-[10px] text-slate-400 uppercase font-bold block">⚡ Pickup Arrival ETA</span>
                          <span className="font-extrabold text-emerald-700 block mt-0.5">~{ngo.estimatedPickupMinutes} mins</span>
                          <span className="text-[10px] text-emerald-600">EV Driver Dispatched</span>
                        </div>

                        <div className="p-3 bg-white rounded-xl border border-slate-200">
                          <span className="text-[10px] text-slate-400 uppercase font-bold block">👥 Receiving Capacity</span>
                          <span className="font-extrabold text-slate-900 block mt-0.5">{ngo.currentCapacity} meals</span>
                          <span className="text-[10px] text-slate-500">of {ngo.totalCapacity} total cap</span>
                        </div>

                        <div className="p-3 bg-white rounded-xl border border-slate-200">
                          <span className="text-[10px] text-slate-400 uppercase font-bold block">🍲 Food Requirements</span>
                          <span className="font-extrabold text-slate-900 block mt-0.5 truncate">{ngo.dietarySupport.join(', ')}</span>
                          <span className="text-[10px] text-slate-500">{ngo.storageAvailable}</span>
                        </div>
                      </div>

                      {/* Requirement Compliance Note */}
                      <div className="p-3 bg-white rounded-xl border border-slate-200 text-xs text-slate-600 font-medium">
                        <span className="font-bold text-slate-700">Specific Requirements:</span> {ngo.foodRequirements}
                      </div>

                      <button
                        onClick={() => confirmMatch(activeSurplusItem.id, { recipientName: ngo.name, score: ngo.matchScore })}
                        className={`w-full py-3.5 rounded-xl text-xs font-black transition shadow-md ${
                          idx === 0 ? 'bg-emerald-600 hover:bg-emerald-700 text-white' : 'bg-slate-900 hover:bg-slate-800 text-white'
                        }`}
                      >
                        Send Request & Confirm Instant Dispatch ➔
                      </button>
                    </div>
                  ))}
                </div>
              ) : (
                /* Multi-NGO Partial Split */
                <div className="p-6 rounded-3xl bg-white border-2 border-emerald-300 shadow-md space-y-4">
                  <div className="flex justify-between items-center">
                    <h3 className="text-base font-black text-slate-900">Partial Multi-NGO Distribution Split (100 Meals)</h3>
                    <span className="px-2.5 py-1 bg-emerald-100 text-emerald-800 text-xs font-extrabold rounded-lg">100% Matched 🎉</span>
                  </div>

                  <div className="space-y-2.5">
                    <div className="p-3.5 bg-slate-50 rounded-xl flex justify-between items-center text-xs font-bold">
                      <div>
                        <span>🤝 Hope Food Foundation (2.1 km)</span>
                        <span className="block text-[10px] text-slate-400">ETA: 18 mins • Veg & Non-Veg</span>
                      </div>
                      <span className="text-sm text-emerald-700 font-black">45 meals</span>
                    </div>

                    <div className="p-3.5 bg-slate-50 rounded-xl flex justify-between items-center text-xs font-bold">
                      <div>
                        <span>🤝 Community Kitchen Indiranagar (3.4 km)</span>
                        <span className="block text-[10px] text-slate-400">ETA: 24 mins • Veg Only</span>
                      </div>
                      <span className="text-sm text-emerald-700 font-black">35 meals</span>
                    </div>

                    <div className="p-3.5 bg-slate-50 rounded-xl flex justify-between items-center text-xs font-bold">
                      <div>
                        <span>🤝 Shelter Support Center (4.5 km)</span>
                        <span className="block text-[10px] text-slate-400">ETA: 30 mins • Cooked Trays</span>
                      </div>
                      <span className="text-sm text-emerald-700 font-black">20 meals</span>
                    </div>
                  </div>

                  <button
                    onClick={() => confirmMatch(activeSurplusItem.id, { recipientName: 'Multi-Partner Split (3 NGOs)', score: 96 })}
                    className="w-full py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-black shadow-md transition"
                  >
                    Accept Suggested Multi-NGO Split ➔
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      );
    }

    // PAGE 4: DETAILED MONTHLY IMPACT DASHBOARD (With complete breakdowns, categories, and monthly filters)
    function ImpactDashboard() {
      const { currentUser, navigate, triggerConfetti } = useApp();
      const [selectedMonth, setSelectedMonth] = useState('Aug 2026');

      const monthlyBreakdowns = {
        'Aug 2026': {
          mealsSaved: 500,
          costSaved: '₹17,500',
          wastePreventedKg: 220,
          co2SavedKg: 550,
          recoveredOrganicKg: 180,
          biogasYieldM3: 45,
          waterLiters: '125,000 L',
          diversionRate: '98.4%',
          categories: [
            { label: 'Cooked Rice & Biryani Meals', pct: 55, color: 'bg-emerald-500' },
            { label: 'Bakery Breads & Pastries', pct: 25, color: 'bg-teal-500' },
            { label: 'Packaged Dairy & Produce', pct: 10, color: 'bg-blue-500' },
            { label: 'Raw Prep Scraps to Biogas', pct: 10, color: 'bg-amber-500' }
          ],
          beneficiaries: [
            { name: 'Hope Food Foundation', count: '280 meals', txn: 'TXN-98210', date: 'Aug 25' },
            { name: 'Community Kitchen Indiranagar', count: '145 meals', txn: 'TXN-98209', date: 'Aug 24' },
            { name: 'EcoCycle Biogas Plant', count: '180 kg organic', txn: 'TXN-98208', date: 'Aug 23' },
            { name: 'Shelter Support Center', count: '75 meals', txn: 'TXN-98205', date: 'Aug 20' }
          ]
        },
        'Jul 2026': {
          mealsSaved: 480,
          costSaved: '₹16,800',
          wastePreventedKg: 210,
          co2SavedKg: 525,
          recoveredOrganicKg: 160,
          biogasYieldM3: 40,
          waterLiters: '120,000 L',
          diversionRate: '97.8%',
          categories: [
            { label: 'Cooked Meals', pct: 50, color: 'bg-emerald-500' },
            { label: 'Bakery & Bread', pct: 30, color: 'bg-teal-500' },
            { label: 'Packaged Produce', pct: 10, color: 'bg-blue-500' },
            { label: 'Scraps to Compost', pct: 10, color: 'bg-amber-500' }
          ],
          beneficiaries: [
            { name: 'Hope Food Foundation', count: '260 meals', txn: 'TXN-97110', date: 'Jul 28' },
            { name: 'MealShare Trust', count: '120 meals', txn: 'TXN-97105', date: 'Jul 22' },
            { name: 'GreenLoop Composting', count: '160 kg organic', txn: 'TXN-97100', date: 'Jul 18' }
          ]
        },
        'Jun 2026': {
          mealsSaved: 420,
          costSaved: '₹14,700',
          wastePreventedKg: 180,
          co2SavedKg: 450,
          recoveredOrganicKg: 140,
          biogasYieldM3: 35,
          waterLiters: '105,000 L',
          diversionRate: '96.5%',
          categories: [
            { label: 'Cooked Meals', pct: 60, color: 'bg-emerald-500' },
            { label: 'Bakery Items', pct: 20, color: 'bg-teal-500' },
            { label: 'Organic Scraps', pct: 20, color: 'bg-amber-500' }
          ],
          beneficiaries: [
            { name: 'Community Kitchen', count: '220 meals', txn: 'TXN-96050', date: 'Jun 25' },
            { name: 'Hope Food Foundation', count: '200 meals', txn: 'TXN-96045', date: 'Jun 19' }
          ]
        }
      };

      const cur = monthlyBreakdowns[selectedMonth] || monthlyBreakdowns['Aug 2026'];

      return (
        <div className="space-y-8 max-w-5xl mx-auto">
          {/* Header & Month Selector */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-700">Zero-Waste Sustainability Intelligence</span>
              <h1 className="text-2xl sm:text-3xl font-black text-slate-900 mt-1">
                Detailed Monthly Impact Dashboard 🌱
              </h1>
            </div>

            {/* Month Tabs */}
            <div className="flex items-center gap-1.5 p-1 bg-white border border-slate-200 rounded-2xl shadow-2xs self-start sm:self-auto">
              {['Aug 2026', 'Jul 2026', 'Jun 2026'].map(m => (
                <button
                  key={m}
                  onClick={() => setSelectedMonth(m)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-extrabold transition ${selectedMonth === m ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100'}`}
                >
                  {m}
                </button>
              ))}
            </div>
          </div>

          {/* 6 High-Impact Stat Tiles for Selected Month */}
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="p-5 rounded-3xl bg-white border border-slate-200 shadow-xs">
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">Total Meals Saved</span>
              <div className="text-3xl font-black text-emerald-700 mt-1">{cur.mealsSaved} meals</div>
              <p className="text-xs text-slate-500 mt-1">Preserved {cur.costSaved} in kitchen food value</p>
            </div>

            <div className="p-5 rounded-3xl bg-white border border-slate-200 shadow-xs">
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">Overproduction Prevented</span>
              <div className="text-3xl font-black text-purple-700 mt-1">{cur.wastePreventedKg} kg</div>
              <p className="text-xs text-purple-600 font-bold mt-1">+50 impact points per kitchen avoidance</p>
            </div>

            <div className="p-5 rounded-3xl bg-white border border-slate-200 shadow-xs">
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">CO2 Emissions Avoided</span>
              <div className="text-3xl font-black text-slate-900 mt-1">{cur.co2SavedKg} kg CO2e</div>
              <p className="text-xs text-slate-500 mt-1">Directly prevented landfill methane</p>
            </div>

            <div className="p-5 rounded-3xl bg-white border border-slate-200 shadow-xs">
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">Organic Converted to Biogas</span>
              <div className="text-3xl font-black text-amber-700 mt-1">{cur.recoveredOrganicKg} kg</div>
              <p className="text-xs text-amber-800 font-bold mt-1">Generated {cur.biogasYieldM3} m³ renewable energy</p>
            </div>

            <div className="p-5 rounded-3xl bg-white border border-slate-200 shadow-xs">
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">Water Footprint Preserved</span>
              <div className="text-3xl font-black text-blue-700 mt-1">{cur.waterLiters}</div>
              <p className="text-xs text-slate-500 mt-1">Agricultural water equivalent</p>
            </div>

            <div className="p-5 rounded-3xl bg-white border border-slate-200 shadow-xs">
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">Landfill Diversion Rate</span>
              <div className="text-3xl font-black text-emerald-600 mt-1">{cur.diversionRate}</div>
              <p className="text-xs text-emerald-700 font-bold mt-1">Zero-Waste Gold Standard Benchmark</p>
            </div>
          </div>

          {/* Category-Wise Redistribution Breakdown */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-4">
            <h3 className="text-sm font-extrabold text-slate-900">Category-Wise Rescue Breakdown ({selectedMonth})</h3>
            
            <div className="w-full h-4 bg-slate-100 rounded-full overflow-hidden flex">
              {cur.categories.map(c => (
                <div key={c.label} style={{ width: `${c.pct}%` }} className={`${c.color} h-full`} title={`${c.label}: ${c.pct}%`}></div>
              ))}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
              {cur.categories.map(c => (
                <div key={c.label} className="p-3 bg-slate-50 rounded-2xl border border-slate-200">
                  <div className="flex items-center gap-1.5">
                    <span className={`w-2.5 h-2.5 rounded-full ${c.color}`}></span>
                    <span className="text-[11px] font-bold text-slate-800">{c.pct}%</span>
                  </div>
                  <span className="text-[10px] text-slate-500 block mt-1 leading-snug">{c.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Beneficiaries Table for Selected Month */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4">
            <div className="flex justify-between items-center pb-3 border-b border-slate-100">
              <h3 className="text-sm font-extrabold text-slate-900">Beneficiary Distribution Log ({selectedMonth})</h3>
              <button onClick={() => navigate('reports')} className="text-xs font-extrabold text-emerald-700 hover:underline">
                View Official Audit Trail ➔
              </button>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-slate-200">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 text-slate-500 font-extrabold uppercase text-[10px]">
                  <tr>
                    <th className="p-3">Partner Name</th>
                    <th className="p-3">Date</th>
                    <th className="p-3">Quantity Received</th>
                    <th className="p-3">Audit Transaction</th>
                    <th className="p-3">Handover Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-medium">
                  {cur.beneficiaries.map((b, idx) => (
                    <tr key={idx} className="hover:bg-slate-50">
                      <td className="p-3 font-bold text-slate-900">{b.name}</td>
                      <td className="p-3 text-slate-400">{b.date}, 2026</td>
                      <td className="p-3 font-bold text-emerald-700">{b.count}</td>
                      <td className="p-3 font-mono text-slate-600">{b.txn}</td>
                      <td className="p-3 text-emerald-600 font-bold">✓ Verified Handover</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* RescueBite Impact Score & Digital Certificate */}
          <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-emerald-900 to-slate-950 text-white shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="space-y-2">
              <span className="px-3 py-1 bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-black rounded-full uppercase">🌱 RescueBite Impact Score</span>
              <h2 className="text-2xl font-black">{currentUser.tier} Partner ({currentUser.impactScore} Points)</h2>
              <p className="text-xs text-slate-300">Reward prevention (+50 pts) higher than donation (+30 pts).</p>
            </div>
            <button onClick={triggerConfetti} className="px-5 py-3 rounded-xl bg-white text-slate-950 text-xs font-black hover:bg-slate-100 transition shadow-md">
              Share Verified Impact Certificate 🎉
            </button>
          </div>
        </div>
      );
    }

    // FREEMIUM SUBSCRIPTION MODAL (₹299/mo after 2 Months Free Trial)
    function PricingModal() {
      const { isPricingModalOpen, setIsPricingModalOpen, upgradeToProPlan, triggerConfetti } = useApp();
      if (!isPricingModalOpen) return null;

      return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in">
          <div className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full p-6 sm:p-8 max-h-[90vh] overflow-y-auto space-y-6">
            
            <div className="flex justify-between items-start pb-3 border-b border-slate-100">
              <div>
                <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-700">Freemium Subscription Model</span>
                <h2 className="text-2xl font-black text-slate-900 mt-0.5">RescueBite Plan & Pricing</h2>
                <p className="text-xs text-slate-500 mt-0.5">First 2 Months (60 Days) are 100% Free. Upgrade to Pro anytime.</p>
              </div>
              <button onClick={() => setIsPricingModalOpen(false)} className="text-slate-400 hover:text-slate-600 text-lg">✕</button>
            </div>

            {/* 2 Plans Comparison */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              {/* Free Trial Plan */}
              <div className="p-5 rounded-3xl border-2 border-slate-200 bg-slate-50 space-y-4 flex flex-col justify-between">
                <div>
                  <span className="px-2.5 py-0.5 bg-slate-200 text-slate-700 text-[10px] font-extrabold rounded-full uppercase">Current Plan</span>
                  <h3 className="text-lg font-black text-slate-900 mt-2">60-Day Free Trial</h3>
                  <div className="text-2xl font-black text-slate-900 mt-1">₹0 <span className="text-xs font-normal text-slate-500">for 2 months</span></div>
                  
                  <ul className="space-y-2 mt-4 text-xs text-slate-600 font-medium">
                    <li>✓ Unlimited Surplus Food Reporting</li>
                    <li>✓ Instant Green/Yellow/Red Classification</li>
                    <li>✓ Standard NGO Recipient Matching</li>
                    <li>✓ Live Logistics Pickup Tracking</li>
                    <li>✓ Day 42 of 60 days remaining</li>
                  </ul>
                </div>

                <button onClick={() => setIsPricingModalOpen(false)} className="w-full py-2.5 rounded-xl bg-slate-200 text-slate-800 text-xs font-bold hover:bg-slate-300">
                  Current Free Active
                </button>
              </div>

              {/* RescueBite Pro Plan */}
              <div className="p-5 rounded-3xl border-2 border-emerald-500 bg-emerald-50/50 space-y-4 flex flex-col justify-between shadow-md ring-4 ring-emerald-500/10">
                <div>
                  <span className="px-2.5 py-0.5 bg-emerald-600 text-white text-[10px] font-extrabold rounded-full uppercase">Recommended Pro</span>
                  <h3 className="text-lg font-black text-slate-900 mt-2">RescueBite Pro</h3>
                  <div className="text-3xl font-black text-emerald-800 mt-1">₹299 <span className="text-xs font-normal text-slate-600">/ month</span></div>
                  <p className="text-[11px] text-emerald-700 font-semibold mt-0.5">Billed monthly after 2-month trial</p>
                  
                  <ul className="space-y-2 mt-4 text-xs text-slate-700 font-bold">
                    <li>✓ 🔮 AI Demand Prediction Engine & Weather Integration</li>
                    <li>✓ 🛑 Overproduction Prevention Decision Support</li>
                    <li>✓ 📑 Verifiable CSR & Income Tax Exemption Audit Reports</li>
                    <li>✓ ⚡ Priority EV Logistics Fast-Track Dispatch (under 15 mins)</li>
                    <li>✓ ♻️ Maximum Organic Feedstock Credit Rebates</li>
                  </ul>
                </div>

                <button onClick={upgradeToProPlan} className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-black shadow-md transition">
                  Upgrade to Pro for ₹299/mo ➔
                </button>
              </div>

            </div>

            <div className="p-4 bg-slate-50 rounded-2xl text-[11px] text-slate-500 font-medium leading-relaxed">
              💡 <strong>Zero Lock-in:</strong> Food businesses can cancel or switch anytime. Prediction reports pay for themselves by preventing an average of ₹3,500+ in wasted kitchen preparation weekly.
            </div>
          </div>
        </div>
      );
    }

    // Existing Secondary Pages (NgoDashboard, RecoveryDashboard, EventDashboard, AuditReports, AdminDashboard)
    function NgoDashboard() {
      const { currentUser, surplusItems, confirmMatch, updateCapacity } = useApp();
      const [capInput, setCapInput] = useState(currentUser.currentCapacity || 120);
      const available = surplusItems.filter(s => s.status !== 'RED' && s.trackingStage < 7);

      return (
        <div className="space-y-6 max-w-5xl mx-auto">
          <div className="flex justify-between items-center">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-widest text-blue-700">Food Recipient Portal</span>
              <h1 className="text-2xl font-black text-slate-900 mt-0.5">Available Food Near You 🍱</h1>
            </div>
            <span className="px-3 py-1 rounded-full bg-blue-50 text-blue-800 text-xs font-bold border border-blue-200">
              Verified Shelter
            </span>
          </div>

          <div className="p-6 rounded-3xl bg-slate-900 text-white shadow-md flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase text-blue-400">Today's Receiving Capacity</span>
              <h3 className="text-2xl font-black mt-0.5">{currentUser.currentCapacity} of 200 meals available</h3>
            </div>
            <div className="flex items-center gap-2">
              <input type="number" value={capInput} onChange={e => setCapInput(e.target.value)} className="w-20 px-3 py-2 rounded-xl bg-white text-slate-900 font-black text-xs text-center" />
              <button onClick={() => updateCapacity(capInput)} className="px-4 py-2 bg-emerald-500 text-slate-950 font-extrabold text-xs rounded-xl hover:bg-emerald-600 transition">Update</button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {available.map(item => (
              <div key={item.id} className="p-5 rounded-3xl bg-white border border-slate-200 shadow-xs space-y-3">
                <div className="flex justify-between items-center">
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-extrabold">{item.foodType}</span>
                  <span className="text-xs text-slate-400">2.1 km away</span>
                </div>
                <h3 className="text-base font-extrabold text-slate-900">{item.foodName}</h3>
                <p className="text-sm font-black text-emerald-700">{item.quantityServings} meals available</p>
                <button onClick={() => confirmMatch(item.id, { recipientName: currentUser.name, score: 95 })} className="w-full py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition">Accept & Claim ➔</button>
              </div>
            ))}
          </div>
        </div>
      );
    }

    function RecoveryDashboard() {
      const { surplusItems, confirmMatch } = useApp();
      const recoveryItems = surplusItems.filter(s => s.foodCategory === 'Raw/Organic Waste' || s.status === 'RED');

      return (
        <div className="space-y-6 max-w-5xl mx-auto">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-widest text-amber-700">Circular Recovery Desk</span>
            <h1 className="text-2xl font-black text-slate-900 mt-0.5">Available Recovery Requests ♻️</h1>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {recoveryItems.map(item => (
              <div key={item.id} className="p-6 rounded-3xl bg-white border-2 border-amber-300 shadow-sm space-y-3">
                <div className="flex justify-between items-center">
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-xs font-black">🟢 92% Segregation Score</span>
                  <span className="text-xs text-slate-400">4.3 km away</span>
                </div>
                <h3 className="text-base font-extrabold text-slate-900">{item.foodName}</h3>
                <div className="text-xl font-black text-amber-800">{item.quantityKg || 50} kg Organic Waste</div>
                <div className="p-3 bg-slate-50 rounded-xl text-xs font-bold text-slate-700">Value Model: ₹100 Total (₹98 Restaurant Credit + ₹2 Platform Fee)</div>
                <button onClick={() => confirmMatch(item.id, { recipientName: 'EcoCycle Industrial Composting', score: 96 })} className="w-full py-3 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-extrabold text-xs transition">Accept Collection Fleet ➔</button>
              </div>
            ))}
          </div>
        </div>
      );
    }

    function EventDashboard() {
      const { navigate } = useApp();
      return (
        <div className="space-y-6 max-w-5xl mx-auto">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-widest text-purple-700">Event & Banquet Mode</span>
            <h1 className="text-2xl font-black text-slate-900 mt-0.5">Event Surplus Monitor 🎉</h1>
          </div>

          <div className="p-6 rounded-3xl bg-white border-2 border-purple-300 shadow-md space-y-4">
            <h3 className="text-lg font-extrabold text-slate-900">Mehta & Kapoor Grand Wedding Reception</h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="p-3 bg-slate-50 rounded-xl"><span className="text-[10px] text-slate-400 uppercase">Expected</span><div className="text-xl font-black">1,000</div></div>
              <div className="p-3 bg-slate-50 rounded-xl"><span className="text-[10px] text-blue-500 uppercase">Current Turnout</span><div className="text-xl font-black text-blue-700">750</div></div>
              <div className="p-3 bg-slate-50 rounded-xl"><span className="text-[10px] text-slate-400 uppercase">Prepared</span><div className="text-xl font-black">950</div></div>
              <div className="p-3 bg-slate-50 rounded-xl"><span className="text-[10px] text-emerald-500 uppercase">Consumed</span><div className="text-xl font-black text-emerald-700">700</div></div>
            </div>
            <div className="p-4 bg-amber-50 border border-amber-300 rounded-2xl text-xs font-bold text-amber-900 flex justify-between items-center">
              <span>⚠️ Potential Surplus Risk: HIGH (180 to 250 meals)</span>
              <button onClick={() => navigate('matching')} className="px-4 py-2 bg-slate-900 text-white rounded-xl text-xs font-bold hover:bg-slate-800">Prepare Early Matching ➔</button>
            </div>
          </div>
        </div>
      );
    }

    function Tracking() {
      const { activeTrackingItem, advanceStage, navigate } = useApp();
      const currentStage = activeTrackingItem?.trackingStage || 4;
      const stages = ['Surplus Created', 'Classified', 'Match Found', 'Request Accepted', 'Pickup Assigned', 'Food Collected', 'Delivered / Recovered'];

      return (
        <div className="max-w-3xl mx-auto bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-md space-y-6">
          <div className="flex justify-between items-start pb-4 border-b border-slate-100">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-widest text-blue-700">Live Logistics</span>
              <h2 className="text-2xl font-black text-slate-900 mt-0.5">🚚 Pickup & Delivery Tracking</h2>
              <p className="text-xs text-slate-500 mt-0.5">Item: <strong>{activeTrackingItem?.foodName}</strong></p>
            </div>
            <div className="p-3 rounded-2xl bg-blue-50 text-blue-900 text-xs font-bold border border-blue-200">ETA: ~12 mins away</div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {stages.map((st, idx) => {
              const num = idx + 1;
              const isPassed = currentStage >= num;
              return (
                <div key={st} className={`p-2.5 rounded-xl border text-center text-xs font-bold ${isPassed ? 'bg-emerald-50 border-emerald-300 text-emerald-900' : 'bg-slate-50 border-slate-200 text-slate-400'}`}>
                  <span>{isPassed ? '✓' : num}. {st}</span>
                </div>
              );
            })}
          </div>

          <div className="p-6 rounded-2xl bg-slate-900 text-white relative overflow-hidden space-y-2">
            <span className="text-[10px] font-mono text-emerald-400 uppercase">Live Route Simulation</span>
            <h4 className="text-sm font-bold">Green Spoon Restaurant ➔ {activeTrackingItem?.assignedRecipient || 'Hope Food Foundation'}</h4>
            <p className="text-xs text-slate-400">Driver: Ramesh K. (EV Temp-Controlled Van) • Distance: 2.1 km</p>
          </div>

          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs font-bold text-slate-600">Simulate Driver Progress:</span>
            <div className="flex gap-2">
              {(currentStage < 5) && <button onClick={() => advanceStage(activeTrackingItem.id, 5)} className="px-3 py-1.5 bg-slate-900 text-white text-xs font-bold rounded-lg">1. Assign Pickup</button>}
              {(currentStage < 6) && <button onClick={() => advanceStage(activeTrackingItem.id, 6)} className="px-3 py-1.5 bg-blue-600 text-white text-xs font-bold rounded-lg">2. Mark Collected</button>}
              {(currentStage < 7) && <button onClick={() => advanceStage(activeTrackingItem.id, 7)} className="px-4 py-1.5 bg-emerald-600 text-white text-xs font-extrabold rounded-lg">3. Mark Delivered 🎉</button>}
              {currentStage >= 7 && <button onClick={() => navigate('impact')} className="px-4 py-1.5 bg-emerald-600 text-white text-xs font-extrabold rounded-lg">View Impact Rewards ➔</button>}
            </div>
          </div>
        </div>
      );
    }

    function AuditReports() {
      const { currentUser } = useApp();
      const downloadCSV = () => {
        const rows = [
          ["Transaction ID", "Date", "Activity", "Food Item", "Quantity", "Partner", "Status"],
          ["TXN-98210", "2026-08-25", "Redistribution", "South Indian Thali", "60 servings", "Hope Food Foundation", "Delivered"],
          ["TXN-98209", "2026-08-24", "Urgent Rescue", "Bakery Loaves", "45 servings", "Community Kitchen", "Delivered"],
          ["TXN-98208", "2026-08-23", "Recovery", "Organic Trimmings", "65 kg", "EcoCycle Recovery", "Delivered"],
        ];
        const content = "RescueBite CSR & Audit Report\n" + rows.map(r => r.join(",")).join("\n");
        const blob = new Blob([content], { type: 'text/csv' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = 'RescueBite_CSR_Audit_Report.csv';
        a.click();
      };

      return (
        <div className="max-w-4xl mx-auto bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-md space-y-6">
          <div className="flex justify-between items-center pb-4 border-b border-slate-100">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-700">Official Records</span>
              <h2 className="text-2xl font-black text-slate-900 mt-0.5">📑 CSR & Tax Audit Documentation</h2>
            </div>
            <button onClick={downloadCSV} className="px-4 py-2 bg-emerald-600 text-white text-xs font-extrabold rounded-xl hover:bg-emerald-700 shadow-md">
              Export CSV Report ➔
            </button>
          </div>
          <p className="text-xs text-slate-600 font-medium">Documentation for accounting, audit, CSR and applicable tax requirements.</p>
          <div className="overflow-x-auto rounded-2xl border border-slate-200">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-500 font-bold uppercase text-[10px]">
                <tr>
                  <th className="p-3">ID</th><th className="p-3">Date</th><th className="p-3">Activity</th><th className="p-3">Food Item</th><th className="p-3">Quantity</th><th className="p-3">Partner</th><th className="p-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                <tr className="hover:bg-slate-50"><td className="p-3 font-mono font-bold">TXN-98210</td><td className="p-3 text-slate-400">2026-08-25</td><td className="p-3 font-bold text-emerald-700">Redistribution</td><td className="p-3 font-bold">South Indian Thali</td><td className="p-3">60 servings</td><td className="p-3">Hope Food</td><td className="p-3 text-emerald-600 font-bold">✓ Verified</td></tr>
                <tr className="hover:bg-slate-50"><td className="p-3 font-mono font-bold">TXN-98209</td><td className="p-3 text-slate-400">2026-08-24</td><td className="p-3 font-bold text-amber-700">Urgent Rescue</td><td className="p-3 font-bold">Bakery Loaves</td><td className="p-3">45 servings</td><td className="p-3">Community Kitchen</td><td className="p-3 text-emerald-600 font-bold">✓ Verified</td></tr>
                <tr className="hover:bg-slate-50"><td className="p-3 font-mono font-bold">TXN-98208</td><td className="p-3 text-slate-400">2026-08-23</td><td className="p-3 font-bold text-purple-700">Recovery</td><td className="p-3 font-bold">Organic Trimmings</td><td className="p-3">65 kg</td><td className="p-3">EcoCycle Recovery</td><td className="p-3 text-emerald-600 font-bold">✓ Verified</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      );
    }

    function AdminDashboard() {
      return (
        <div className="space-y-6 max-w-5xl mx-auto">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-widest text-slate-500">Platform Governance</span>
            <h1 className="text-2xl font-black text-slate-900 mt-0.5">Master Administration Desk 👨‍💼</h1>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-4 bg-white rounded-2xl border border-slate-200"><span className="text-[10px] text-slate-400 uppercase">Providers</span><div className="text-2xl font-black">142</div></div>
            <div className="p-4 bg-white rounded-2xl border border-slate-200"><span className="text-[10px] text-blue-500 uppercase">NGOs</span><div className="text-2xl font-black text-blue-700">38</div></div>
            <div className="p-4 bg-white rounded-2xl border border-slate-200"><span className="text-[10px] text-amber-500 uppercase">Recovery</span><div className="text-2xl font-black text-amber-700">12</div></div>
            <div className="p-4 bg-white rounded-2xl border border-slate-200"><span className="text-[10px] text-emerald-500 uppercase">Meals Saved</span><div className="text-2xl font-black text-emerald-700">24,850</div></div>
          </div>
        </div>
      );
    }

    function ProviderDashboard() {
      const { currentUser, surplusItems, navigate, setSelectedSurplusId, setActiveTrackingId } = useApp();

      return (
        <div className="space-y-8 max-w-5xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-700">Food Provider Portal</span>
              <h1 className="text-2xl sm:text-3xl font-black text-slate-900 mt-0.5">
                Good Morning, {currentUser.name} 👋
              </h1>
            </div>
            <div className="bg-emerald-50 text-emerald-800 border border-emerald-200 px-3.5 py-1.5 rounded-full text-xs font-bold self-start sm:self-auto">
              ✓ FSSAI Verified Kitchen
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <button onClick={() => navigate('prediction')} className="p-6 rounded-3xl bg-slate-900 hover:bg-slate-800 text-white text-left shadow-md transition hover:scale-105 flex flex-col justify-between">
              <div className="text-3xl mb-4">🔮</div>
              <div>
                <span className="text-[10px] font-extrabold uppercase text-purple-400">Step 1: AI Hub</span>
                <h3 className="text-base font-extrabold">Demand Forecast</h3>
                <p className="text-xs text-slate-400 mt-1">Enter past data & calibrate.</p>
              </div>
            </button>

            <button onClick={() => navigate('add-surplus')} className="p-6 rounded-3xl bg-emerald-600 hover:bg-emerald-700 text-white text-left shadow-lg shadow-emerald-600/20 ring-4 ring-emerald-500/20 transition hover:scale-105 flex flex-col justify-between">
              <div className="text-3xl mb-4">🍱</div>
              <div>
                <span className="text-[10px] font-extrabold uppercase text-emerald-200">Step 2 (&lt;1 Min)</span>
                <h3 className="text-base font-extrabold">Add Food Surplus</h3>
                <p className="text-xs text-emerald-100 mt-1">Classify & match with NGOs.</p>
              </div>
            </button>

            <button onClick={() => navigate('impact')} className="p-6 rounded-3xl bg-white border border-slate-200 text-slate-900 text-left shadow-sm hover:shadow-md transition hover:scale-105 flex flex-col justify-between">
              <div className="text-3xl mb-4">📊</div>
              <div>
                <span className="text-[10px] font-extrabold uppercase text-slate-400">Step 3</span>
                <h3 className="text-base font-extrabold">View Monthly Impact</h3>
                <p className="text-xs text-slate-500 mt-1">Details, breakdown & CSR files.</p>
              </div>
            </button>
          </div>

          <div className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200 shadow-sm space-y-4">
            <div className="flex justify-between items-center pb-3 border-b border-slate-100">
              <h3 className="text-base font-extrabold text-slate-900">Active Requests & Operations</h3>
              <button onClick={() => navigate('add-surplus')} className="px-3 py-1 bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-bold rounded-lg">
                + New Item
              </button>
            </div>

            <div className="space-y-3">
              {surplusItems.map(item => (
                <div key={item.id} className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold ${item.status === 'YELLOW' ? 'bg-amber-100 text-amber-800' : item.status === 'RED' ? 'bg-rose-100 text-rose-800' : 'bg-emerald-100 text-emerald-800'}`}>
                        {item.classificationTitle}
                      </span>
                      <span className="text-xs text-slate-400">{item.foodCategory}</span>
                    </div>
                    <h4 className="text-sm font-extrabold text-slate-900 mt-1">{item.foodName}</h4>
                    <p className="text-xs text-slate-500">{item.quantityServings ? `${item.quantityServings} servings` : `${item.quantityKg} kg`} • {item.packaging}</p>
                  </div>

                  <button
                    onClick={() => {
                      setSelectedSurplusId(item.id);
                      setActiveTrackingId(item.id);
                      if (item.trackingStage >= 4) navigate('tracking');
                      else navigate('matching');
                    }}
                    className="px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold hover:bg-slate-800 transition"
                  >
                    {item.trackingStage >= 4 ? 'Track Pickup ➔' : 'Find Match ➔'}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      );
    }

    // Modal Components
    function DemoUserSwitcher() {
      const { isDemoSwitcherOpen, setIsDemoSwitcherOpen, currentRole, switchRole, resetDemo } = useApp();
      if (!isDemoSwitcherOpen) return null;

      const roles = [
        { id: 'provider', emoji: '🍽️', title: 'Green Spoon Restaurant', desc: 'Food Provider / Restaurant Owner' },
        { id: 'ngo', emoji: '🤝', title: 'Hope Food Foundation', desc: 'NGO Shelter / Recipient' },
        { id: 'recovery', emoji: '♻️', title: 'EcoCycle Recovery', desc: 'Recovery Partner (Biogas/Compost)' },
        { id: 'event', emoji: '🎉', title: 'Grand Celebration Events', desc: 'Wedding & Banquet Caterer' },
        { id: 'admin', emoji: '👨‍💼', title: 'RescueBite Admin', desc: 'Platform Governance & Safety' },
      ];

      return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white rounded-3xl shadow-2xl max-w-lg w-full p-6 space-y-4">
            <div className="flex justify-between items-center pb-3 border-b border-slate-100">
              <h3 className="text-lg font-black text-slate-900">Explore as Demo User</h3>
              <button onClick={() => setIsDemoSwitcherOpen(false)} className="text-slate-400 hover:text-slate-600">✕</button>
            </div>
            <div className="space-y-2">
              {roles.map(r => (
                <div
                  key={r.id}
                  onClick={() => switchRole(r.id)}
                  className={`p-3.5 rounded-2xl border-2 cursor-pointer flex items-center gap-3 transition ${currentRole === r.id ? 'border-emerald-500 bg-emerald-50' : 'border-slate-200 hover:bg-slate-50'}`}
                >
                  <div className="text-2xl">{r.emoji}</div>
                  <div className="flex-1"><h4 className="text-xs font-extrabold text-slate-900">{r.title}</h4><p className="text-[10px] text-slate-500">{r.desc}</p></div>
                  {currentRole === r.id && <span className="text-xs font-bold text-emerald-600">Active</span>}
                </div>
              ))}
            </div>
            <div className="flex justify-between items-center pt-3 border-t border-slate-100">
              <button onClick={() => { resetDemo(); setIsDemoSwitcherOpen(false); }} className="text-xs font-bold text-rose-600">🔄 Reset Demo Data</button>
              <button onClick={() => setIsDemoSwitcherOpen(false)} className="px-4 py-2 bg-slate-900 text-white text-xs font-bold rounded-xl">Close</button>
            </div>
          </div>
        </div>
      );
    }

    function DemoScenarioModal() {
      const { isScenarioModalOpen, setIsScenarioModalOpen, switchRole, navigate } = useApp();
      if (!isScenarioModalOpen) return null;

      const scenarios = [
        { id: 'sc1', role: 'provider', page: 'prediction', badge: '🔮 Prediction Hub', title: 'Scenario 1: Enter Historical Data', desc: 'Add past kitchen data to calibrate today\'s AI forecast and stop overprep.' },
        { id: 'sc2', role: 'provider', page: 'add-surplus', badge: '🍱 4-Slide Add', title: 'Scenario 2: 4-Slide Food Entry', desc: 'Slide through name, prep time, storage conditions & safe deadline.' },
        { id: 'sc3', role: 'provider', page: 'matching', badge: '🟢 Composting Match', title: 'Scenario 3: Non-Edible Route', desc: 'Expired item directly suggests Composting & Biogas partners.' },
        { id: 'sc4', role: 'provider', page: 'matching', badge: '🤝 Smart Matching', title: 'Scenario 4: NGO Matching Details', desc: 'Inspect distance, ETA, capacity, and food requirements on matches.' },
        { id: 'sc5', role: 'provider', page: 'tracking', badge: '🚚 Live Tracking', title: 'Scenario 5: 7-Stage Logistics', desc: 'Simulate driver dispatch, collection, and delivery in real-time.' },
        { id: 'sc6', role: 'ngo', page: 'ngo', badge: '📍 NGO Hub', title: 'Scenario 6: NGO Capacity Control', desc: 'Browse nearby meals and adjust receiving intake capacity.' },
        { id: 'sc7', role: 'provider', page: 'impact', badge: '🌱 Monthly Impact', title: 'Scenario 7: Monthly Deep Dive', desc: 'Inspect monthly carbon savings, water preserved, and category splits.' },
        { id: 'sc8', role: 'provider', page: 'provider', badge: '⭐ Freemium Model', title: 'Scenario 8: ₹299/mo Freemium', desc: 'Review 60-day trial status and upgrade to Pro subscription.' },
      ];

      return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full p-6 sm:p-8 max-h-[85vh] overflow-y-auto space-y-4">
            <div className="flex justify-between items-center pb-3 border-b border-slate-100">
              <h3 className="text-xl font-black text-slate-900">8 Guided Demo Scenarios</h3>
              <button onClick={() => setIsScenarioModalOpen(false)} className="text-slate-400 hover:text-slate-600">✕</button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {scenarios.map(sc => (
                <div
                  key={sc.id}
                  onClick={() => { switchRole(sc.role); navigate(sc.page, sc.role); setIsScenarioModalOpen(false); }}
                  className="p-3.5 rounded-2xl border border-slate-200 hover:border-emerald-500 hover:bg-emerald-50/50 cursor-pointer transition flex flex-col justify-between"
                >
                  <div>
                    <span className="px-2 py-0.5 rounded-full bg-slate-100 text-[10px] font-extrabold">{sc.badge}</span>
                    <h4 className="text-xs font-extrabold text-slate-900 mt-1.5">{sc.title}</h4>
                    <p className="text-[11px] text-slate-500 mt-1 leading-relaxed">{sc.desc}</p>
                  </div>
                  <span className="text-xs font-bold text-emerald-700 mt-2 block">Run Scenario ➔</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      );
    }

    function NotificationPanel() {
      const { isNotificationOpen, setIsNotificationOpen, notifications } = useApp();
      if (!isNotificationOpen) return null;

      return (
        <div className="fixed inset-0 z-50 flex justify-end bg-slate-900/40 backdrop-blur-xs">
          <div className="w-full max-w-sm bg-white h-full shadow-2xl p-5 flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-center pb-3 border-b border-slate-100">
                <h3 className="text-sm font-black text-slate-900">Activity Notifications</h3>
                <button onClick={() => setIsNotificationOpen(false)} className="text-slate-400">✕</button>
              </div>
              <div className="space-y-2.5 my-4">
                {notifications.map(n => (
                  <div key={n.id} className="p-3 rounded-2xl bg-slate-50 border border-slate-200 text-xs space-y-0.5">
                    <h4 className="font-extrabold text-slate-900">{n.title}</h4>
                    <p className="text-slate-600 text-[11px]">{n.message}</p>
                    <span className="text-[9px] text-slate-400">{n.time}</span>
                  </div>
                ))}
              </div>
            </div>
            <button onClick={() => setIsNotificationOpen(false)} className="w-full py-2.5 rounded-xl bg-slate-900 text-white text-xs font-bold">Close Feed</button>
          </div>
        </div>
      );
    }

    // --- 5. MAIN ROUTER ---
    function MainApp() {
      const { currentPage } = useApp();

      const renderView = () => {
        switch (currentPage) {
          case 'landing': return <LandingPage />;
          case 'provider': return <ProviderDashboard />;
          case 'prediction': return <PredictionPage />;
          case 'add-surplus': return <AddSurplus />;
          case 'matching': return <Matching />;
          case 'tracking': return <Tracking />;
          case 'ngo': return <NgoDashboard />;
          case 'recovery': return <RecoveryDashboard />;
          case 'event': return <EventDashboard />;
          case 'impact': return <ImpactDashboard />;
          case 'reports': return <AuditReports />;
          case 'admin': return <AdminDashboard />;
          default: return <LandingPage />;
        }
      };

      const isLanding = currentPage === 'landing';

      return (
        <div className="min-h-screen flex flex-col justify-between">
          <Navbar />

          <div className="flex-1 flex w-full max-w-7xl mx-auto">
            {!isLanding && <Sidebar />}
            <main className={`flex-1 p-4 sm:p-6 lg:p-8 ${isLanding ? 'w-full' : 'max-w-5xl'}`}>
              {renderView()}
            </main>
          </div>

          <DemoUserSwitcher />
          <DemoScenarioModal />
          <NotificationPanel />
          <PricingModal />

          <footer className="bg-white border-t border-slate-200 py-6 text-slate-400 text-xs text-center">
            RescueBite • From Overproduction to Opportunity • ₹299/mo Freemium Model Active
          </footer>
        </div>
      );
    }

    // Root Render
    ReactDOM.createRoot(document.getElementById('root')).render(
      <AppProvider>
        <MainApp />
      </AppProvider>
    );
  