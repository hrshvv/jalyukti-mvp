const timeSeriesData = require('../data/processed/groundwater_timeseries.json');
const interventionConfig = require('../data/config/intervention_params.json');
const districts = require('../data/config/districts_meta.json');

class GroundwaterForecastEngine {
  constructor() {
    this.history = timeSeriesData;
    this.params = interventionConfig;
    this.districts = districts;
  }

  fitLinearRegression(points) {
    const n = points.length;
    if (n < 2) return { slope: 0, intercept: 0, r2: 0, stdErr: 0 };

    let sumX = 0, sumY = 0, sumXY = 0, sumX2 = 0;
    for (const p of points) {
      sumX += p.x;
      sumY += p.y;
      sumXY += p.x * p.y;
      sumX2 += p.x * p.x;
    }

    const slope = (n * sumXY - sumX * sumY) / (n * sumX2 - sumX * sumX);
    const intercept = (sumY - slope * sumX) / n;

    // Calculate R-squared and Standard Error
    const meanY = sumY / n;
    let ssTot = 0, ssRes = 0;
    for (const p of points) {
      const pred = slope * p.x + intercept;
      ssTot += Math.pow(p.y - meanY, 2);
      ssRes += Math.pow(p.y - pred, 2);
    }
    const r2 = ssTot > 0 ? Math.max(0, 1 - (ssRes / ssTot)) : 1;
    const stdErr = Math.sqrt(ssRes / (n - 2 || 1));

    return { slope, intercept, r2, stdErr };
  }

  forecast(districtId, horizonYears = 10) {
    const series = this.history[districtId.toLowerCase()];
    const district = this.districts.find(d => d.id.toLowerCase() === districtId.toLowerCase());

    if (!series || series.length === 0) {
      throw new Error(`Time series for district '${districtId}' not found.`);
    }

    const points = series.map(d => ({ x: d.year, y: d.avg_depth_mbgl }));
    const model = this.fitLinearRegression(points);

    const lastYear = series[series.length - 1].year;
    const lastDepth = series[series.length - 1].avg_depth_mbgl;

    const rechargeBenefit = this.params.recharge_benefit_m_per_year;
    const cropBenefit = this.params.crop_switch_benefit_m_per_year;
    const totalAnnualBenefit = rechargeBenefit + cropBenefit;

    const baselineForecast = [];
    const interventionForecast = [];
    const combinedChartData = [];

    // Historical points in chart format
    series.forEach(item => {
      combinedChartData.push({
        year: item.year,
        historical: item.avg_depth_mbgl,
        baseline: null,
        intervention: null,
        confidenceUpper: null,
        confidenceLower: null
      });
    });

    // Forecast points
    for (let i = 1; i <= horizonYears; i++) {
      const fYear = lastYear + i;
      const rawBaseline = model.slope * fYear + model.intercept;
      const baselineVal = Number(Math.max(2.0, rawBaseline).toFixed(2));
      
      // Intervention scenario slows down or stabilizes depletion
      const cumulativeBenefit = totalAnnualBenefit * i;
      const interventionVal = Number(Math.max(2.0, rawBaseline - cumulativeBenefit).toFixed(2));

      // 95% Confidence Band (approx ~ 1.96 * stdErr)
      const confBound = Number((1.96 * model.stdErr * Math.sqrt(1 + 1 / series.length + Math.pow(i, 2) / 20)).toFixed(2));

      baselineForecast.push({ year: fYear, depth_mbgl: baselineVal });
      interventionForecast.push({ year: fYear, depth_mbgl: interventionVal });

      combinedChartData.push({
        year: fYear,
        historical: null,
        baseline: baselineVal,
        intervention: interventionVal,
        confidenceUpper: Number((baselineVal + confBound).toFixed(2)),
        confidenceLower: Number((baselineVal - confBound).toFixed(2))
      });
    }

    const netDepthSavedByEnd = Number((baselineForecast[horizonYears - 1].depth_mbgl - interventionForecast[horizonYears - 1].depth_mbgl).toFixed(2));

    return {
      district_id: district ? district.id : districtId,
      district_name: district ? district.name : districtId,
      state: district ? district.state : "Punjab/Haryana",
      horizon_years: horizonYears,
      historical: series,
      baseline_forecast: baselineForecast,
      intervention_forecast: interventionForecast,
      chart_data: combinedChartData,
      impact_summary: {
        current_depth_mbgl: lastDepth,
        projected_baseline_depth_mbgl: baselineForecast[horizonYears - 1].depth_mbgl,
        projected_intervention_depth_mbgl: interventionForecast[horizonYears - 1].depth_mbgl,
        water_table_depth_saved_meters: netDepthSavedByEnd,
        annual_decline_rate_m: Number(model.slope.toFixed(3)),
        model_r_squared: Number(model.r2.toFixed(3))
      },
      assumptions: {
        recharge_structure_replenishment_m_yr: rechargeBenefit,
        crop_diversification_draft_reduction_m_yr: cropBenefit,
        combined_annual_restoration_m_yr: totalAnnualBenefit
      },
      disclaimer: this.params.disclaimer
    };
  }
}

module.exports = new GroundwaterForecastEngine();
