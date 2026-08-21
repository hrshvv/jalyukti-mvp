import json
import numpy as np
from pathlib import Path

ROOT_DIR = Path(__file__).parent.parent
CONFIG_DIR = ROOT_DIR / "backend" / "data" / "config"
OUTPUT_DIR = ROOT_DIR / "backend" / "data" / "processed" / "arrays"
OUTPUT_DIR.mkdir(parents=True, exist_ok=True)

def process_dem_slope(district_id: str, base_elevation: float = 240.0):
    """
    Simulated raster matrix processing (equivalent to rasterio clipping & gradient calculation).
    For full production: replace with rasterio.open('srtm_*.tif') and mask(geometry).
    """
    grid_dim = 64
    x = np.linspace(-1, 1, grid_dim)
    y = np.linspace(-1, 1, grid_dim)
    xx, yy = np.meshgrid(x, y)

    # Elevation raster
    elevation = base_elevation + 15 * np.sin(xx * 2) + 10 * np.cos(yy * 2)

    # Gradient / Slope in degrees
    dy, dx = np.gradient(elevation, 30.0)
    slope_degrees = np.degrees(np.arctan(np.sqrt(dx**2 + dy**2)))

    # Normalization (0 - 100)
    max_slope = 12.0
    slope_score = np.clip(100.0 - (slope_degrees / max_slope * 100.0), 0.0, 100.0)
    elev_score = np.clip(100.0 - ((elevation - elevation.min()) / max(1.0, elevation.max() - elevation.min()) * 100.0), 0.0, 100.0)

    np.save(OUTPUT_DIR / f"{district_id}_elevation_score.npy", elev_score)
    np.save(OUTPUT_DIR / f"{district_id}_slope_score.npy", slope_score)
    return slope_score, elev_score

def main():
    with open(CONFIG_DIR / "districts_meta.json", "r", encoding="utf-8") as f:
        districts = json.load(f)

    tier1 = [d for d in districts if d.get("tier") == 1]
    for d in tier1:
        process_dem_slope(d["id"])
        print(f"✅ Processed DEM & Slope matrices for {d['name']}")

if __name__ == "__main__":
    main()
