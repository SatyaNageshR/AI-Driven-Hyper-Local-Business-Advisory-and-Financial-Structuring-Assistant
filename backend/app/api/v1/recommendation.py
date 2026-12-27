from fastapi import APIRouter, Depends, HTTPException, Body
from sqlalchemy.orm import Session
from app.db import get_db
from app.models.recommendation import Recommendation

router = APIRouter(tags=["recommendation"])

@router.post("/generate", response_model=dict)
def generate_recommendation(
    business_profile_id: int = Body(...),
    db: Session = Depends(get_db),
):
    """Generate explainable business recommendation using rule-based assessment."""
    from app.models.business import BusinessProfile
    profile = db.query(BusinessProfile).filter(BusinessProfile.id == business_profile_id).first()
    if not profile:
        raise HTTPException(status_code=404, detail="Business profile not found")
    
    factors = []
    limitations = []
    suitability = "Not suitable"
    
    if profile.available_investment > 0:
        factors.append(f"Budget: Available investment of ₹{profile.available_investment:,.0f} assessed")
        if profile.personal_contribution > 0:
            factors.append(f"Personal contribution: ₹{profile.personal_contribution:,.0f}")
        if profile.funding_required > 0:
            factors.append(f"Funding gap: ₹{profile.funding_required:,.0f}")
    
    if profile.business_experience and profile.business_experience != "No experience":
        factors.append(f"Experience: {profile.business_experience}")
    else:
        limitations.append("No prior business experience identified")
    
    if profile.data_quality in ["Medium", "High"]:
        factors.append("Resources: Data quality sufficient for assessment")
    else:
        limitations.append("Insufficient data quality for full assessment")
    
    category = profile.business_category
    if profile.business_category == "Help me choose":
        limitations.append("Category 'Help me choose' selected - recommendation pending user input")
        suitability = "Pending user input"
    elif profile.business_category in ["Agriculture and allied activities", "Food processing and food services"]:
        factors.append(f"Category: {profile.business_category} - seasonal considerations apply")
    elif profile.business_category in ["Retail and small shops", "Tailoring, handicrafts and local manufacturing"]:
        factors.append(f"Category: {profile.business_category} - low capital entry barrier")
    elif profile.business_category in ["Repair and maintenance services", "Digital and other local services"]:
        factors.append(f"Category: {profile.business_category} - skill-based opportunity")
    elif profile.business_category in ["Livestock and dairy-related activities"]:
        factors.append(f"Category: {profile.business_category} - animal husbandry considerations")
    
    if profile.data_quality == "High" and len(factors) > 2:
        suitability = "Suitable"
    elif profile.data_quality == "Medium" and len(factors) > 1:
        suitability = "Potentially suitable"
    else:
        suitability = "Requires more data"
        limitations.append("Insufficient data for reliable recommendation")
    
    recommendation = Recommendation(
        business_profile_id=profile.id,
        recommended_business=f"Business assessment for {profile.business_category or 'selected category'}",
        suitability_explanation="; ".join(factors) if factors else "Insufficient data for assessment",
        assessment_factors="; ".join(factors) if factors else "No factors assessed",
        data_quality=profile.data_quality,
        limitations="; ".join(limitations) if limitations else "None identified",
        data_source="rule_based",
    )
    db.add(recommendation)
    db.commit()
    db.refresh(recommendation)
    
    return {
        "success": True,
        "data": {
            "business_profile_id": profile.id,
            "recommended_business": recommendation.recommended_business,
            "suitability_explanation": recommendation.suitability_explanation,
            "assessment_factors": recommendation.assessment_factors,
            "data_quality": recommendation.data_quality,
            "limitations": recommendation.limitations,
            "suitability": suitability,
        },
        "message": "Explainable business recommendation generated",
        "note": "Recommendation based on rule-based assessment using user-provided data. Not a confidence percentage or probability of success.",
    }

@router.get("/assessment/{profile_id}", response_model=dict)
def get_assessment(
    profile_id: int,
    db: Session = Depends(get_db),
):
    """Get suitability assessment and data quality for a business profile."""
    from app.models.business import BusinessProfile
    profile = db.query(BusinessProfile).filter(BusinessProfile.id == profile_id).first()
    if not profile:
        raise HTTPException(status_code=404, detail="Business profile not found")
    
    factor_count = 0
    if profile.available_investment > 0:
        factor_count += 1
    if profile.business_experience and profile.business_experience != "No experience":
        factor_count += 1
    if profile.data_quality in ["Medium", "High"]:
        factor_count += 1
    
    return {
        "success": True,
        "data": {
            "business_profile_id": profile.id,
            "suitability": "Potentially suitable" if factor_count >= 2 else "Requires more data",
            "data_quality": profile.data_quality,
            "data_completeness": profile.data_completeness_score,
            "assessment_factors_count": factor_count,
            "required_fields_missing": profile.data_quality == "Low",
        },
        "message": "Suitability assessment retrieved",
    }
