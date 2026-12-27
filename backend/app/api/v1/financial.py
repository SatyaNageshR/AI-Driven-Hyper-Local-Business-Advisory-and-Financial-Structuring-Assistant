from fastapi import APIRouter, Depends, HTTPException, Body
from sqlalchemy.orm import Session
from app.db import get_db
from app.models.financial import FinancialPlan

router = APIRouter(tags=["financial"])

@router.post("/calculate", response_model=dict)
def calculate_project_cost(
    business_profile_id: int = Body(...),
    db: Session = Depends(get_db),
):
    """Calculate project cost and funding gap."""
    from app.models.business import BusinessProfile
    profile = db.query(BusinessProfile).filter(BusinessProfile.id == business_profile_id).first()
    if not profile:
        raise HTTPException(status_code=404, detail="Business profile not found")
    
    cost_components = {
        "business_setup": 10000,
        "equipment": 20000,
        "inventory": 5000,
        "infrastructure": 15000,
        "marketing": 5000,
        "working_capital": profile.working_capital if profile.working_capital else 15000,
    }
    
    total_cost = sum(cost_components.values())
    
    funding_gap = total_cost - profile.personal_contribution if profile.personal_contribution else None
    
    financial_plan = db.query(FinancialPlan).filter(FinancialPlan.business_profile_id == profile.id).first()
    if not financial_plan:
        financial_plan = FinancialPlan(business_profile_id=profile.id)
        db.add(financial_plan)
    
    financial_plan.project_cost = total_cost
    financial_plan.personal_contribution = profile.personal_contribution
    financial_plan.funding_gap = funding_gap
    financial_plan.interest_rate = 12.0
    db.commit()
    db.refresh(financial_plan)
    
    r = (financial_plan.interest_rate / 100) / 12
    n = 12
    p = funding_gap if funding_gap else 0
    if p > 0 and r > 0:
        emi = p * r * (1 + r) ** n / ((1 + r) ** n - 1)
    else:
        emi = 0
    
    total_interest = emi * n - p
    total_repayment = emi * n
    
    return {
        "success": True,
        "data": {
            "project_cost_breakdown": cost_components,
            "total_project_cost": total_cost,
            "personal_contribution": profile.personal_contribution,
            "funding_gap": funding_gap,
            "emi": round(emi, 2),
            "total_interest": round(total_interest, 2),
            "total_repayment": round(total_repayment, 2),
            "interest_rate": financial_plan.interest_rate,
            "tenure_months": n,
            "label": "Estimated EMI - not a loan offer",
        },
        "message": "Project cost and funding gap calculated",
        "disclaimer": "All calculations are estimates for demonstration purposes only. Not a loan quotation or approval. Actual terms may vary.",
    }

@router.post("/emi", response_model=dict)
def calculate_emi(
    funding_amount: float = Body(...),
    interest_rate: float = Body(12.0),
    tenure_months: int = Body(12),
    db: Session = Depends(get_db),
):
    """Calculate EMI estimate (clearly labelled as estimate, not loan offer)."""
    if funding_amount <= 0:
        raise HTTPException(status_code=400, detail="Funding amount must be positive")
    
    r = (interest_rate / 100) / 12
    n = tenure_months
    
    if r > 0 and n > 0:
        emi = funding_amount * r * (1 + r) ** n / ((1 + r) ** n - 1)
    else:
        emi = funding_amount / n
    
    total_interest = emi * n - funding_amount
    total_repayment = emi * n
    
    return {
        "success": True,
        "data": {
            "funding_amount": funding_amount,
            "interest_rate": interest_rate,
            "tenure_months": tenure_months,
            "emi": round(emi, 2),
            "total_interest": round(total_interest, 2),
            "total_repayment": round(total_repayment, 2),
            "label": "Estimated EMI - not a loan offer",
            "disclaimer": "Estimated EMI for demonstration purposes only. Not a loan quotation or approval. Consult financial institutions for actual rates.",
        },
        "message": "EMI calculation completed",
    }
