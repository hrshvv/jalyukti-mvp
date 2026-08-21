# JalYukti — AI-Powered Groundwater & Agricultural Decision-Support MVP (Punjab & Haryana)

## 1. MVP Summary

**JalYukti (जल-युक्ति)** is a hackathon MVP delivering an end-to-end decision-support system for groundwater restoration and crop diversification across the agricultural heartland of India: **all 45 districts of Punjab (23) and Haryana (22)**. 

It unifies three core modules:

| Module | Purpose | Core Method |
|--------|---------|-------------|
| **A: Crop-Switch Recommender** | Recommend viable, water-saving alternatives to flood-irrigated Paddy | Multi-attribute weighted scoring algorithm (Water, Profit, MSP, Policy Subsidies) |
| **B: Recharge-Site Planner** | Pinpoint high-potential artificial groundwater recharge sites | Multi-criteria GIS weighted overlay (Soil, Slope, Rainfall, Land Use) |
| **C: Groundwater Forecast** | Project water table trajectory with vs. without interventions | Linear regression with scenario branching and confidence intervals |

The MVP prioritizes: **Working end-to-end flow > sheer number of features**. Every screen, filter, and API response is engineered for an impactful, rock-solid 3–5 minute live hackathon demonstration.

---

## 2. Target Region: Punjab & Haryana

### Why Punjab & Haryana?

| Criterion | Regional Relevance | Justification |
|-----------|--------------------|---------------|
| Groundwater Depletion | ★★★★★ (Critical) | The epicentre of India's groundwater emergency: **~78% of Punjab's** and **~60% of Haryana's** assessment units are classified as **Over-exploited** by CGWB. |
| The "Paddy Trap" | ★★★★★ (High Impact) | Semi-arid terrain growing flood-irrigated Paddy (1,400–1,800 mm water requirement), propelled by 100% procurement at MSP and subsidized power. |
| Policy Receptivity | ★★★★★ | Active state diversification initiatives exist, such as Haryana's ***Mera Pani Meri Virasat* (₹7,000/acre subsidy)** and Punjab's crop diversification drives for Maize, Moong, and Cotton. |
| Data Availability | ★★★★★ | Extensive CGWB and NWIC well monitoring records, clear district boundaries, and consistent NASA POWER/SoilGrids coverage. |
| Hackathon Storyline | ★★★★★ | Solving for Punjab & Haryana tackles the most famous and urgent agricultural water challenge in South Asia. |

### Agro-Climatic Sub-Regions

| State | Region | Key Districts | Primary Problem | Dominant Crops |
|-------|--------|---------------|-----------------|----------------|
| **Punjab** | **Central / Malwa** | Sangrur, Barnala, Patiala, Ludhiana, Moga, Bathinda | Severe aquifer depletion (>0.8m/yr drop) | Paddy (Puzhakkal/Non-Basmati), Wheat |
| **Punjab** | **Majha & Doaba** | Amritsar, Jalandhar, Kapurthala, Gurdaspur | High groundwater draft, heavy tube-well density | Paddy, Wheat, Potato, Maize |
| **Punjab** | **South-West** | Fazilka, Muktsar, Mansa | Depletion alongside pockets of water-logging/salinity | Cotton, Paddy, Wheat |
| **Haryana** | **GT-Belt & North** | Karnal, Kurukshetra, Kaithal, Panipat, Sonipat, Ambala | Deep water tables (>25–35 mbgl), over-drafting | Paddy (Basmati & PR), Wheat, Sugarcane |
| **Haryana** | **Central & Western** | Jind, Hisar, Sirsa, Fatehabad | Declining water levels, mixed cotton-paddy zone | Cotton, Paddy, Wheat, Mustard |
| **Haryana** | **Southern & NCR** | Mahendragarh, Rewari, Gurugram, Jhajjar | Arid, low rainfall, rocky aquifers | Bajra, Mustard, Wheat |

### Priority Districts for Full Data Processing (Tiered Strategy)

| Tier | Districts | Data Depth | Recharge Map |
|------|-----------|-----------|--------------|
| **Tier 1 (8 Priority Districts)** | **Punjab:** Sangrur, Patiala, Jalandhar, Ludhiana<br>**Haryana:** Karnal, Kurukshetra, Kaithal, Sirsa | Full real-world CGWB time-series, DEM-derived slope/elevation, SoilGrids sand/clay content, full 500m grid | ✅ Full GeoJSON grid with cell-by-cell interactive popups |
| **Tier 2 (Remaining 37 Districts)** | All other districts across Punjab (19) & Haryana (18) | District-level CGWB stats, regional crop recommendation, 10-year forecast | ⚡ District-level aggregate suitability score (lightweight) |

