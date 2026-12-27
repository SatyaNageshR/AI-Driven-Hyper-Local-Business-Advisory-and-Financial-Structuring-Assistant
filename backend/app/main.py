from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(
    title="AI-Driven Hyper-Local Business Advisory API",
    description="API for AI-Driven Hyper-Local Business Advisory and Financial Structuring Assistant for Rural Micro-Entrepreneurs (SIH26091)",
    version="1.0.0",
    docs_url="/api/docs",
    redoc_url="/api/redoc",
)

# CORS middleware - allow all origins for demo
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include API v1 routers directly
from app.api.v1.users import router as users_router
from app.api.v1.business import router as business_router
from app.api.v1.recommendation import router as recommendation_router
from app.api.v1.financial import router as financial_router
from app.api.v1.analysis import router as analysis_router

app.include_router(users_router, prefix="/api/v1/users", tags=["users"])
app.include_router(business_router, prefix="/api/v1/business/profiles", tags=["business_profiles"])
app.include_router(recommendation_router, prefix="/api/v1/recommendation", tags=["recommendation"])
app.include_router(financial_router, prefix="/api/v1/financial", tags=["financial"])
app.include_router(analysis_router, prefix="/api/v1/analysis", tags=["analysis"])

@app.get("/")
async def root():
    return {"message": "AI-Driven Hyper-Local Business Advisory API", "version": "1.0.0"}

@app.get("/health")
async def health_check():
    return {"status": "healthy", "service": "ai-business-advisor-api"}
