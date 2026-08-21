import numpy as np
from typing import Dict, Any, List
from data_loader import load_json

class GroundwaterForecastEngine:
    def __init__(self):
        self.history = load_json("processed/groundwater_timeseries.json")
        self.params = load_json("config/intervention_params.json")
        self.districts = load_json("config/districts_meta.json")

    def forecast(self, district_id: str, horizon_years: int = 10) -> Dict[str, Any]:
        d_id = district_id.lower()
        series = self.history.get(d_id)
        district = next((d for d in self.districts if d["id"].lower() == d_id), None)

        if not series:
            raise ValueError(f"Time series for district '{district_id}' not found.")

        years = np.array([item["year"] for item in series], dtype=float)
        levels = np.array([item["avg_depth_mbgl"] for item in series], dtype=float)

        # Fit OLS Linear Regression
        A = np.vstack([years, np.ones(len(years))]).T
        slope, intercept = np.linalg.lstsq(A, levels, rcond=None)[0]

        # R-squared & standard error
        residuals = levels - (slope * years + intercept)
        ss_res = np.sum(residuals**2)
        ss_tot = np.sum((levels - np.mean(levels))**2)
        r2 = max(0.0, 1.0 - (ss_res / ss_tot)) if ss_tot > 0 else 1.0
        std_err = np.sqrt(ss_res / max(1, len(years) - 2))

        last_year = int(years[-1])
        last_depth = float(levels[-1])

        recharge_benefit = float(self.params.get("recharge_benefit_m_per_year", 0.45))
        crop_benefit = float(self.params.get("crop_switch_benefit_m_per_year", 0.38))
        total_benefit = recharge_benefit + crop_benefit

        baseline_forecast = []
        intervention_forecast = []
        chart_data = []

        for item in series:
            chart_data.append({
                "year": item["year"],
                "historical": item["avg_depth_mbgl"],
                "baseline": None,
                "intervention": None,
                "confidenceUpper": None,
                "confidenceLower": None
            })

        for i in range(1, horizon_years + 1):
            f_year = last_year + i
            raw_base = slope * f_year + intercept
            base_val = round(max(2.0, float(raw_base)), 2)

            cum_benefit = total_benefit * i
            interv_val = round(max(2.0, float(raw_base - cum_benefit)), 2)

            conf_bound = round(float(1.96 * std_err * np.sqrt(1 + 1.0/len(years) + (i**2)/20.0)), 2)

            baseline_forecast.append({"year": f_year, "depth_mbgl": base_val})
            intervention_forecast.append({"year": f_year, "depth_mbgl": interv_val})

            chart_data.append({
                "year": f_year,
                "historical": None,
                "baseline": base_val,
                "intervention": interv_val,
                "confidenceUpper": round(base_val + conf_bound, 2),
                "confidenceLower": round(base_val - conf_bound, 2)
            })

        net_saved = round(baseline_forecast[-1]["depth_mbgl"] - intervention_forecast[-1]["depth_mbgl"], 2)

        return {
            "district_id": district["id"] if district else district_id,
            "district_name": district["name"] if district else district_id,
            "state": district["state"] if district else "Punjab/Haryana",
            "horizon_years": horizon_years,
            "historical": series,
            "baseline_forecast": baseline_forecast,
            "intervention_forecast": intervention_forecast,
            "chart_data": chart_data,
            "impact_summary": {
                "current_depth_mbgl": last_depth,
                "projected_baseline_depth_mbgl": baseline_forecast[-1]["depth_mbgl"],
                "projected_intervention_depth_mbgl": intervention_forecast[-1]["depth_mbgl"],
                "water_table_depth_saved_meters": net_saved,
                "annual_decline_rate_m": round(float(slope), 3),
                "model_r_squared": round(float(r2), 3)
            },
            "assumptions": {
                "recharge_structure_replenishment_m_yr": recharge_benefit,
                "crop_diversification_draft_reduction_m_yr": crop_benefit,
                "combined_annual_restoration_m_yr": round(total_benefit, 2)
            },
            "disclaimer": self.params.get("disclaimer", "")
        }

forecast_engine = GroundwaterForecastEngine()