---

## 3. User Journey

```mermaid
flowchart TD
    A["🏠 Open JalYukti Platform"] --> B["🗺️ Regional Choropleth: Punjab & Haryana"]
    B --> C["Filter by State (All / Punjab / Haryana) or Stress Category"]
    C --> D["Click a Critical District (e.g., Sangrur or Karnal)"]
    D --> E["📊 District Dashboard loads"]
    E --> F["Overview Cards: GW Depth, Decline Rate, Stress Level, Annual Rainfall"]
    F --> G["🌾 Crop-Switch Recommendation Section"]
    G --> H["Select Current Crop: Paddy (Non-Basmati / PR-126)"]
    H --> I["System Evaluates: Maize / Cotton / Bajra / Moong / Soybean"]
    I --> J["View Comparative Metrics (Water Saved: ~65%, Profit Trade-off, MSP / Subsidies)"]
    J --> K["Read Plain-Language Decision Rationale"]
    K --> L["🗺️ Interactive Recharge Suitability Map (Tier 1)"]
    L --> M["Inspect High-Suitability (Green) Zones"]
    M --> N["Click cell ➔ View Soil/Slope Breakdown + Suggested Structure (Percolation Pit / Shaft)"]
    N --> O["📈 Groundwater 10-Year Trajectory"]
    O --> P["Toggle: Business-as-Usual vs. Intervention (Crop Switch + Recharge)"]
    P --> Q["🔄 Seamlessly Switch to another District (e.g., Sirsa, Ludhiana, Mahendragarh)"]
```

---

## 4. System Architecture

```mermaid
graph TB
    subgraph Frontend["Frontend (Vite + React 18 + Tailwind)"]
        StateMap["Dual-State Regional Choropleth Map"]
        DistrictDash["District Analytics Dashboard"]
        CropCard["Crop Recommendation & Trade-off View"]
        RechargeViewer["Leaflet GIS Heatmap & Popup Inspector"]
        ForecastChart["Scenario Forecast Visualizer (Recharts)"]
    end

    subgraph Backend["Backend (FastAPI Python)"]
        API["REST API Router"]
        CropEng["Crop Diversification Engine"]
        RechargeEng["Recharge Site Suitability Engine"]
        ForecastEng["Groundwater Trend & Scenario Engine"]
    end

    subgraph DataStore["Data Layer (SQLite + GeoJSON)"]
        DB["jalyukti.db (SQLite: 45 Districts, Historical GW, Crops)"]
        GeoBoundaries["Boundaries GeoJSON (Punjab & Haryana 45 districts)"]
        GeoRecharge["Tier-1 High-Res Recharge GeoJSONs"]
        Config["Config JSON (Weights, MSP 2024-25, Subsidies)"]
    end

    StateMap --> API
    DistrictDash --> API
    CropCard --> API
    RechargeViewer --> API
    ForecastChart --> API
    
    API --> CropEng
    API --> RechargeEng
    API --> ForecastEng
    
    CropEng --> DB
    CropEng --> Config
    RechargeEng --> GeoRecharge
    RechargeEng --> DB
    ForecastEng --> DB
    API --> GeoBoundaries
```

---

## 5. Tech Stack

### Frontend
* **Vite + React 18**: Fast development, modular architecture.
* **React Router v6**: Client-side routing between Regional Overview (`/`) and District Dashboard (`/district/:id`).
* **React-Leaflet + Leaflet**: Interactive map rendering for the 45-district choropleth and the 500m recharge grid cells.
* **Recharts**: Responsive multi-scenario line charts with shaded confidence bands.
* **Lucide React**: Clean dashboard iconography.
* **Tailwind CSS / Vanilla CSS**: Dark/slate glassmorphic dashboard theme.

### Backend
* **FastAPI (Python 3.11+)**: Asynchronous endpoints, Pydantic type validation, automatic Swagger/OpenAPI docs (`/docs`).
* **SQLite (`sqlite3`)**: Zero-maintenance, single-file embedded database containing all 45 district profiles, historical time series (2010–2024), and crop economic matrices.
* **Pandas & NumPy**: Data normalization, weighted matrix transformations, and aggregations.
* **Scikit-learn**: Ordinary Least Squares (Linear Regression) for per-district trend modeling.
* **GZip Middleware**: Compressing GeoJSON payloads for snappy frontend transitions.

---

## 6. Data Sources & Acquisition

