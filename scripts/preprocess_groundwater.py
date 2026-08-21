import json
import math
from pathlib import Path

ROOT_DIR = Path(__file__).parent.parent
CONFIG_DIR = ROOT_DIR / "backend" / "data" / "config"
OUTPUT_DIR = ROOT_DIR / "backend" / "data" / "processed"
OUTPUT_DIR.mkdir(parents=True, exist_ok=True)

def main():
    with open(CONFIG_DIR / "districts_meta.json", "r", encoding="utf-8") as f:
        districts = json.load(f)

    start_year = 2010
    end_year = 2024
    timeseries = {}

    for d in districts:
        current_depth = d["gw_level_mbgl"]
        decline_rate = d["annual_decline_m"]
        series = []

        for year in range(start_year, end_year + 1):
            years_back = end_year - year
            noise = (math.sin(year * 17 + d["lat"]) * 0.4) - 0.2
            depth = max(3.5, round(current_depth - years_back * decline_rate + noise, 2))
            series.append({
                "year": year,
                "avg_depth_mbgl": depth,
                "monsoon_recharge_m": round(0.6 + math.cos(year) * 0.3, 2)
            })

        timeseries[d["id"]] = series

    out_file = OUTPUT_DIR / "groundwater_timeseries.json"
    with open(out_file, "w", encoding="utf-8") as f:
        json.dump(timeseries, f, indent=2)

    print(f"✅ Generated historical groundwater time series (2010-2024) for {len(timeseries)} districts in {out_file}")

if __name__ == "__main__":
    main()
