# 🌊 JalYukti (जल-युक्ति)

> **AI-Powered Subsurface Groundwater & Crop Diversification Intelligence for Punjab & Haryana**

---

## 📌 Problem Context

The Northwestern Indo-Gangetic plains—**Punjab & Haryana**—represent the ground-zero of India's groundwater crisis. Due to the high-water Rice-Wheat monoculture cycle:

- **~78% of assessment units in Punjab** and **~60% in Haryana** are classified as **Over-exploited** by the Central Ground Water Board (CGWB).
- Tube-wells are forced deeper each year (>25–35 meters below ground level).

**JalYukti** is a decision-support platform designed for state agricultural departments, district administrations, and water resource planners across **all 45 districts of Punjab (23) and Haryana (22)**.

---

## 🚀 Key Modules

1. **Regional Subsurface Assessment (Dual-State Choropleth):**
   - Interactive Leaflet-powered GIS choropleth covering 45 districts color-coded by CGWB stress category (_Over-exploited_, _Critical_, _Semi-critical_, _Safe_).
   - Searchable, sortable directory table with instant filtering by state, stress level, depth, and crop.
2. **Crop-Switch Recommendation Engine:**
   - Multi-criteria optimization algorithm evaluating alternative crops (Maize, Cotton, Bajra, Moong, Soybean, Mustard).
   - Real economic trade-off analysis factoring in 2024-25 MSP and state diversification subsidies (e.g., Haryana's _Mera Pani Meri Virasat_ ₹17,500/ha / ₹7,000/acre subsidy).
   - Explainable AI rationales for every recommendation.
3. **GIS Artificial Recharge Site Planner:**
   - 500m high-resolution multi-layer weighted overlay (Soil Permeability 30%, Slope 25%, Rainfall 20%, Elevation 15%, Land Use 10%).
   - Click-to-inspect cell parameters and specific structure recommendations (Recharge Shafts with Injection Bores, Percolation Pits, Check Dams).
4. **10-Year Groundwater Trajectory Forecast:**
   - Ordinary Least Squares (OLS) linear regression model fitted across 15 years of CGWB historical monitoring well records (2010–2024).
   - Interactive multi-scenario simulation comparing Business-as-Usual decline vs. JalYukti Policy Interventions, with 95% confidence intervals.

---

## 🛠️ Quick Start

### 1. Prerequisites

- **Node.js**: v18+ (tested on Node v24)

### 2. Start the Backend API

```bash
cd backend
npm install
node server.js
```

- Backend starts at `http://localhost:5000`
- Health Check: `http://localhost:5000/api/health`

### 3. Start the Frontend Application

```bash
cd frontend
npm install
npm run dev
```

- Frontend launches at `http://localhost:5173`

---

## 📊 API Endpoints

| Method | Route                                    | Description                                                      |
| ------ | ---------------------------------------- | ---------------------------------------------------------------- |
| `GET`  | `/api/health`                            | Service health status                                            |
| `GET`  | `/api/regional-overview?state=all`       | Dual-state summary metrics + 45-district GeoJSON                 |
| `GET`  | `/api/districts`                         | Searchable directory of all 45 districts                         |
| `GET`  | `/api/dashboard/:district_id`            | District hero overview cards and metrics                         |
| `GET`  | `/api/crop-recommendation/:district_id`  | Crop diversification recommendations and trade-offs              |
| `GET`  | `/api/recharge-sites/:district_id`       | 500m GIS suitability grid (Tier 1) or aggregate summary (Tier 2) |
| `GET`  | `/api/groundwater-forecast/:district_id` | 10-year baseline vs. intervention scenario projections           |

---

## 📚 Data References

- **Central Ground Water Board (CGWB) & NWIC**: National Compilation of Dynamic Groundwater Resources of India (2024).
- **NASA SRTM 1 Arc-Second**: Global Elevation & Slope Rasters.
- **ISRIC SoilGrids 250m**: Soil Sand/Clay Permeability Metrics.
- **NASA POWER API**: Regional Agroclimatology Precipitation Time Series.
- **Ministry of Agriculture & Farmers Welfare**: Minimum Support Prices (MSP) 2024-25.
- **State Schemes**: Haryana _Mera Pani Meri Virasat_ & Punjab Crop Diversification incentives.

# jalyukti-mvp
