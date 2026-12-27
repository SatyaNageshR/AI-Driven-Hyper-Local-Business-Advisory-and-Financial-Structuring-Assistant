from fastapi import APIRouter, Depends, HTTPException, Body
from sqlalchemy.orm import Session
from app.db import get_db
from app.models.swot import SWOTAnalysis
from app.models.market import MarketAnalysis

router = APIRouter(tags=["analysis"])

@router.post("/swot", response_model=dict)
def generate_swot(
    profile_id: int = Body(...),
    db: Session = Depends(get_db),
):
    """Generate SWOT analysis based on user inputs."""
    from app.models.business import BusinessProfile
    profile = db.query(BusinessProfile).filter(BusinessProfile.id == profile_id).first()
    if not profile:
        raise HTTPException(status_code=404, detail="Business profile not found")
    
    strengths = []
    weaknesses = []
    opportunities = []
    threats = []
    
    category = profile.business_category
    if category in ["Agriculture and allied activities", "Livestock and dairy-related activities"]:
        strengths.append("Land/animals available for operation")
        weaknesses.append("Seasonal dependencies may affect income")
        opportunities.append("Government schemes for agriculture may apply")
        threats.append("Weather and pest risks")
    elif category in ["Retail and small shops", "Tailoring, handicrafts and local manufacturing"]:
        strengths.append("Low capital entry barrier")
        weaknesses.append("Market competition may be high")
        opportunities.append("Local community support")
        threats.append("Changing consumer preferences")
    elif category in ["Digital and other local services"]:
        strengths.append("Low overhead costs")
        weaknesses.append("Requires digital literacy")
        opportunities.append("Growing demand for digital services")
        threats.append("Rapid technology changes")
    elif category in ["Food processing and food services"]:
        strengths.append("Consistent demand for food products")
        weaknesses.append("Health and safety regulations")
        opportunities.append("Government food processing schemes")
        threats.append("Food safety compliance costs")
    
    if profile.available_investment and profile.available_investment > 0:
        opportunities.append(f"Budget of ₹{profile.available_investment:,.0f} provides operational flexibility")
    
    if profile.personal_contribution and profile.personal_contribution > 0:
        strengths.append(f"Personal investment of ₹{profile.personal_contribution:,.0f} shows commitment")
    
    if profile.funding_required and profile.funding_required > 0:
        threats.append(f"Funding gap of ₹{profile.funding_required:,.0f} may limit expansion")
    
    if profile.data_quality == "Low":
        strengths.append("Baseline assessment possible with additional data")
        weaknesses.append("Limited data for comprehensive SWOT")
        opportunities.append("Data collection opportunity")
        threats.append("Decisions may be based on incomplete information")
    
    swot = SWOTAnalysis(
        business_profile_id=profile.id,
        strengths="; ".join(strengths) if strengths else "Baseline assessment needed",
        weaknesses="; ".join(weaknesses) if weaknesses else "Areas for improvement identified",
        opportunities="; ".join(opportunities) if opportunities else "Review required",
        threats="; ".join(threats) if threats else "Monitor business environment",
        data_source="user_provided",
        data_quality=profile.data_quality,
    )
    db.add(swot)
    db.commit()
    db.refresh(swot)
    
    return {
        "success": True,
        "data": {
            "business_profile_id": profile.id,
            "strengths": swot.strengths.split("; ") if ";" in swot.strengths else [swot.strengths] if swot.strengths else [],
            "weaknesses": swot.weaknesses.split("; ") if ";" in swot.weaknesses else [swot.weaknesses] if swot.weaknesses else [],
            "opportunities": swot.opportunities.split("; ") if ";" in swot.opportunities else [swot.opportunities] if swot.opportunities else [],
            "threats": swot.threats.split("; ") if ";" in swot.threats else [swot.threats] if swot.threats else [],
            "data_quality": swot.data_quality,
        },
        "message": "SWOT analysis generated from user inputs",
    }

@router.post("/market", response_model=dict)
def get_market_analysis(
    profile_id: int = Body(...),
    db: Session = Depends(get_db),
):
    """Get market analysis data with source tracking."""
    from app.models.business import BusinessProfile
    profile = db.query(BusinessProfile).filter(BusinessProfile.id == profile_id).first()
    if not profile:
        raise HTTPException(status_code=404, detail="Business profile not found")
    
    market = db.query(MarketAnalysis).filter(MarketAnalysis.business_profile_id == profile.id).first()
    if not market:
        market = MarketAnalysis(business_profile_id=profile.id)
        db.add(market)
    
    data_quality = profile.data_quality
    competitor_count = 0
    
    if data_quality == "High" and competitor_count > 0:
        if competitor_count <= 2:
            assessment = "Low"
        elif competitor_count <= 5:
            assessment = "Medium"
        else:
            assessment = "High"
    elif data_quality == "Medium":
        assessment = "Medium"
    elif data_quality == "Low":
        assessment = "Insufficient data"
    else:
        assessment = "Unknown"
    
    market.competitor_count = competitor_count
    market.competition_assessment = assessment
    market.data_quality = profile.data_quality
    market.data_completeness_score = profile.data_completeness_score
    market.retrieval_date = None
    market.provider_update_date = None
    market.market_opportunity = f"Assessment based on {profile.data_quality} quality data"
    
    db.commit()
    db.refresh(market)
    
    return {
        "success": True,
        "data": {
            "business_profile_id": profile.id,
            "competitor_count": market.competitor_count,
            "competition_assessment": assessment,
            "competition_data_source": market.data_quality,
            "coverage_status": market.coverage_status,
            "retrieval_date": str(market.retrieval_date) if market.retrieval_date else "Not retrieved",
            "provider_update_date": str(market.provider_update_date) if market.provider_update_date else "Not available",
            "market_opportunity": market.market_opportunity,
            "data_quality": market.data_quality,
            "data_completeness": market.data_completeness_score,
        },
        "message": "Market analysis retrieved with data source transparency",
        "note": "Competition assessment qualified by data quality and coverage. 'Insufficient data' means mapped coverage is inadequate, not that competition is low.",
    }
