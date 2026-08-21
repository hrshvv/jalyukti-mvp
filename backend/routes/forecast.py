# pyrefly: ignore [missing-import]
from fastapi import APIRouter, HTTPException, Query
from engines.forecast_engine import forecast_engine

router = APIRouter(prefix="/api", tags=["Forecast"])

@router.get("/groundwater-forecast/{district_id}")
def get_groundwater_forecast(district_id: str, horizon: int = Query(10, ge=1, le=25)):
    try:
        return forecast_engine.forecast(district_id, horizon)
    except ValueError as err:
        raise HTTPException(status_code=400, detail=str(err))
