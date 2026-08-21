# JalYukti: Project Overview & Approach

## The Problem: The Punjab & Haryana Groundwater Emergency
The Northwestern agricultural heartland—**Punjab and Haryana**—is facing one of the most severe groundwater crises on Earth. Decades of the intensive **Paddy-Wheat (Rice-Wheat)** cropping monoculture have drained the underlying aquifers at an alarming rate.

* **Punjab:** Nearly **78% of groundwater assessment units are officially classified as "Over-exploited"** (districts like Sangrur, Patiala, Jalandhar, Ludhiana, and Moga face severe depletion).
* **Haryana:** Over **60% of assessment blocks are "Over-exploited" or "Critical"** (districts like Karnal, Kurukshetra, Kaithal, and Sirsa).

Farmers continue to grow water-guzzling Paddy (requiring 1,400–2,000 mm of water in this semi-arid zone) because of reliable Minimum Support Price (MSP) procurement and free/subsidized power, even as tube-wells are forced to dig hundreds of feet deeper each year.

---

## The Solution: JalYukti
**JalYukti (जल-युक्ति)** — *Strategic Subsurface Water & Agricultural Intelligence* — is an AI-powered, data-driven decision-support platform designed specifically for the **45 districts of Punjab (23) and Haryana (22)**.

JalYukti provides clear, actionable answers to three critical questions for state agricultural officers, district collectors, and policy planners:
1. **What alternative crops can replace Paddy without bankrupting the farmer?**
2. **Where exactly in each district should artificial recharge structures (check dams, percolation pits, injection wells) be constructed?**
3. **What is the 10-year trajectory of our water table under baseline vs. intervention scenarios?**

---

## How JalYukti Works

```
                        ┌─────────────────────────────────────┐
                        │        JalYukti Core System         │
                        └──────────────────┬──────────────────┘
                                           │
         ┌─────────────────────────────────┼─────────────────────────────────┐
         ▼                                 ▼                                 ▼
┌──────────────────┐             ┌──────────────────┐             ┌──────────────────┐
│ 1. Crop-Switch   │             │ 2. Recharge-Site │             │ 3. Groundwater   │
│   Recommender    │             │   Planner        │             │   Forecast       │
├──────────────────┤             ├──────────────────┤             ├──────────────────┤
│ Paddy ➔ Maize /  │             │ Multi-layer GIS  │             │ 10-Year Trend &  │
│ Bajra / Cotton / │             │ Suitability Grid │             │ Scenario Testing │
│ Moong / Pulses   │             │ (Soil/Slope/Rain)│             │ (No Action vs.   │
│ (Water vs Profit)│             │ for Green Zones  │             │ Interventions)   │
└──────────────────┘             └──────────────────┘             └──────────────────┘
```

### 1. The Crop-Switch Recommender
* **The Goal:** Break the unsustainable Paddy cycle with viable, economically secure alternatives.
* **The Approach:** Evaluates alternative crops (Maize, Bajra, Cotton, Moong, Mustard, Pulses) based on:
  * **Water Savings (35% weight):** Reductions in water requirement compared to flood-irrigated Paddy.
  * **Farmer Profitability (40% weight):** Net revenue after cost of cultivation, factoring in government MSP and state diversification subsidies (e.g., Haryana's *Mera Pani Meri Virasat* ₹7,000/acre incentive).
  * **Market Stability (25% weight):** Procurement assurance and local mandi demand.
* **Explainable AI:** Generates transparent, human-readable rationales for every recommendation.

### 2. The Recharge-Site Planner
* **The Goal:** Pinpoint exact 500m × 500m cells where rainwater can naturally and effectively recharge depleted aquifers.
* **The Approach:** Uses a multi-criteria GIS overlay model:
  * **Soil Permeability (30%):** Sandy / loamy soils facilitate infiltration; heavy clay blocks it.
  * **Slope (25%):** Gentle slopes allow water retention; steep slopes cause runoff.
  * **Rainfall (20%):** Historical precipitation availability.
  * **Elevation & Land Use (25%):** Targeting non-urban, non-forest agricultural and fallow depressions.
* **Priority Mapping:** Detailed interactive maps with structure suggestions (Percolation Pits, Recharge Shafts, Check Dams) for high-stress priority districts (e.g., Sangrur, Patiala, Karnal, Kurukshetra).

### 3. The Groundwater Forecast
* **The Goal:** Project future water table depths to communicate urgency and demonstrate impact.
* **The Approach:** 
  * **Baseline Scenario (Red Line):** Historical rate of decline projected 10 years forward.
  * **Intervention Scenario (Green Line):** Quantifies aquifer stabilization through combined crop switching and artificial recharge structures.

---

## User Experience & Hackathon Demo Flow

1. **State & Regional Overview:** A dual-state choropleth map covering all **45 districts of Punjab and Haryana**, color-coded by Central Ground Water Board (CGWB) stress categories (*Over-exploited*, *Critical*, *Semi-critical*, *Safe*).
2. **District Drill-Down:** Select any district (e.g., **Sangrur** in Punjab or **Karnal** in Haryana) to view live stats: water depth (mbgl), annual rate of decline, rainfall, and dominant crop.
3. **Interactive Decision Support:**
   * Test crop substitution (Paddy $\rightarrow$ Maize/Bajra) and observe water savings vs. financial return.
   * Explore the interactive recharge heatmap and click on green zones to view site-specific structure recommendations.
   * View the 10-year projection showing how policy interventions can rescue the district's water table.

---

## Why JalYukti Stands Out
* **Epicentre of the Problem:** Focuses on the exact region (Punjab & Haryana) where India's groundwater crisis is most acute and politically urgent.
* **Region-Specific Realism:** Accounts for real local policies, MSP procurement, and actual agro-climatic conditions across the Malwa/Majha/Doaba regions of Punjab and the GT-Belt/South-Western zones of Haryana.
* **Transparent & Explainable:** Free of opaque black-box models; decisions are mathematically grounded, intuitive for administrators, and visually compelling for judges.
