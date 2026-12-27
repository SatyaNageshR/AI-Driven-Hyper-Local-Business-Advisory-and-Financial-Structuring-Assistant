from fastapi import APIRouter, Depends, HTTPException, Body
from sqlalchemy.orm import Session
from app.db import get_db
from app.models.business import BusinessProfile

router = APIRouter(tags=["business_profiles"])

@router.post("/", response_model=dict)
def create_business_profile(
    user_id: int = Body(...),
    business_status: str = Body(..., enum=["New", "Existing", "Planning"]),
    business_category: str = Body(..., enum=["Agriculture and allied activities", "Food processing and food services", "Retail and small shops", "Tailoring, handicrafts and local manufacturing", "Repair and maintenance services", "Digital and other local services", "Livestock and dairy-related activities", "Help me choose"]),
    business_idea: str = Body(None),
    business_experience: str = Body("No experience"),
    relevant_skills: str = Body(None),
    available_shop_or_land: str = Body(..., enum=["Available", "Not available", "Not decided"]),
    business_operating_location: str = Body(...),
    products_or_services: str = Body(None),
    business_duration: str = Body(None),
    main_business_challenges: str = Body(None),
    available_investment: float = Body(0),
    personal_contribution: float = Body(0),
    working_capital: float = Body(0),
    db: Session = Depends(get_db),
):
    """Create new business profile from onboarding data."""
    from app.models.user import User as MUser
    user = db.query(MUser).filter(MUser.id == user_id).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    
    funding_gap = available_investment - personal_contribution
    
    profile = BusinessProfile(
        user_id=user_id,
        business_status=business_status,
        business_category=business_category,
        business_idea=business_idea,
        business_experience=business_experience,
        relevant_skills=relevant_skills,
        available_shop_or_land=available_shop_or_land,
        business_operating_location=business_operating_location,
        products_or_services=products_or_services,
        business_duration=business_duration,
        main_business_challenges=main_business_challenges,
        available_investment=available_investment,
        personal_contribution=personal_contribution,
        funding_required=funding_gap,
        working_capital=working_capital,
        data_source="user_provided",
        data_quality="Medium" if available_investment > 0 else "Low",
        data_completeness_score=50.0 if available_investment > 0 and business_category != "Help me choose" else 30.0,
    )
    db.add(profile)
    db.commit()
    db.refresh(profile)
    
    return {
        "success": True,
        "data": {
            "profile_id": profile.id,
            "business_status": profile.business_status,
            "business_category": profile.business_category,
            "available_investment": profile.available_investment,
            "personal_contribution": profile.personal_contribution,
            "funding_required": profile.funding_required,
            "working_capital": profile.working_capital,
            "data_quality": profile.data_quality,
            "data_completeness": profile.data_completeness_score,
        },
        "message": "Business profile created successfully",
    }

@router.get("/{profile_id}", response_model=dict)
def get_business_profile(profile_id: int, db: Session = Depends(get_db)):
    """Get business profile by ID."""
    profile = db.query(BusinessProfile).filter(BusinessProfile.id == profile_id).first()
    if not profile:
        raise HTTPException(status_code=404, detail="Business profile not found")
    
    return {
        "success": True,
        "data": {
            "profile_id": profile.id,
            "user_id": profile.user_id,
            "business_status": profile.business_status,
            "business_category": profile.business_category,
            "business_idea": profile.business_idea,
            "business_experience": profile.business_experience,
            "relevant_skills": profile.relevant_skills,
            "available_shop_or_land": profile.available_shop_or_land,
            "business_operating_location": profile.business_operating_location,
            "products_or_services": profile.products_or_services,
            "business_duration": profile.business_duration,
            "main_business_challenges": profile.main_business_challenges,
            "available_investment": profile.available_investment,
            "personal_contribution": profile.personal_contribution,
            "funding_required": profile.funding_required,
            "working_capital": profile.working_capital,
            "data_quality": profile.data_quality,
            "data_completeness": profile.data_completeness_score,
            "data_source": profile.data_source,
        },
        "message": "Business profile retrieved successfully",
    }

@router.patch("/{profile_id}", response_model=dict)
def update_business_profile(profile_id: int, updates: dict = Body(...), db: Session = Depends(get_db)):
    """Update business profile by ID."""
    profile = db.query(BusinessProfile).filter(BusinessProfile.id == profile_id).first()
    if not profile:
        raise HTTPException(status_code=404, detail="Business profile not found")
    
    for key, value in updates.items():
        if hasattr(profile, key) and value is not None:
            setattr(profile, key, value)
    
    if "available_investment" in updates and "personal_contribution" in updates:
        profile.funding_required = updates["available_investment"] - updates["personal_contribution"]
    
    db.commit()
    db.refresh(profile)
    
    return {
        "success": True,
        "data": {
            "profile_id": profile.id,
            "updated_fields": list(updates.keys()),
            "business_status": profile.business_status,
            "business_category": profile.business_category,
            "funding_required": profile.funding_required,
        },
        "message": "Business profile updated successfully",
    }

@router.delete("/{profile_id}", response_model=dict)
def delete_business_profile(profile_id: int, db: Session = Depends(get_db)):
    """Delete business profile by ID."""
    profile = db.query(BusinessProfile).filter(BusinessProfile.id == profile_id).first()
    if not profile:
        raise HTTPException(status_code=404, detail="Business profile not found")
    
    db.delete(profile)
    db.commit()
    
    return {
        "success": True,
        "data": {"profile_id": profile_id},
        "message": "Business profile deleted successfully",
    }
