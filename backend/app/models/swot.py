from sqlalchemy import Column, Integer, Text, DateTime, String, ForeignKey
from sqlalchemy.orm import relationship
from app.db import Base

class SWOTAnalysis(Base):
    __tablename__ = "swot_analysis"
    
    id = Column(Integer, primary_key=True, index=True)
    business_profile_id = Column(Integer, ForeignKey("business_profiles.id"), nullable=False)
    strengths = Column(Text, nullable=True)
    weaknesses = Column(Text, nullable=True)
    opportunities = Column(Text, nullable=True)
    threats = Column(Text, nullable=True)
    data_source = Column(String(30), default="user_provided")
    data_quality = Column(String(10), default="Low")
    data_completeness_score = Column(Integer, default=0)
    last_updated = Column(DateTime, nullable=True)
    created_at = Column(DateTime, nullable=True)
    
    business_profile = relationship("BusinessProfile", backref="swot_analyses")
