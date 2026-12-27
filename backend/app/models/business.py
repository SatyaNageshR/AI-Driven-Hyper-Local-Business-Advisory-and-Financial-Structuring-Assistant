from sqlalchemy import Column, Integer, String, Text, DateTime, Float, Boolean, ForeignKey
from sqlalchemy.orm import relationship
from app.db import Base

class BusinessProfile(Base):
    __tablename__ = "business_profiles"
    
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    business_status = Column(String(20), nullable=False)
    business_category = Column(String(100), nullable=False)
    business_idea = Column(Text, nullable=True)
    business_experience = Column(String(100), nullable=False, default="No experience")
    relevant_skills = Column(Text, nullable=True)
    available_shop_or_land = Column(String(20), nullable=False)
    business_operating_location = Column(String(200), nullable=False)
    products_or_services = Column(Text, nullable=True)
    business_duration = Column(String(50), nullable=True)
    main_business_challenges = Column(Text, nullable=True)
    available_investment = Column(Float, nullable=False, default=0)
    personal_contribution = Column(Float, nullable=False, default=0)
    funding_required = Column(Float, nullable=False, default=0)
    working_capital = Column(Float, nullable=False, default=0)
    data_source = Column(String(30), default="user_provided")
    data_quality = Column(String(10), default="Low")
    data_completeness_score = Column(Integer, default=0)
    last_updated = Column(DateTime, nullable=True)
    created_at = Column(DateTime, nullable=True)
    
    user = relationship("User", backref="business_profiles")
