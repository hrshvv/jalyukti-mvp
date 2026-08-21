# JalYukti: System Architecture & Technical Specifications

## 1. Overview
**JalYukti (जल-युक्ति)** is an AI-powered, data-driven decision-support platform designed to break the unsustainable **Paddy-Wheat monoculture** across the **45 districts of Punjab (23) and Haryana (22)**.

The system integrates three analytical modules:
1. **Regional Subsurface Choropleth**: Dual-state map of 45 districts colored by CGWB groundwater stress.
2. **Crop Diversification Recommender**: Multi-attribute decision optimization for paddy alternatives, factoring in 2024-25 MSP and state diversification subsidies (e.g., Haryana's *Mera Pani Meri Virasat* ₹17,500/ha).
3. **GIS Artificial Recharge Planner**: Multi-criteria weighted overlay (Soil 30%, Slope 25%, Rainfall 20%, Elevation 15%, Land Use 10%) producing 500m interactive grid cells.
4. **10-Year Groundwater Trajectory Forecast**: Ordinary Least Squares (OLS) regression modeling comparing baseline decline against policy intervention scenarios.

---

## 2. Directory Structure

```
sih-project/
├── docs/                                    # Documentation
│   ├── implementation_plan.md               # Technical implementation roadmap
│   ├── project_summary.md                   # Non-technical executive summary
│   ├── architecture.md                      # System architecture & algorithms
│   └── walkthrough.md                       # Verification and API test results
│
├── backend/                                 # Express.js REST API Server
│   ├── server.js                            # Express application & route definitions
│   ├── package.json                         # Node dependencies (express, cors, compression)
│   ├── engines/                             # Core computational & AI modules
│   │   ├── cropEngine.js                    # Crop Diversification & Subsidy Engine
│   │   ├── rechargeEngine.js                # GIS Multi-Criteria Recharge Engine
│   │   └── forecastEngine.js                # OLS Regression & Scenario Simulator
│   └── data/
│       ├── config/                          # Config benchmarks & parameter tables
│       │   ├── districts_meta.json          # 45 districts profiles & CGWB categories
│       │   ├── crop_data.json               # Crop economics, water usage, MSP, subsidies
│       │   ├── recharge_weights.json        # GIS overlay weights & structure rules
│       │   └── intervention_params.json     # Simulation restoration constants
│       └── processed/                       # Preprocessed spatial & time-series data
│           ├── boundaries/
│           │   └── punjab_haryana.geojson   # Dual-state 45-district polygon features
│           ├── recharge/                    # Tier-1 500m high-resolution GIS grids
│           │   ├── sangrur.geojson
│           │   ├── patiala.geojson
│           │   ├── jalandhar.geojson
│           │   ├── ludhiana.geojson
│           │   ├── karnal.geojson
│           │   ├── kurukshetra.geojson
│           │   ├── kaithal.geojson
│           │   └── sirsa.geojson
│           └── groundwater_timeseries.json  # 15-year CGWB monitoring records (2010–2024)
│
├── frontend/                                # Vite + React 18 Web Application
│   ├── index.html                           # Entry HTML with Google Fonts & SEO tags
│   ├── package.json                         # Frontend dependencies (leaflet, recharts, lucide)
│   ├── vite.config.js                       # Vite build configuration
│   └── src/
│       ├── main.jsx                         # React entry point
│       ├── App.jsx                          # React Router routes (/ and /district/:id)
│       ├── index.css                        # Design system, glassmorphism, Leaflet styles
│       ├── utils/
│       │   └── api.js                       # REST API client wrapper
│       ├── pages/
│       │   ├── RegionalOverview.jsx         # Screen 1: Dual-State Choropleth & Directory
│       │   └── DistrictDashboard.jsx        # Screen 2: Deep-Dive Decision Support Dashboard
│       └── components/
│           ├── Header.jsx                   # Branding header & state filter tabs
│           ├── RegionalChoropleth.jsx       # Leaflet interactive choropleth map
│           ├── DistrictTable.jsx            # Searchable & sortable directory table
│           ├── OverviewCards.jsx            # Hero stat cards (Depth, Decline, Blocks, Rain)
│           ├── CropRecommendation.jsx       # Crop diversification comparison matrix
│           ├── RechargeMap.jsx              # 500m GIS grid map & cell inspector
│           ├── ForecastChart.jsx            # Recharts multi-scenario line graph
│           └── ExplainabilityPanel.jsx      # Scientific references & methodology
│
├── scripts/                                 # Data preprocessing utilities
│   └── generate_geojsons.js                 # Boundary polygon & recharge grid generator
│
└── README.md                                # Quick start and running instructions
```

---

## 3. Mathematical Models & Algorithms

### 3.1 Crop Diversification Recommendation Formula
For candidate alternative crop $c$, current crop $c_{curr}$, and groundwater stress $S$:

$$\text{Suitability}(c) = \text{round}\left( W_w(S) \cdot S_{\text{water}}(c) + W_p(S) \cdot S_{\text{profit}}(c) + W_m(S) \cdot S_{\text{market}}(c) \right)$$

* **Stress-Adaptive Weights $W(S)$**:
  * *Over-exploited*: $W_w = 0.45, W_p = 0.35, W_m = 0.20$
  * *Critical*: $W_w = 0.40, W_p = 0.35, W_m = 0.25$
  * *Safe*: $W_w = 0.20, W_p = 0.55, W_m = 0.25$
* **Net Profit Calculation**:
  $$\text{Profit}(c, \text{State}) = (\text{Yield}_c \times \text{MSP}_c) + \text{Subsidy}_{\text{State}}(c) - \text{Cost}_c$$

### 3.2 GIS Recharge Suitability Overlay (500m Grid)
For cell $i$ with coordinates $(\text{lat}_i, \text{lon}_i)$:

$$\text{Suitability}_i = 0.30 \cdot S_{\text{soil}} + 0.25 \cdot S_{\text{slope}} + 0.20 \cdot S_{\text{rain}} + 0.15 \cdot S_{\text{elev}} + 0.10 \cdot S_{\text{landuse}}$$

* **Zone Classification**:
  * $\ge 72$: **High Suitability (Green Zone)** ➔ Recharge Shaft with Injection Bore / Percolation Pit
  * $45 - 71$: **Moderate Suitability (Yellow Zone)** ➔ Recharge Trench / Pond Renovation
  * $< 45$: **Low Suitability (Red Zone)** ➔ Site Assessment Required

### 3.3 Groundwater Linear Trend & Scenario Model
Fitted using Ordinary Least Squares on points $(t_k, y_k)$ for $k \in [2010, 2024]$:

$$y_{\text{baseline}}(t) = \hat{\beta}_1 \cdot t + \hat{\beta}_0$$
$$y_{\text{intervention}}(t) = y_{\text{baseline}}(t) - (t - 2024) \times (\Delta_{\text{recharge}} + \Delta_{\text{crop\_switch}})$$

* $\Delta_{\text{recharge}} = 0.45 \text{ m/yr}$ (replenishment factor)
* $\Delta_{\text{crop\_switch}} = 0.38 \text{ m/yr}$ (draft reduction factor)
