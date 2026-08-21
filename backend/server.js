const express = require('express');
const cors = require('cors');
const compression = require('compression');
const path = require('path');
const fs = require('fs');

const districts = require('./data/config/districts_meta.json');
const cropEngine = require('./engines/cropEngine');
const rechargeEngine = require('./engines/rechargeEngine');
const forecastEngine = require('./engines/forecastEngine');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(compression());
app.use(express.json());

// 1. Health Check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    service: 'JalYukti API',
    version: '1.0.0',
    coverage: 'Punjab & Haryana (45 Districts)',
    timestamp: new Date().toISOString()
  });
});

// 2. Regional Overview (Dual-State Summary & GeoJSON)
app.get('/api/regional-overview', (req, res) => {
  const { state } = req.query;
  let filtered = districts;
  if (state && state !== 'all') {
    filtered = districts.filter(d => d.state.toLowerCase() === state.toLowerCase());
  }

  const totalDistricts = filtered.length;
  const overExploited = filtered.filter(d => d.stress === 'Over-exploited').length;
  const critical = filtered.filter(d => d.stress === 'Critical').length;
  const semiCritical = filtered.filter(d => d.stress === 'Semi-critical').length;
  const safe = filtered.filter(d => d.stress === 'Safe').length;

  const avgDepth = Number((filtered.reduce((acc, d) => acc + d.gw_level_mbgl, 0) / totalDistricts).toFixed(1));
  const avgDecline = Number((filtered.reduce((acc, d) => acc + d.annual_decline_m, 0) / totalDistricts).toFixed(2));
  const avgRainfall = Math.round(filtered.reduce((acc, d) => acc + d.annual_rainfall_mm, 0) / totalDistricts);

  // Load geojson
  const geojsonPath = path.join(__dirname, 'data/processed/boundaries/punjab_haryana.geojson');
  let geojson = null;
  if (fs.existsSync(geojsonPath)) {
    geojson = JSON.parse(fs.readFileSync(geojsonPath, 'utf8'));
    if (state && state !== 'all') {
      geojson.features = geojson.features.filter(f => f.properties.state.toLowerCase() === state.toLowerCase());
    }
  }

  res.json({
    title: "JalYukti: Punjab & Haryana Subsurface Groundwater Assessment",
    state_filter: state || "all",
    summary: {
      total_districts: totalDistricts,
      punjab_count: filtered.filter(d => d.state === 'Punjab').length,
      haryana_count: filtered.filter(d => d.state === 'Haryana').length,
      over_exploited_count: overExploited,
      critical_count: critical,
      semi_critical_count: semiCritical,
      safe_count: safe,
      stress_percentage: Math.round(((overExploited + critical) / totalDistricts) * 100),
      avg_gw_depth_mbgl: avgDepth,
      avg_annual_decline_m: avgDecline,
      avg_annual_rainfall_mm: avgRainfall
    },
    districts: filtered,
    geojson: geojson
  });
});

// 3. District Directory
app.get('/api/districts', (req, res) => {
  const { state, stress, search } = req.query;
  let result = districts;

  if (state && state !== 'all') {
    result = result.filter(d => d.state.toLowerCase() === state.toLowerCase());
  }
  if (stress && stress !== 'all') {
    result = result.filter(d => d.stress.toLowerCase() === stress.toLowerCase());
  }
  if (search) {
    const q = search.toLowerCase();
    result = result.filter(d => 
      d.name.toLowerCase().includes(q) || 
      d.region.toLowerCase().includes(q) ||
      d.dominant_kharif.toLowerCase().includes(q)
    );
  }

  res.json({
    count: result.length,
    districts: result
  });
});

// 4. District Dashboard Summary
app.get('/api/dashboard/:district_id', (req, res) => {
  try {
    const districtId = req.params.district_id;
    const normalizedId = districtId.toLowerCase().trim().replace(/-/g, '_');
    const district = districts.find(d => 
      d.id.toLowerCase() === normalizedId || 
      d.id.toLowerCase().replace(/-/g, '_') === normalizedId ||
      d.name.toLowerCase() === districtId.toLowerCase().trim()
    );
    if (!district) {
      return res.status(404).json({ error: `District '${districtId}' not found.` });
    }

    res.json({
      district_id: district.id,
      district_name: district.name,
      state: district.state,
      region: district.region,
      coordinates: { lat: district.lat, lon: district.lon },
      groundwater_level_mbgl: district.gw_level_mbgl,
      groundwater_stress: district.stress,
      annual_decline_m: district.annual_decline_m,
      annual_rainfall_mm: district.annual_rainfall_mm,
      dominant_kharif: district.dominant_kharif,
      dominant_rabi: district.dominant_rabi,
      tier: district.tier,
      has_recharge_map: district.tier === 1,
      cgwb_blocks: {
        total: district.total_blocks,
        over_exploited: district.overexploited_blocks,
        pct_overexploited: Math.round((district.overexploited_blocks / district.total_blocks) * 100)
      },
      last_assessed: "CGWB National Compilation 2024"
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 5. Crop Recommendation Route
app.get('/api/crop-recommendation/:district_id', (req, res) => {
  try {
    const districtId = req.params.district_id;
    const currentCrop = req.query.current_crop;
    const result = cropEngine.recommend(districtId, currentCrop);
    res.json(result);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// 6. Recharge Sites Route
app.get('/api/recharge-sites/:district_id', (req, res) => {
  try {
    const districtId = req.params.district_id;
    const result = rechargeEngine.getRechargeData(districtId);
    res.json(result);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// 7. Groundwater Forecast Route
app.get('/api/groundwater-forecast/:district_id', (req, res) => {
  try {
    const districtId = req.params.district_id;
    const horizon = req.query.horizon ? parseInt(req.query.horizon, 10) : 10;
    const result = forecastEngine.forecast(districtId, horizon);
    res.json(result);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`🌊 JalYukti API Server running on port ${PORT}`);
  console.log(`📍 Serving 45 districts across Punjab & Haryana`);
});
