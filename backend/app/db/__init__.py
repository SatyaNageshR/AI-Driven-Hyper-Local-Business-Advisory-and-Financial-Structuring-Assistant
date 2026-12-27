import sqlite3
from sqlalchemy import create_engine, Column, Integer, String, Float, DateTime, Text, Boolean
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker

# Use SQLite for development
engine = create_engine(
    "sqlite:///./business_advisor.db",
    connect_args={"check_same_thread": False},
    echo=False,
)

SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

# Single Base instance shared by all models
Base = declarative_base()

# Dependency to get DB session
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

def init_db():
    """Initialize database by creating all tables from SQLAlchemy models."""
    Base.metadata.create_all(bind=engine)
    
    # Also run the raw SQL schema for any additional columns/types
    with open("app/db/schema.sql", "r") as f:
        schema_sql = f.read()
    conn = sqlite3.connect("./business_advisor.db")
    cursor = conn.cursor()
    for statement in schema_sql.split(";"):
        statement = statement.strip()
        if statement:
            try:
                cursor.execute(statement)
            except Exception:
                pass  # Some statements may already exist
    conn.commit()
    conn.close()
