import json
import math
from pathlib import Path

ROOT_DIR = Path(__file__).parent.parent
CONFIG_DIR = ROOT_DIR / "backend" / "data" / "config"
RECHARGE_DIR = ROOT_DIR / "backend" / "data" / "processed" / "recharge"
RECHARGE_DIR.mkdir(parents=True, exist_ok=True)

def main():
    with open(CONFIG_DIR / "districts_meta.json", "r", encoding="utf-8") as f:
        districts = json.load(f)

    tier1 = [d for d in districts if d.get("tier") == 1]
    cell_size = 0.008
    grid_span = 8

    for district in tier1:
        cells = []
        cell_index = 0

        for dx in range(-grid_span, grid_span + 1):
            for dy in range(-grid_span, grid_span + 1):
                c_lon = district["lon"] + dx * cell_size
                c_lat = district["lat"] + dy * cell_size

                dist_from_center = math.sqrt(dx * dx + dy * dy) / grid_span
                if dist_from_center > 1.05:
                    continue

                pseudo_rand = (math.sin(dx * 12.9898 + dy * 78.233) * 43758.5453) % 1
                soil_score = min(100, max(20, round(75 + 20 * math.sin(dx * 0.8) + 10 * pseudo_rand)))
                slope_score = min(100, max(30, round(92 - 15 * dist_from_center + 8 * pseudo_rand)))
                rain_score = min(100, max(25, round((district["annual_rainfall_mm"] / 1000.0) * 85 + 10 * pseudo_rand)))
                elev_score = min(100, max(30, round(80 + 15 * math.cos(dy * 0.7) - 10 * dist_from_center)))
                land_use_score = 0 if (dx == 0 and dy == 0) else min(100, max(40, round(88 - 20 * pseudo_rand)))

                comp_score = round(
                    soil_score * 0.30 +
                    slope_score * 0.25 +
                    rain_score * 0.20 +
                    elev_score * 0.15 +
                    land_use_score * 0.10
                )

                if land_use_score == 0:
                    zone = "Excluded (Urban / Built-up)"
                    structure = "Rooftop Rainwater Harvesting Only"
                    action_type = "Urban Runoff Capture"
                elif comp_score >= 72:
                    zone = "High Suitability (Green Zone)"
                    structure = "Recharge Shaft with Injection Bore into Deep Aquifer" if district["stress"] == "Over-exploited" else "Percolation Pit with Filter Media"
                    action_type = "Direct Deep Injection"
                elif comp_score < 45:
                    zone = "Low Suitability"
                    structure = "Site Assessment Required (Poor Permeability)"
                    action_type = "Drainage Improvement First"
                else:
                    zone = "Moderate"
                    structure = "Percolation Pit & Trench System"
                    action_type = "Lateral Infiltration"

                cell_polygon = [[
                    [round(c_lon - cell_size / 2, 4), round(c_lat - cell_size / 2, 4)],
                    [round(c_lon + cell_size / 2, 4), round(c_lat - cell_size / 2, 4)],
                    [round(c_lon + cell_size / 2, 4), round(c_lat + cell_size / 2, 4)],
                    [round(c_lon - cell_size / 2, 4), round(c_lat + cell_size / 2, 4)],
                    [round(c_lon - cell_size / 2, 4), round(c_lat - cell_size / 2, 4)]
                ]]

                cell_index += 1
                cells.append({
                    "type": "Feature",
                    "id": f"{district['id']}_cell_{cell_index}",
                    "properties": {
                        "cell_id": f"CELL-{district['id'][:3].upper()}-{cell_index}",
                        "district_id": district["id"],
                        "district_name": district["name"],
                        "suitability_score": comp_score,
                        "zone": zone,
                        "recommended_structure": structure,
                        "action_type": action_type,
                        "metrics": {
                            "soil_score": soil_score,
                            "slope_score": slope_score,
                            "rainfall_score": rain_score,
                            "elevation_score": elev_score,
                            "land_use_score": land_use_score
                        },
                        "est_recharge_potential_m3_yr": round(comp_score * 180 + 3500)
                    },
                    "geometry": {
                        "type": "Polygon",
                        "coordinates": cell_polygon
                    }
                })

        high_pct = round((sum(1 for c in cells if c["properties"]["suitability_score"] >= 72) / max(1, len(cells))) * 100)
        mod_pct = round((sum(1 for c in cells if 45 <= c["properties"]["suitability_score"] < 72) / max(1, len(cells))) * 100)
        low_pct = round((sum(1 for c in cells if c["properties"]["suitability_score"] < 45) / max(1, len(cells))) * 100)

        out_geojson = {
            "type": "FeatureCollection",
            "properties": {
                "district_id": district["id"],
                "district_name": district["name"],
                "state": district["state"],
                "total_cells": len(cells),
                "high_suitability_pct": high_pct,
                "moderate_suitability_pct": mod_pct,
                "low_suitability_pct": low_pct
            },
            "features": cells
        }

        out_file = RECHARGE_DIR / f"{district['id']}.geojson"
        with open(out_file, "w", encoding="utf-8") as f:
            json.dump(out_geojson, f, indent=2)

        print(f"✅ Generated {len(cells)} cells recharge grid for {district['name']} in {out_file}")

if __name__ == "__main__":
    main()
