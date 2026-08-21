import json
import os
from functools import lru_cache
from pathlib import Path

DATA_DIR = Path(__file__).parent / "data"

@lru_cache(maxsize=None)
def load_json(relative_path: str):
    """Load and cache JSON config. Data is static — cache forever."""
    file_path = DATA_DIR / relative_path
    if not file_path.exists():
        raise FileNotFoundError(f"Config file '{file_path}' does not exist.")
    with open(file_path, "r", encoding="utf-8") as f:
        return json.load(f)

@lru_cache(maxsize=32)
def load_geojson(relative_path: str):
    """Load and cache GeoJSON files with LRU cache."""
    file_path = DATA_DIR / relative_path
    if not file_path.exists():
        raise FileNotFoundError(f"GeoJSON file '{file_path}' does not exist.")
    with open(file_path, "r", encoding="utf-8") as f:
        return json.load(f)
