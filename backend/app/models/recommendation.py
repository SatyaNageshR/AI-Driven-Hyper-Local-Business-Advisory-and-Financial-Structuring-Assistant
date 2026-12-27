from sqlalchemy import Column, Integer, Text, String, DateTime, ForeignKey
from sqlalchemy.orm import relationship
from app.db import Base

class Recommendation(Base):
    __tablename__ = "recommendations"
    
    id = Column(Integer, primary_key=True, index=True)
    business_profile_id = Column(Integer, ForeignKey("business_profiles.id"), nullable=False)
    recommended_business = Column(Text, nullable=True)
    suitability_explanation = Column(Text, nullable=True)
    assessment_factors = Column(Text, nullable=True)
    data_quality = Column(String(10), default="Low")
    limitations = Column(Text, nullable=True)
    data_source = Column(String(30), default="rule_based")
    created_at = Column(DateTime, nullable=True)
    
    business_profile = relationship("BusinessProfile", backref="recommendations")
