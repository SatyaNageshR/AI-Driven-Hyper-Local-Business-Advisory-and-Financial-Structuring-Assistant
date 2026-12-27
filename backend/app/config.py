import os

# Database configuration
DATABASE_URL = os.getenv("DATABASE_URL", "sqlite:///./business_advisor.db")

# API configuration
API_V1_STR = "/api/v1"
PROJECT_NAME = "AI-Driven Hyper-Local Business Advisory API"

# Application settings
DEBUG = os.getenv("DEBUG", "True").lower() == "true"
PROJECT_DEFAULT_REGION = "Telangana"
VOICE_SUPPORT_PRIORITY = ["Telugu", "English", "Hindi"]
REPORT_FORMATS = ["PDF", "JSON"]

# Financial defaults
DEFAULT_INTEREST_RATE = 12.0  # per annum, illustrative
DEFAULT_TENAURE_MONTHS = 12
DEFAULT_WORKING_CAPITAL_MONTHS = 3

# Data quality thresholds
DATA_QUALITY_LOW = "Low"
DATA_QUALITY_MEDIUM = "Medium"
DATA_QUALITY_HIGH = "High"

# Consent settings
CONSENT_PENDING = "pending"
CONSENT_GRANTED = "granted"
CONSENT_WITHDRAWN = "withdrawn"
