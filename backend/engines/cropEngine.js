const crops = require('../data/config/crop_data.json');
const districts = require('../data/config/districts_meta.json');

/**
 * JalYukti Crop Diversification Recommendation Engine
 * Evaluates water savings, net farmer profitability (with state subsidies),
 * market stability, and regional agro-climatic suitability.
 */
class CropRecommendationEngine {
  constructor() {
    this.crops = crops;
    this.districts = districts;
  }

  getDistrict(districtId) {
    return this.districts.find(d => d.id.toLowerCase() === districtId.toLowerCase());
  }

  getCrop(cropNameOrId) {
    return this.crops.find(c => 
      c.id.toLowerCase() === cropNameOrId.toLowerCase() ||
      c.name.toLowerCase() === cropNameOrId.toLowerCase()
    );
  }

  calculateNetProfit(crop, state) {
    const revenue = (crop.avg_yield_quintal_per_ha * crop.msp_per_quintal);
    let subsidy = 0;
    if (state.toLowerCase() === 'haryana') {
      subsidy = crop.subsidy_haryana_per_ha || 0;
    } else if (state.toLowerCase() === 'punjab') {
      subsidy = crop.subsidy_punjab_per_ha || 0;
    }
    return (revenue + subsidy) - crop.cost_of_cultivation_per_ha;
  }

  isRegionEligible(crop, districtRegion) {
    if (!crop.regions || crop.regions.includes('all')) return true;
    const normRegion = districtRegion.toLowerCase().replace(/[^a-z0-9]/g, '_');
    return crop.regions.some(r => normRegion.includes(r) || r.includes(normRegion));
  }

  recommend(districtId, currentCropName = null) {
    const district = this.getDistrict(districtId);
    if (!district) {
      throw new Error(`District '${districtId}' not found.`);
    }

    const currentCrop = currentCropName 
      ? this.getCrop(currentCropName) 
      : this.getCrop(district.dominant_kharif);

    if (!currentCrop) {
      throw new Error(`Current crop '${currentCropName}' not recognized.`);
    }

    const currentProfit = this.calculateNetProfit(currentCrop, district.state);
    const stress = district.stress;

    // Adaptive weights based on groundwater crisis
    let weights = { water: 0.35, profit: 0.40, market: 0.25 };
    if (stress === 'Over-exploited') {
      weights = { water: 0.45, profit: 0.35, market: 0.20 };
    } else if (stress === 'Critical') {
      weights = { water: 0.40, profit: 0.35, market: 0.25 };
    } else if (stress === 'Safe') {
      weights = { water: 0.20, profit: 0.55, market: 0.25 };
    }

    // Filter candidate alternatives (same season: Kharif for Paddy)
    const candidates = this.crops.filter(c => 
      c.id !== currentCrop.id &&
      c.season === currentCrop.season &&
      this.isRegionEligible(c, district.region)
    );

    const scored = candidates.map(alt => {
      const altProfit = this.calculateNetProfit(alt, district.state);
      const waterSavedMm = currentCrop.water_req_mm - alt.water_req_mm;
      const waterSavedPct = Number(((waterSavedMm / currentCrop.water_req_mm) * 100).toFixed(1));
      const profitChangePct = Number((((altProfit - currentProfit) / Math.abs(currentProfit)) * 100).toFixed(1));

      // 1. Water Saving Score (0 - 100)
      let waterScore = 0;
      if (waterSavedPct >= 65) waterScore = 100;
      else if (waterSavedPct >= 50) waterScore = 85;
      else if (waterSavedPct >= 30) waterScore = 65;
      else if (waterSavedPct >= 10) waterScore = 40;
      else if (waterSavedPct >= 0) waterScore = 20;
      else waterScore = 0;

      // 2. Profitability Score (0 - 100)
      let profitScore = 0;
      if (profitChangePct >= 10) profitScore = 100;
      else if (profitChangePct >= 0) profitScore = 90;
      else if (profitChangePct >= -10) profitScore = 75;
      else if (profitChangePct >= -25) profitScore = 55;
      else if (profitChangePct >= -40) profitScore = 30;
      else profitScore = 10;

      // 3. Market Stability Score
      const marketScore = alt.market_stability === 'High' ? 100 : alt.market_stability === 'Medium' ? 70 : 40;

      const totalScore = Math.round(
        waterScore * weights.water +
        profitScore * weights.profit +
        marketScore * weights.market
      );

      // Generate explainability bullets
      const reasoning = [];
      if (waterSavedPct > 0) {
        reasoning.push(`Saves ~${waterSavedPct}% irrigation water (${alt.water_req_mm}mm vs. ${currentCrop.water_req_mm}mm).`);
      }
      if (district.state === 'Haryana' && alt.subsidy_haryana_per_ha > 0) {
        reasoning.push(`Eligible for Haryana 'Mera Pani Meri Virasat' subsidy (₹17,500/ha = ₹7,000/acre).`);
      } else if (district.state === 'Punjab' && alt.subsidy_punjab_per_ha > 0) {
        reasoning.push(`Qualifies for Punjab crop diversification incentive of ₹${alt.subsidy_punjab_per_ha.toLocaleString()}/ha.`);
      }
      if (profitChangePct >= 0) {
        reasoning.push(`Maintains strong profitability (+${profitChangePct}% margin compared to ${currentCrop.name}).`);
      } else if (profitChangePct >= -20) {
        reasoning.push(`Economically viable with modest margin variance (${profitChangePct}%), protected by MSP.`);
      }
      reasoning.push(`MSP Assured at ₹${alt.msp_per_quintal.toLocaleString()}/quintal.`);

      return {
        id: alt.id,
        name: alt.name,
        water_req_mm: alt.water_req_mm,
        water_saving_pct: waterSavedPct,
        profit_per_ha: Math.round(altProfit),
        profit_change_pct: profitChangePct,
        msp_per_quintal: alt.msp_per_quintal,
        suitability_score: totalScore,
        market_stability: alt.market_stability,
        subsidy_applied: district.state === 'Haryana' ? alt.subsidy_haryana_per_ha : alt.subsidy_punjab_per_ha,
        reasoning: reasoning
      };
    });

    // Sort by recommendation score descending
    scored.sort((a, b) => b.suitability_score - a.suitability_score);

    return {
      district_id: district.id,
      district_name: district.name,
      state: district.state,
      region: district.region,
      groundwater_stress: district.stress,
      current_crop: {
        id: currentCrop.id,
        name: currentCrop.name,
        water_req_mm: currentCrop.water_req_mm,
        profit_per_ha: Math.round(currentProfit),
        msp_per_quintal: currentCrop.msp_per_quintal
      },
      applied_weights: weights,
      recommendations: scored,
      benchmark_sources: "PAU Ludhiana, HAU Hisar, FAO CROPWAT & Govt MSP 2024-25"
    };
  }
}

module.exports = new CropRecommendationEngine();
