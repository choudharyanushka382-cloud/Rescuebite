# RescueBite — Circular Food Surplus & Waste Management Platform

> **“From Overproduction to Opportunity”**
> 
> *Predict → Prevent → Identify → Classify → Match → Redistribute → Recover → Track → Reward*

---

## 🌍 Overview

**RescueBite** is a full-stack responsive web application engineered to transform food surplus management into an automated, connected circular ecosystem.

It connects:
1. **Food Businesses:** Restaurants, cafes, hotels, bakeries, cloud kitchens, and canteens
2. **Event & Wedding Organizers:** Banquets, weddings, and large corporate events
3. **NGOs & Shelters:** Verified food rescue charities and community kitchens
4. **Recovery Partners:** Industrial composting facilities and clean biogas plants
5. **Logistics Drivers:** Fast temperature-controlled urban transport
6. **Platform Administrators:** Trust, safety, and regulatory compliance monitoring

---

## ⚡ Core Philosophy: "Keep It Extremely Simple"

A busy restaurant chef or kitchen staff member must be able to report and rescue surplus food in **under 1 minute**:
- **Step 1:** 🍱 Add Surplus (Name, Category, Prep Time, Storage Condition, Packaging)
- **Step 2:** ⏳ Live Countdown Clock (Calculates safe redistribution window)
- **Step 3:** 🟢🟡🔴 Smart Prototype Decision Support:
  - 🟢 **Ready for Redistribution:** (> 2 hours remaining, optimal storage)
  - 🟡 **Urgent Redistribution:** (< 1 hour remaining, triggers nearest recipient fast match)
  - 🔴 **Route to Recovery:** (Expired or raw organic waste routed to composting / biogas)
- **Step 4:** 🤝 94% Best Recipient Match & Partial Multi-NGO Split Calculator
- **Step 5:** 🚚 Real-time Logistics Timeline & Live Route Tracking
- **Step 6:** 🌱 RescueBite Impact Score & 1-Click CSR / Tax Audit Reports

---

## 🛠 Tech Stack

- **Frontend:** React 18 (Vite SPA)
- **Styling:** Tailwind CSS v4 (Design token-driven responsive theme)
- **Icons:** Lucide React
- **State Management:** Reactive React Context with automatic LocalStorage persistence
- **Celebration Effects:** Canvas-Confetti
- **Decision Engine:** Deterministic rule-based food classification & multi-factor match scoring
- **Exporting:** Client-side CSV & print-formatted CSR / Tax Audit certification generator

---

## 📂 Project Architecture

