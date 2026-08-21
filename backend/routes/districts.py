# pyrefly: ignore [missing-import]
from fastapi import APIRouter, Query
from typing import Optional
from data_loader import load_json, load_geojson

router = APIRouter(prefix="/api", tags=["Districts"])

@router.get("/regional-overview")
def get_regional_overview(state: Optional[str] = Query("all")):
    districts = load_json("config/districts_meta.json")
    
    filtered = districts
    if state and state.lower() != "all":
        filtered = [d for d in districts if d["state"].lower() == state.lower()]

    total = len(filtered)
    over_exploited = sum(1 for d in filtered if d["stress"] == "Over-exploited")
    critical = sum(1 for d in filtered if d["stress"] == "Critical")
    semi_critical = sum(1 for d in filtered if d["stress"] == "Semi-critical")
    safe = sum(1 for d in filtered if d["stress"] == "Safe")

    avg_depth = round(sum(d["gw_level_mbgl"] for d in filtered) / max(1, total), 1)
    avg_decline = round(sum(d["annual_decline_m"] for d in filtered) / max(1, total), 2)
    avg_rain = round(sum(d["annual_rainfall_mm"] for d in filtered) / max(1, total))

    geojson = None
    try:
        geojson = load_geojson("processed/boundaries/punjab_haryana.geojson")
        if state and state.lower() != "all":
            geojson = {
                "type": "FeatureCollection",
                "features": [
                    f for f in geojson.get("features", [])
                    if f.get("properties", {}).get("state", "").lower() == state.lower()
                ]
            }
    except FileNotFoundError:
        pass

    return {
        "title": "JalYukti: Punjab & Haryana Subsurface Groundwater Assessment",
        "state_filter": state,
        "summary": {
            "total_districts": total,
            "punjab_count": sum(1 for d in filtered if d["state"] == "Punjab"),
            "haryana_count": sum(1 for d in filtered if d["state"] == "Haryana"),
            "over_exploited_count": over_exploited,
            "critical_count": critical,
            "semi_critical_count": semi_critical,
            "safe_count": safe,
            "stress_percentage": round(((over_exploited + critical) / max(1, total)) * 100),
            "avg_gw_depth_mbgl": avg_depth,
            "avg_annual_decline_m": avg_decline,
            "avg_annual_rainfall_mm": avg_rain
        },
        "districts": filtered,
        "geojson": geojson
    }

@router.get("/districts")
def list_districts(
    state: Optional[str] = Query("all"),
    stress: Optional[str] = Query("all"),
    search: Optional[str] = Query(None)
):
    districts = load_json("config/districts_meta.json")
    result = districts

    if state and state.lower() != "all":
        result = [d for d in result if d["state"].lower() == state.lower()]
    if stress and stress.lower() != "all":
        result = [d for d in result if d["stress"].lower() == stress.lower()]
    if search:
        q = search.lower()
        result = [
            d for d in result
            if q in d["name"].lower() or q in d["region"].lower() or q in d["dominant_kharif"].lower()
        ]

    return {
        "count": len(result),
        "districts": result
    }
