from sqlalchemy import Column, Integer, Text, DateTime, Boolean, ForeignKey
from sqlalchemy.orm import relationship
from app.db import Base

class UserProgress(Base):
    __tablename__ = "user_progress"
    
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=True)
    current_step = Column(Integer, nullable=False, default=1)
    completed_fields = Column(Text, nullable=False, default="{}")
    saved_at = Column(DateTime, nullable=True)
    resume_from_localstorage = Column(Boolean, nullable=False, default=False)
    
    user = relationship("User", backref="progress_records")
