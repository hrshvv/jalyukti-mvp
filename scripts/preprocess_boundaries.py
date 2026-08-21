import json
import os
import math
from pathlib import Path

# Paths
ROOT_DIR = Path(__file__).parent.parent
CONFIG_DIR = ROOT_DIR / "backend" / "data" / "config"
OUTPUT_DIR = ROOT_DIR / "backend" / "data" / "processed" / "boundaries"
OUTPUT_DIR.mkdir(parents=True, exist_ok=True)

def create_district_polygon(lat: float, lon: float, radius_km: float = 24.0):
    num_points = 12
    lat_radius = radius_km / 111.0
    lon_radius = radius_km / (111.0 * math.cos(math.radians(lat)))
    
    coords = []
    for i in range(num_points + 1):
        angle = (i / num_points) * 2 * math.pi
        noise = 1.0 + 0.15 * math.sin(angle * 3) + 0.08 * math.cos(angle * 5)
        p_lat = round(lat + lat_radius * math.sin(angle) * noise, 4)
        p_lon = round(lon + lon_radius * math.cos(angle) * noise, 4)
        coords.append([p_lon, p_lat])
    return [coords]

def main():
    with open(CONFIG_DIR / "districts_meta.json", "r", encoding="utf-8") as f:
        districts = json.load(f)

    features = []
    for d in districts:
        features.append({
            "type": "Feature",
            "id": d["id"],
            "properties": d,
            "geometry": {
                "type": "Polygon",
                "coordinates": create_district_polygon(d["lat"], d["lon"])
            }
        })

    geojson = {
        "type": "FeatureCollection",
        "features": features
    }

    out_file = OUTPUT_DIR / "punjab_haryana.geojson"
    with open(out_file, "w", encoding="utf-8") as f:
        json.dump(geojson, f, indent=2)

    print(f"✅ Generated {len(features)} district boundaries in {out_file}")

if __name__ == "__main__":
    main()
