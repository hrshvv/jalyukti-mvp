import json
import time
import requests
from pathlib import Path

ROOT_DIR = Path(__file__).parent.parent
CONFIG_DIR = ROOT_DIR / "backend" / "data" / "config"
OUTPUT_DIR = ROOT_DIR / "backend" / "data" / "processed"

def fetch_rainfall_nasa_power(lat: float, lon: float):
    """
    Batch query NASA POWER Agroclimatology API for district centroid.
    Fallback to regional climatological normal if network query is offline.
    """
    url = "https://power.larc.nasa.gov/api/temporal/monthly/point"
    params = {
        "parameters": "PRECTOTCORR",
        "community": "AG",
        "longitude": lon,
        "latitude": lat,
        "start": "2015",
        "end": "2024",
        "format": "JSON"
    }
    try:
        res = requests.get(url, params=params, timeout=5)
        if res.ok:
            data = res.json()
            precip = data.get("properties", {}).get("parameter", {}).get("PRECTOTCORR", {})
            annual_totals = {}
            for k, val in precip.items():
                if val >= 0:
                    yr = k[:4]
                    annual_totals[yr] = annual_totals.get(yr, 0) + val
            if annual_totals:
                return round(sum(annual_totals.values()) / len(annual_totals), 1)
    except Exception:
        pass
    return None

def main():
    with open(CONFIG_DIR / "districts_meta.json", "r", encoding="utf-8") as f:
        districts = json.load(f)

    rainfall_map = {}
    for d in districts:
        rain = fetch_rainfall_nasa_power(d["lat"], d["lon"])
        rainfall_map[d["id"]] = rain or d["annual_rainfall_mm"]
        time.sleep(0.1)

    out_file = OUTPUT_DIR / "rainfall_summary.json"
    with open(out_file, "w", encoding="utf-8") as f:
        json.dump(rainfall_map, f, indent=2)

    print(f"✅ Preprocessed rainfall data for {len(districts)} districts in {out_file}")

if __name__ == "__main__":
    main()
