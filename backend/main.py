from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.middleware.gzip import GZipMiddleware

from routes.districts import router as districts_router
from routes.dashboard import router as dashboard_router
from routes.crops import router as crops_router
from routes.recharge import router as recharge_router
from routes.forecast import router as forecast_router

app = FastAPI(
    title="JalYukti API",
    description="AI-Powered Groundwater and Agricultural Decision-Support API for Punjab & Haryana",
    version="1.0.0"
)

# GZip compression for large GeoJSON responses
app.add_middleware(GZipMiddleware, minimum_size=1000)

# CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Health endpoint
@app.get("/api/health")
def health_check():
    return {
        "status": "ok",
        "service": "JalYukti FastAPI",
        "version": "1.0.0",
        "coverage": "Punjab & Haryana (45 Districts)"
    }

# Include all route modules
app.include_router(districts_router)
app.include_router(dashboard_router)
app.include_router(crops_router)
app.include_router(recharge_router)
app.include_router(forecast_router)

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=5000, reload=True)
