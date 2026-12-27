from fastapi import APIRouter, Depends, HTTPException, Body
from sqlalchemy.orm import Session
from app.db import get_db
from app.models.user import User
from app.models.user_progress import UserProgress

router = APIRouter(tags=["users"])

@router.post("/profile", response_model=dict)
def create_user_profile(
    name: str = Body(...),
    age_group: str = Body(None),
    state: str = Body(...),
    district: str = Body(...),
    mandal_block: str = Body(None),
    village_town: str = Body(...),
    pincode: str = Body(None),
    preferred_language: str = Body("en"),
    consent_status: str = Body("pending"),
    db: Session = Depends(get_db),
):
    """Create or update user profile with consent handling."""
    user = db.query(User).filter(User.name == name).first()
    
    if user is None:
        user = User(
            name=name,
            age_group=age_group,
            state=state,
            district=district,
            mandal_block=mandal_block,
            village_town=village_town,
            pincode=pincode,
            preferred_language=preferred_language,
            consent_status=consent_status,
        )
        db.add(user)
        db.commit()
        db.refresh(user)
    else:
        user.age_group = age_group
        user.state = state
        user.district = district
        user.mandal_block = mandal_block
        user.village_town = village_town
        user.pincode = pincode
        user.preferred_language = preferred_language
        user.consent_status = consent_status
        db.commit()
        db.refresh(user)
    
    progress = db.query(UserProgress).filter(UserProgress.user_id == user.id).first()
    if progress is None:
        progress = UserProgress(user_id=user.id)
        db.add(progress)
    progress.current_step = 1
    db.commit()
    
    return {
        "success": True,
        "data": {
            "user_id": user.id,
            "name": user.name,
            "state": user.state,
            "district": user.district,
            "village": user.village_town,
            "language": user.preferred_language,
            "consent": user.consent_status,
            "progress_step": progress.current_step,
        },
        "message": "User profile created/updated successfully",
    }

@router.get("/progress/{user_id}", response_model=dict)
def get_user_progress(user_id: int, db: Session = Depends(get_db)):
    """Get user onboarding progress for resume functionality."""
    progress = db.query(UserProgress).filter(UserProgress.user_id == user_id).first()
    if not progress:
        raise HTTPException(status_code=404, detail="Progress not found")
    
    user = db.query(User).filter(User.id == user_id).first()
    return {
        "success": True,
        "data": {
            "user_id": user.id,
            "current_step": progress.current_step,
            "completed_fields": progress.completed_fields,
            "resume_from_localstorage": progress.resume_from_localstorage,
            "can_resume": progress.current_step > 1,
        },
        "message": "User progress retrieved successfully",
    }

@router.post("/progress", response_model=dict)
def update_user_progress(
    user_id: int = Body(...),
    current_step: int = Body(...),
    completed_fields: dict = Body({}),
    resume_from_localstorage: bool = Body(False),
    db: Session = Depends(get_db),
):
    """Update user onboarding progress for save-protect functionality."""
    progress = db.query(UserProgress).filter(UserProgress.user_id == user_id).first()
    if not progress:
        progress = UserProgress(user_id=user_id)
        db.add(progress)
    
    progress.current_step = current_step
    progress.completed_fields = completed_fields
    progress.resume_from_localstorage = resume_from_localstorage
    progress.saved_at = None
    db.commit()
    
    return {
        "success": True,
        "data": {
            "current_step": progress.current_step,
            "completed_fields": progress.completed_fields,
            "resume_from_localstorage": progress.resume_from_localstorage,
        },
        "message": "User progress updated successfully",
    }
