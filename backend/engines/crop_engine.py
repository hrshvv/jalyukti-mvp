from typing import Dict, Any, List, Optional
from data_loader import load_json

class CropRecommendationEngine:
    def __init__(self):
        self.crops = load_json("config/crop_data.json")
        self.districts = load_json("config/districts_meta.json")

    def get_district(self, district_id: str) -> Optional[Dict[str, Any]]:
        for d in self.districts:
            if d["id"].lower() == district_id.lower():
                return d
        return None

    def get_crop(self, crop_name_or_id: str) -> Optional[Dict[str, Any]]:
        query = crop_name_or_id.lower()
        for c in self.crops:
            if c["id"].lower() == query or c["name"].lower() == query:
                return c
        return None

    def calculate_net_profit(self, crop: Dict[str, Any], state: str) -> float:
        revenue = crop["avg_yield_quintal_per_ha"] * crop["msp_per_quintal"]
        subsidy = 0.0
        if state.lower() == "haryana":
            subsidy = float(crop.get("subsidy_haryana_per_ha", 0))
        elif state.lower() == "punjab":
            subsidy = float(crop.get("subsidy_punjab_per_ha", 0))
        return (revenue + subsidy) - crop["cost_of_cultivation_per_ha"]

    def is_region_eligible(self, crop: Dict[str, Any], district_region: str) -> bool:
        regions = crop.get("regions", ["all"])
        if "all" in regions:
            return True
        norm_region = district_region.lower().replace(" ", "_").replace("-", "_")
        return any(r in norm_region or norm_region in r for r in regions)

    def recommend(self, district_id: str, current_crop_name: Optional[str] = None) -> Dict[str, Any]:
        district = self.get_district(district_id)
        if not district:
            raise ValueError(f"District '{district_id}' not found.")

        current_crop = (
            self.get_crop(current_crop_name)
            if current_crop_name
            else self.get_crop(district["dominant_kharif"])
        )
        if not current_crop:
            raise ValueError(f"Current crop '{current_crop_name}' not recognized.")

        current_profit = self.calculate_net_profit(current_crop, district["state"])
        stress = district["stress"]

        # Adaptive weights
        if stress == "Over-exploited":
            weights = {"water": 0.45, "profit": 0.35, "market": 0.20}
        elif stress == "Critical":
            weights = {"water": 0.40, "profit": 0.35, "market": 0.25}
        elif stress == "Safe":
            weights = {"water": 0.20, "profit": 0.55, "market": 0.25}
        else:
            weights = {"water": 0.35, "profit": 0.40, "market": 0.25}

        candidates = [
            c for c in self.crops
            if c["id"] != current_crop["id"]
            and c["season"] == current_crop["season"]
            and self.is_region_eligible(c, district["region"])
        ]

        scored = []
        for alt in candidates:
            alt_profit = self.calculate_net_profit(alt, district["state"])
            water_saved_mm = current_crop["water_req_mm"] - alt["water_req_mm"]
            water_saved_pct = round((water_saved_mm / current_crop["water_req_mm"]) * 100, 1)
            profit_change_pct = round(((alt_profit - current_profit) / abs(current_profit)) * 100, 1)

            # Water score
            if water_saved_pct >= 65: water_score = 100
            elif water_saved_pct >= 50: water_score = 85
            elif water_saved_pct >= 30: water_score = 65
            elif water_saved_pct >= 10: water_score = 40
            elif water_saved_pct >= 0: water_score = 20
            else: water_score = 0

            # Profit score
            if profit_change_pct >= 10: profit_score = 100
            elif profit_change_pct >= 0: profit_score = 90
            elif profit_change_pct >= -10: profit_score = 75
            elif profit_change_pct >= -25: profit_score = 55
            elif profit_change_pct >= -40: profit_score = 30
            else: profit_score = 10

            market_score = 100 if alt["market_stability"] == "High" else 70 if alt["market_stability"] == "Medium" else 40

            total_score = round(
                water_score * weights["water"] +
                profit_score * weights["profit"] +
                market_score * weights["market"]
            )

            reasoning = []
            if water_saved_pct > 0:
                reasoning.append(f"Saves ~{water_saved_pct}% irrigation water ({alt['water_req_mm']}mm vs {current_crop['water_req_mm']}mm).")
            if district["state"] == "Haryana" and alt.get("subsidy_haryana_per_ha", 0) > 0:
                reasoning.append("Eligible for Haryana 'Mera Pani Meri Virasat' subsidy (₹17,500/ha = ₹7,000/acre).")
            elif district["state"] == "Punjab" and alt.get("subsidy_punjab_per_ha", 0) > 0:
                reasoning.append(f"Qualifies for Punjab crop diversification incentive of ₹{alt['subsidy_punjab_per_ha']:,}/ha.")
            if profit_change_pct >= 0:
                reasoning.append(f"Maintains strong profitability (+{profit_change_pct}% margin compared to {current_crop['name']}).")
            else:
                reasoning.append(f"Economically viable with modest margin variance ({profit_change_pct}%), protected by MSP.")
            reasoning.append(f"MSP Assured at ₹{alt['msp_per_quintal']:,}/quintal.")

            subsidy_applied = alt.get("subsidy_haryana_per_ha", 0) if district["state"] == "Haryana" else alt.get("subsidy_punjab_per_ha", 0)

            scored.append({
                "id": alt["id"],
                "name": alt["name"],
                "water_req_mm": alt["water_req_mm"],
                "water_saving_pct": water_saved_pct,
                "profit_per_ha": round(alt_profit),
                "profit_change_pct": profit_change_pct,
                "msp_per_quintal": alt["msp_per_quintal"],
                "suitability_score": total_score,
                "market_stability": alt["market_stability"],
                "subsidy_applied": subsidy_applied,
                "reasoning": reasoning
            })

        scored.sort(key=lambda x: x["suitability_score"], reverse=True)

        return {
            "district_id": district["id"],
            "district_name": district["name"],
            "state": district["state"],
            "region": district["region"],
            "groundwater_stress": district["stress"],
            "current_crop": {
                "id": current_crop["id"],
                "name": current_crop["name"],
                "water_req_mm": current_crop["water_req_mm"],
                "profit_per_ha": round(current_profit),
                "msp_per_quintal": current_crop["msp_per_quintal"]
            },
            "applied_weights": weights,
            "recommendations": scored,
            "benchmark_sources": "PAU Ludhiana, HAU Hisar, FAO CROPWAT & Govt MSP 2024-25"
        }

crop_engine = CropRecommendationEngine()
