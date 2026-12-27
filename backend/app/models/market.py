from sqlalchemy import Column, Integer, String, DateTime, Text, ForeignKey
from sqlalchemy.orm import relationship
from app.db import Base

class MarketAnalysis(Base):
    __tablename__ = "market_analysis"
    
    id = Column(Integer, primary_key=True, index=True)
    business_profile_id = Column(Integer, ForeignKey("business_profiles.id"), nullable=False)
    competitor_count = Column(Integer, nullable=False, default=0)
    competition_assessment = Column(String(30), default="Unknown")
    competition_data_source = Column(String(30), default="user_provided")
    coverage_status = Column(String(30), default="Limited")
    retrieval_date = Column(DateTime, nullable=True)
    provider_update_date = Column(DateTime, nullable=True)
    market_opportunity = Column(Text, nullable=True)
    data_quality = Column(String(10), default="Low")
    data_completeness_score = Column(Integer, default=0)
    last_updated = Column(DateTime, nullable=True)
    
    business_profile = relationship("BusinessProfile", backref="market_analyses")
