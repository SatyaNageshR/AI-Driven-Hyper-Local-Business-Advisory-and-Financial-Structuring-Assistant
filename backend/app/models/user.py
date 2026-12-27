from sqlalchemy import Column, Integer, String, Text, DateTime, Boolean, ForeignKey
from sqlalchemy.orm import relationship
from app.db import Base

class User(Base):
    __tablename__ = "users"
    
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(100), nullable=False)
    age_group = Column(String(50), nullable=True)
    state = Column(String(100), nullable=False)
    district = Column(String(100), nullable=False)
    mandal_block = Column(String(100), nullable=True)
    village_town = Column(String(100), nullable=False)
    pincode = Column(String(10), nullable=True)
    preferred_language = Column(String(10), default="en")
    consent_status = Column(String(20), default="pending")
    data_source_reliability = Column(String(30), default="user_provided")
    data_completeness_score = Column(Integer, default=0)
    last_updated = Column(DateTime, nullable=True)
    created_at = Column(DateTime, nullable=True)