| # | Dataset | Source | Coverage / Details | Status |
|---|---------|--------|---------------------|--------|
| 1 | **Groundwater Level Time Series (2010–2024)** | CGWB / NWIC Portal (nwic.gov.in) & India-WRIS | Well-level pre/post-monsoon monitoring records aggregated by district for Punjab & Haryana | ✅ Standard CGWB yearly records |
| 2 | **Dynamic Groundwater Assessment Categories** | CGWB National Compilation Report 2024 / IN-GRES | Categorization: *Over-exploited*, *Critical*, *Semi-critical*, *Safe* | ✅ Official Government Data |
| 3 | **District Boundary GeoJSON** | Datameet / geoBoundaries | 45 districts of Punjab (23) and Haryana (22) | ✅ Readily Available |
| 4 | **DEM Elevation & Slope** | NASA SRTM 1 Arc-Second (USGS EarthExplorer) | Tiles covering Lat 27.5°–32.5°N, Lon 73.8°–77.6°E | ✅ Free Open GeoTIFFs |
| 5 | **Soil Texture & Permeability** | ISRIC SoilGrids 250m | Sand, Silt, and Clay fractions across Punjab & Haryana alluvial plains | ✅ Open WebDAV / GeoTIFF |
| 6 | **Rainfall Statistics** | NASA POWER Agroclimatology API | Historical monthly precipitation batch-queried for 45 district centroids | ✅ Free API (No key required) |
| 7 | **Crop Water Requirement & Economics** | FAO CROPWAT, PAU Ludhiana & HAU Hisar bulletins | Water consumption (mm), CACP cost of cultivation, yield per ha | ✅ Published Research Benchmarks |
| 8 | **MSP & Diversification Incentives (2024-25)** | Ministry of Agriculture & State Portals | MSP 2024-25 + Haryana *Mera Pani Meri Virasat* (₹7,000/acre) + Punjab DSR bonus | ✅ Official Govt Releases |

---

## 7. Data Preprocessing Pipeline

```mermaid
flowchart LR
    subgraph RawData["Raw Inputs"]
        R1["45 District Boundaries"]
        R2["CGWB Well CSVs"]
        R3["NASA SRTM DEM"]
        R4["SoilGrids Sand %"]
        R5["NASA POWER Rainfall"]
    end

    subgraph Scripts["Preprocessing (scripts/)"]
        P1["preprocess_boundaries.py"]
        P2["preprocess_groundwater.py"]
        P3["preprocess_dem_soil.py"]
        P4["preprocess_rainfall.py"]
        P5["generate_recharge_grids.py"]
        P6["build_sqlite_db.py"]
    end

    subgraph Outputs["Processed Storage"]
        O1["jalyukti.db (SQLite)"]
        O2["boundaries/punjab_haryana.geojson"]
        O3["recharge/{district_id}.geojson (Tier 1)"]
    end

    R1 --> P1 --> O2
    R2 --> P2 --> P6
    R3 & R4 --> P3 --> P5 --> O3
    R5 --> P4 --> P6
    P1 --> P6
    P6 --> O1
```

### Crop Data Reference Table (Punjab & Haryana Focus)

```json
[
  {
    "name": "Paddy (Non-Basmati / PR)",
    "water_req_mm": 1600,
    "msp_per_quintal": 2320,
    "avg_yield_quintal_per_ha": 65,
    "cost_of_cultivation_per_ha": 58000,
    "market_stability": "High",
    "season": "Kharif",
    "subsidy_eligible": false,
    "regions": ["all"]
  },
  {
    "name": "Paddy (Basmati)",
    "water_req_mm": 1350,
    "msp_per_quintal": 3600,
    "avg_yield_quintal_per_ha": 40,
    "cost_of_cultivation_per_ha": 62000,
    "market_stability": "High",
    "season": "Kharif",
    "subsidy_eligible": false,
    "regions": ["gt_belt", "majha_doaba"]
  },
  {
    "name": "Maize (Kharif)",
    "water_req_mm": 550,
    "msp_per_quintal": 2225,
    "avg_yield_quintal_per_ha": 48,
    "cost_of_cultivation_per_ha": 42000,
    "market_stability": "High",
    "season": "Kharif",
    "subsidy_eligible": true,
    "regions": ["all"]
  },
  {
    "name": "Cotton (Bt)",
    "water_req_mm": 700,
    "msp_per_quintal": 7121,
    "avg_yield_quintal_per_ha": 20,
    "cost_of_cultivation_per_ha": 52000,
    "market_stability": "High",
    "season": "Kharif",
    "subsidy_eligible": true,
    "regions": ["south_west_punjab", "western_haryana"]
  },
  {
    "name": "Bajra (Pearl Millet)",
    "water_req_mm": 380,
    "msp_per_quintal": 2625,
    "avg_yield_quintal_per_ha": 30,
    "cost_of_cultivation_per_ha": 28000,
    "market_stability": "High",
    "season": "Kharif",
    "subsidy_eligible": true,
    "regions": ["southern_haryana", "western_haryana"]
  },
  {
    "name": "Moong (Green Gram)",
    "water_req_mm": 300,
    "msp_per_quintal": 8682,
    "avg_yield_quintal_per_ha": 11,
    "cost_of_cultivation_per_ha": 26000,
    "market_stability": "Medium",
    "season": "Kharif",
    "subsidy_eligible": true,
    "regions": ["all"]
  },
  {
    "name": "Soybean",
    "water_req_mm": 500,
    "msp_per_quintal": 4892,
    "avg_yield_quintal_per_ha": 22,
    "cost_of_cultivation_per_ha": 32000,
    "market_stability": "Medium",
    "season": "Kharif",
    "subsidy_eligible": true,
    "regions": ["malwa", "gt_belt"]
  }
]
```

