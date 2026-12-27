from sqlalchemy import Column, Integer, Float, DateTime, String, ForeignKey
from sqlalchemy.orm import relationship
from app.db import Base

class FinancialPlan(Base):
    __tablename__ = "financial_plans"
    
    id = Column(Integer, primary_key=True, index=True)
    business_profile_id = Column(Integer, ForeignKey("business_profiles.id"), nullable=False)
    project_cost = Column(Float, nullable=False, default=0)
    personal_contribution = Column(Float, nullable=False, default=0)
    funding_gap = Column(Float, nullable=False, default=0)
    emi_amount = Column(Float, nullable=False, default=0)
    tenure_months = Column(Integer, nullable=False, default=12)
    interest_rate = Column(Float, nullable=False, default=12.0)
    sales_revenue = Column(Float, nullable=False, default=0)
    cost_of_goods = Column(Float, nullable=False, default=0)
    operating_expenses = Column(Float, nullable=False, default=0)
    net_operating_profit = Column(Float, nullable=False, default=0)
    loan_repayment = Column(Float, nullable=False, default=0)
    data_source = Column(String(30), default="user_provided")
    data_quality = Column(String(10), default="Low")
    data_completeness_score = Column(Integer, default=0)
    last_updated = Column(DateTime, nullable=True)
    created_at = Column(DateTime, nullable=True)
    
    business_profile = relationship("BusinessProfile", backref="financial_plans")
