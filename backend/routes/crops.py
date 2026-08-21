# pyrefly: ignore [missing-import]
from fastapi import APIRouter, HTTPException, Query
from typing import Optional
from engines.crop_engine import crop_engine

router = APIRouter(prefix="/api", tags=["Crop Recommendation"])

@router.get("/crop-recommendation/{district_id}")
def get_crop_recommendation(district_id: str, current_crop: Optional[str] = Query(None)):
    try:
        return crop_engine.recommend(district_id, current_crop)
    except ValueError as err:
        raise HTTPException(status_code=400, detail=str(err))