---

## 8. Core Algorithms

### 8.1 Crop Recommendation Algorithm

The algorithm determines the best replacement crop for a farmer in district $D$ currently growing crop $C_{curr}$ under groundwater stress level $S$:

$$\text{Final Score} = (S_{water} \times W_{w}) + (S_{profit} \times W_{p}) + (S_{market} \times W_{m})$$

Where base weights:
* $W_{w} = 0.35$ (Water saving score)
* $W_{p} = 0.40$ (Profitability score, including state diversification subsidies)
* $W_{m} = 0.25$ (Market assurance score)

**Stress Adaptive Shifting:**
* If District Stress is **Over-exploited / Critical**: $W_{w} \leftarrow 0.45, W_{p} \leftarrow 0.35, W_{m} \leftarrow 0.20$.
* If State is Haryana and alternative is eligible: include ₹17,500/ha (~₹7,000/acre) *Mera Pani Meri Virasat* subsidy in net profit calculation.

**Hard Filters:**
1. Alternative crop must consume strictly less water than $C_{curr}$ (unless stress is Safe).
2. Profit drop must not exceed 35% after accounting for subsidies.
3. Crop must be agronomically verified for the district's sub-region.

### 8.2 Recharge Site Suitability Algorithm (Multi-Criteria GIS)

For each 500m × 500m cell in Tier 1 districts:

$$\text{Suitability Score} = (S_{soil} \times 0.30) + (S_{slope} \times 0.25) + (S_{rain} \times 0.20) + (S_{elevation} \times 0.15) + (S_{landuse} \times 0.10)$$

* **$S_{soil}$**: High sand % (alluvial plain) = 80–100; Clay loam = 30–50; Heavy clay = 10.
* **$S_{slope}$**: 0–2° (flat canal command) = 100; 2–5° = 75; >10° = 20.
* **$S_{rain}$**: Normalized against Punjab & Haryana range (300mm to 1100mm).
* **Masking**: Built-up urban zones (Ludhiana city, Karnal town, etc.) and water bodies are masked ($Score = 0$).

**Structure Assignment Rules:**
* Flat alluvial terrain + high soil score ($\ge 75$): **Recharge Shaft / Percolation Pit**.
* Gentle slope (2–5°) + moderate permeability: **Check Dam / Recharge Trench**.
* Depressed agricultural / community pond zone: **Village Pond Renovation / Injection Well**.

### 8.3 Groundwater Forecast Model

* Per-district Linear Regression fitted across historical observations $t \in [2010, 2024]$:

$$\text{Depth}(t) = \beta_0 + \beta_1 \cdot t$$

* **Baseline (No Action):** $\text{Depth}_{base}(t) = \hat{\beta}_0 + \hat{\beta}_1 \cdot t$ (continued depletion).
* **Intervention Scenario:** 
  $$\text{Depth}_{interv}(t) = \text{Depth}_{base}(t) - \sum_{k=1}^{t - t_0} (\Delta_{\text{recharge}} + \Delta_{\text{crop\_switch}})$$
  * $\Delta_{\text{recharge}} = 0.45 \text{ m/yr}$ (assumed replenishment factor)
  * $\Delta_{\text{crop\_switch}} = 0.35 \text{ m/yr}$ (assumed draft reduction factor)

---

## 9. Backend API Specifications

