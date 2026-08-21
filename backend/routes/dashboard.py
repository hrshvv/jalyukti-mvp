from fastapi import APIRouter, HTTPException
from data_loader import load_json

router = APIRouter(prefix="/api", tags=["Dashboard"])

@router.get("/dashboard/{district_id}")
def get_district_dashboard(district_id: str):
    districts = load_json("config/districts_meta.json")
    district = next((d for d in districts if d["id"].lower() == district_id.lower()), None)
    if not district:
        raise HTTPException(status_code=404, detail=f"District '{district_id}' not found.")

    return {
        "district_id": district["id"],
        "district_name": district["name"],
        "state": district["state"],
        "region": district["region"],
        "coordinates": {"lat": district["lat"], "lon": district["lon"]},
        "groundwater_level_mbgl": district["gw_level_mbgl"],
        "groundwater_stress": district["stress"],
        "annual_decline_m": district["annual_decline_m"],
        "annual_rainfall_mm": district["annual_rainfall_mm"],
        "dominant_kharif": district["dominant_kharif"],
        "dominant_rabi": district["dominant_rabi"],
        "tier": district["tier"],
        "has_recharge_map": district["tier"] == 1,
        "cgwb_blocks": {
            "total": district["total_blocks"],
            "over_exploited": district["overexploited_blocks"],
            "pct_overexploited": round((district["overexploited_blocks"] / max(1, district["total_blocks"])) * 100)
        },
        "last_assessed": "CGWB National Compilation 2024"
    }
