import sqlite3
import json
from pathlib import Path

ROOT_DIR = Path(__file__).parent.parent
CONFIG_DIR = ROOT_DIR / "backend" / "data" / "config"
PROCESSED_DIR = ROOT_DIR / "backend" / "data" / "processed"
DB_PATH = PROCESSED_DIR / "jalyukti.db"

def main():
    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()

    # 1. Create tables
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS districts (
        district_id TEXT PRIMARY KEY,
        name TEXT,
        state TEXT,
        region TEXT,
        lat REAL,
        lon REAL,
        tier INTEGER,
        stress TEXT,
        gw_level_mbgl REAL,
        annual_decline_m REAL,
        annual_rainfall_mm REAL,
        dominant_kharif TEXT,
        dominant_rabi TEXT,
        total_blocks INTEGER,
        overexploited_blocks INTEGER
    )
    """)

    cursor.execute("""
    CREATE TABLE IF NOT EXISTS groundwater_timeseries (
        district_id TEXT,
        year INTEGER,
        avg_depth_mbgl REAL,
        monsoon_recharge_m REAL,
        PRIMARY KEY (district_id, year)
    )
    """)

    cursor.execute("""
    CREATE TABLE IF NOT EXISTS crop_benchmarks (
        id TEXT PRIMARY KEY,
        name TEXT,
        water_req_mm REAL,
        msp_per_quintal REAL,
        avg_yield_quintal_per_ha REAL,
        cost_of_cultivation_per_ha REAL,
        market_stability TEXT,
        season TEXT,
        subsidy_haryana_per_ha REAL,
        subsidy_punjab_per_ha REAL
    )
    """)

    # 2. Insert districts
    with open(CONFIG_DIR / "districts_meta.json", "r", encoding="utf-8") as f:
        districts = json.load(f)

    for d in districts:
        cursor.execute("""
        INSERT OR REPLACE INTO districts VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        """, (
            d["id"], d["name"], d["state"], d["region"], d["lat"], d["lon"],
            d["tier"], d["stress"], d["gw_level_mbgl"], d["annual_decline_m"],
            d["annual_rainfall_mm"], d["dominant_kharif"], d["dominant_rabi"],
            d["total_blocks"], d["overexploited_blocks"]
        ))

    # 3. Insert groundwater time series
    with open(PROCESSED_DIR / "groundwater_timeseries.json", "r", encoding="utf-8") as f:
        timeseries = json.load(f)

    for d_id, series in timeseries.items():
        for row in series:
            cursor.execute("""
            INSERT OR REPLACE INTO groundwater_timeseries VALUES (?, ?, ?, ?)
            """, (d_id, row["year"], row["avg_depth_mbgl"], row.get("monsoon_recharge_m", 0.6)))

    # 4. Insert crops
    with open(CONFIG_DIR / "crop_data.json", "r", encoding="utf-8") as f:
        crops = json.load(f)

    for c in crops:
        cursor.execute("""
        INSERT OR REPLACE INTO crop_benchmarks VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        """, (
            c["id"], c["name"], c["water_req_mm"], c["msp_per_quintal"],
            c["avg_yield_quintal_per_ha"], c["cost_of_cultivation_per_ha"],
            c["market_stability"], c["season"],
            c.get("subsidy_haryana_per_ha", 0), c.get("subsidy_punjab_per_ha", 0)
        ))

    conn.commit()
    conn.close()

    print(f"✅ SQLite Database built successfully at {DB_PATH}")

if __name__ == "__main__":
    main()