| Method | Route | Description |
|---|---|---|
| `GET` | `/api/regional-overview` | Summary stats + GeoJSON for all 45 districts (Punjab & Haryana) |
| `GET` | `/api/districts` | Searchable list of all 45 districts with basic metrics and stress status |
| `GET` | `/api/dashboard/{district_id}` | Complete overview cards and parameters for a selected district |
| `GET` | `/api/crop-recommendation/{district_id}` | Crop alternatives matrix, ranking scores, trade-offs, and text rationale |
| `GET` | `/api/recharge-sites/{district_id}` | High-res 500m GeoJSON grid (Tier 1) or aggregate suitability metrics (Tier 2) |
| `GET` | `/api/groundwater-forecast/{district_id}` | Historical data + 10-year baseline vs. intervention projection series |
| `GET` | `/api/health` | Service health status check |

---

## 10. Frontend User Interface Layout

### Screen 1: Regional Overview (`/`)
* **Top Header:** JalYukti Logo, State Filter Pills (`All (45)`, `Punjab (23)`, `Haryana (22)`), CGWB Stress Legend.
* **Key Metric Banners:** Total Over-exploited Districts (32/45), Average Regional Groundwater Depth (19.4 mbgl), Annual Draft Ratio (164%).
* **Interactive Regional Choropleth:** Map of Punjab & Haryana with color-coded boundaries (Red: Over-exploited, Orange: Critical, Yellow: Semi-critical, Green: Safe).
* **District Explorer Table:** Fast search/filter table listing districts with quick-click navigation.

### Screen 2: District Decision Dashboard (`/district/:id`)
* **Breadcrumb Navigation:** `← Back to Regional Overview` + District Switcher Dropdown.
* **District Hero Cards:** Current Water Level (mbgl), Annual Decline (m/yr), CGWB Stress Badge, Annual Rainfall (mm).
* **Section 1: Crop Diversification Engine:** Current crop selector (defaults to Paddy), interactive candidate cards with Water Saved %, Profit Change %, Subsidy Tags, and plain-language explanation.
* **Section 2: GIS Artificial Recharge Explorer:** Interactive Leaflet canvas rendering suitability zones (Tier 1), click-to-inspect cell parameters, and recommended structures.
* **Section 3: 10-Year Water Table Forecast:** Interactive Recharts line graph comparing No-Action trajectory against Policy Intervention trajectory.
* **Methodology & Explainability Footer:** Source references (CGWB, PAU, HAU, NASA POWER, MSP 2024-25) and scientific disclaimers.

---

## 11. Testing & Validation Strategy

1. **Agronomic Verification:** Ensure that for Sangrur/Karnal, choosing Paddy does NOT recommend crops that use more water, and that recommendations reflect local agro-climatic feasibility.
2. **Subsidy Impact Test:** Validate that Haryana districts reflect *Mera Pani Meri Virasat* subsidy bonuses in net profit calculations.
3. **GeoJSON Performance:** Verify that regional and Tier 1 district GeoJSON payloads render in under 1 second using Leaflet vector rendering and GZip compression.
4. **Forecast Consistency:** Verify that intervention lines consistently show aquifer recovery or stabilization relative to baseline trends.

---

## 12. First 10 Tasks for Immediate Execution

| # | Task | Target Output | Est. Time |
|---|---|---|---|
| 1 | Setup project root directory structure (`frontend/`, `backend/`, `scripts/`, `data/`) | Clean scaffolding | 15 min |
| 2 | Initialize Vite React app + dependencies (`leaflet`, `react-leaflet`, `recharts`, `lucide-react`, `react-router-dom`) | Running frontend dev server | 20 min |
| 3 | Initialize FastAPI backend with CORS & GZip middleware | Running backend server at `:8000` | 20 min |
| 4 | Obtain & merge Punjab (23) + Haryana (22) boundary GeoJSON | `boundaries/punjab_haryana.geojson` | 45 min |
| 5 | Compile district metadata config for all 45 districts (lat/lon, region, dominant crop, stress category) | `config/districts_meta.json` | 60 min |
| 6 | Create crop economic reference dataset (Paddy, Maize, Cotton, Bajra, Moong, etc. with MSP & subsidies) | `config/crop_data.json` | 45 min |
| 7 | Generate historical groundwater time series and initialize SQLite DB | `data/processed/jalyukti.db` | 90 min |
| 8 | Build Regional Overview page with interactive Punjab-Haryana Leaflet choropleth map | Functional Map & District Table | 2.5 hrs |
| 9 | Implement `CropRecommendationEngine` with Punjab & Haryana subsidy logic | `/api/crop-recommendation/{id}` | 1.5 hrs |
| 10 | Implement `GroundwaterForecastEngine` and integrate Recharts on District Dashboard | Interactive forecast charts | 1.5 hrs |