```text
rescuebite/
├── index.html
├── package.json
├── vite.config.js
├── DESIGN.md
├── src/
│   ├── main.jsx
│   ├── App.jsx
│   ├── index.css
│   ├── context/
│   │   └── AppContext.jsx          # Central reactive store & LocalStorage engine
│   ├── data/
│   │   ├── mockData.js             # Realistic organizations, food types & telemetry
│   │   └── demoScenarios.js        # 8-scenario guided hackathon walkthroughs
│   ├── utils/
│   │   ├── classificationLogic.js  # Green/Yellow/Red prototype decision rules
│   │   ├── matchScoring.js         # Multi-factor matching formula (Distance, Urgency, Capacity, Pickup, Category)
│   │   ├── impactCalculations.js   # Carbon footprint, water preserved & RescueBite Score tiers
│   │   └── exportReport.js         # CSR & Tax Audit CSV/PDF generator
│   ├── components/
│   │   ├── Navbar.jsx              # Responsive header, role badge, notification bell
│   │   ├── Sidebar.jsx             # Role-specific dashboard navigation
│   │   ├── DemoUserSwitcher.jsx    # 1-click switcher for all 5 stakeholder personas
│   │   ├── NotificationPanel.jsx   # Real-time alert feed (Urgent, Success, Recovery, Prevention)
│   │   ├── DemoScenarioModal.jsx   # Guided 8-step hackathon presentation controller
│   │   ├── DeadlineTimer.jsx       # Dynamic color-coded countdown clock (Green/Yellow/Red)
│   │   ├── PredictionCard.jsx      # Demand forecast & overproduction decision support
│   │   ├── SurplusRiskAlert.jsx    # Early banquet & kitchen risk warning alert
│   │   ├── ClassificationCard.jsx  # Prototype decision outcome with disclaimer
│   │   ├── MatchCard.jsx           # Top match card with percentage match & reasoning
│   │   ├── PartialDistribution.jsx # Multi-recipient meal split calculator with interactive sliders
│   │   ├── SegregationCheck.jsx    # 5-point organic waste quality checklist & score
│   │   ├── TrackingTimeline.jsx    # 7-stage live logistics progress simulator
│   │   ├── RecoveryValueCard.jsx   # Transparent circular economics model (₹100 = ₹98 credit + ₹2 fee)
│   │   └── ImpactCard.jsx          # 4 core metrics + RescueBite Impact Score & tier badges
│   └── pages/
│       ├── LandingPage.jsx         # Hero, visual journey flow, animated counters, 4 pillars
│       ├── Onboarding.jsx          # 5-step wizard (Role -> Details -> Location -> Verification -> Ready)
│       ├── ProviderDashboard.jsx   # Food provider home (Green Spoon Restaurant)
│       ├── AddSurplus.jsx          # Rapid <1 min surplus reporting wizard
│       ├── Matching.jsx            # Recipient matching & partial distribution
│       ├── Tracking.jsx            # Unified pickup and live tracking map
│       ├── NgoDashboard.jsx        # NGO portal (Hope Food Foundation) with capacity control
│       ├── RecoveryDashboard.jsx   # Recovery partner portal (EcoCycle Recovery)
│       ├── EventDashboard.jsx      # Wedding & banquet surplus monitor (Grand Celebration Events)
│       ├── ImpactDashboard.jsx     # Ecosystem analytics & single monthly trend chart
│       ├── AuditReports.jsx        # CSR & Tax Audit documentation log & exporter
│       └── AdminDashboard.jsx      # Platform governance, verifications & safety desk
```

---

## 🏆 RescueBite Impact Score System

Core Principle: **Reward food waste prevention more than overproduction followed by donation.**

- **Demand Prediction Accuracy / Prep Adherence:** `+20 pts`
- **Food Overproduction Prevented:** `+50 pts` *(Highest weight)*
- **Safe Redistribution Completed:** `+30 pts`
- **Urgent Food Saved (<1h window):** `+40 pts`
- **Proper Organic Recovery Routed:** `+20 pts`
- **High Segregation Quality (>80%):** `+10 pts bonus`

**Tiers:**
- 🥉 **Bronze Steward** (0 - 299 pts)
- 🥈 **Silver Reducer** (300 - 699 pts)
- 🥇 **Gold Sustainability Leader** (700 - 1199 pts)
- 🏆 **Verified Green Food Champion** (1200+ pts)

---

## 🎬 8 Canonical Hackathon Demo Scenarios

Click **Demo Scenarios** in the top navigation at any time to run any of the 8 canonical flows:
1. **Scenario 1 (Predict & Prevent):** Green Spoon Restaurant reviews 420 meal forecast vs 500 yesterday, avoiding 60 meal overproduction.
2. **Scenario 2 (Add Surplus <1 min):** Kitchen reports 80 servings of Veg Biryani with storage and packaging parameters.
3. **Scenario 3 (Smart Classification):** System returns 🟢 READY FOR REDISTRIBUTION with clear rationale.
4. **Scenario 4 (Smart Matching & Split):** Hope Food Foundation is ranked #1 (94% match, 2.1 km, 18m ETA). Multi-NGO split distributes 100 meals.
5. **Scenario 5 (Live Tracking):** Advance through 7-stage timeline (Assign Driver → Collected → Delivered).
6. **Scenario 6 (NGO Portal):** Switch to Hope Food Foundation, filter nearby surplus, and update daily receiving capacity (120/200 meals).
7. **Scenario 7 (Circular Recovery):** Switch to EcoCycle Recovery, inspect 50 kg kitchen scraps with 92% Segregation Score and view economic credit.
8. **Scenario 8 (Rewards & CSR Audit):** Review updated Impact Score and export verifiable CSR & Tax Audit CSV reports.

---

## 🚀 Running the Project

```bash
cd rescuebite
npm install
npm run dev
```

Visit `http://localhost:5173` to explore RescueBite!
