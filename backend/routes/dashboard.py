# pyrefly: ignore [missing-import]
from fastapi import APIRouter, HTTPException

try:
    from data_loader import load_json
except ImportError:
    from ..data_loader import load_json

router = APIRouter(prefix="/api", tags=["Dashboard"])

@router.get("/dashboard/{district_id}")
def get_district_dashboard(district_id: str):
    try:
        districts = load_json("config/districts_meta.json")
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to load district configuration: {str(e)}")

    normalized_id = district_id.lower().strip().replace("-", "_")
    district = next(
        (
            d for d in districts
            if d.get("id", "").lower() == normalized_id
            or d.get("id", "").lower().replace("-", "_") == normalized_id
            or d.get("name", "").lower() == district_id.lower().strip()
        ),
        None
    )

    if not district:
        raise HTTPException(status_code=404, detail=f"District '{district_id}' not found.")

    total_blocks = district.get("total_blocks", 0)
    oe_blocks = district.get("overexploited_blocks", 0)
    pct_oe = round((oe_blocks / max(1, total_blocks)) * 100) if total_blocks > 0 else 0

    return {
        "district_id": district.get("id"),
        "district_name": district.get("name"),
        "state": district.get("state"),
        "region": district.get("region"),
        "coordinates": {
            "lat": district.get("lat"),
            "lon": district.get("lon")
        },
        "groundwater_level_mbgl": district.get("gw_level_mbgl"),
        "groundwater_stress": district.get("stress"),
        "annual_decline_m": district.get("annual_decline_m"),
        "annual_rainfall_mm": district.get("annual_rainfall_mm"),
        "dominant_kharif": district.get("dominant_kharif"),
        "dominant_rabi": district.get("dominant_rabi"),
        "tier": district.get("tier", 2),
        "has_recharge_map": district.get("tier") == 1,
        "cgwb_blocks": {
            "total": total_blocks,
            "over_exploited": oe_blocks,
            "pct_overexploited": pct_oe
        },
        "last_assessed": "CGWB National Compilation 2024"
    }

