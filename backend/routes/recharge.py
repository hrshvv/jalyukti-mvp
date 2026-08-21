# pyrefly: ignore [missing-import]
from fastapi import APIRouter, HTTPException
from engines.recharge_engine import recharge_engine

router = APIRouter(prefix="/api", tags=["Recharge Sites"])

@router.get("/recharge-sites/{district_id}")
def get_recharge_sites(district_id: str):
    try:
        return recharge_engine.get_recharge_data(district_id)
    except ValueError as err:
        raise HTTPException(status_code=400, detail=str(err))
