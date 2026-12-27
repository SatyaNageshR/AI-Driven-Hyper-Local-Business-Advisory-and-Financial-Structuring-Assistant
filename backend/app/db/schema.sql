-- Enhanced SQLite schema for AI-Driven Business Advisory

-- Users table with consent and privacy tracking
CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    age_group TEXT,
    state TEXT NOT NULL,
    district TEXT NOT NULL,
    mandal_block TEXT,
    village_town TEXT NOT NULL,
    pincode TEXT,
    preferred_language TEXT DEFAULT 'en' CHECK (preferred_language IN ('en', 'te', 'hi')),
    exact_gps_location TEXT,
    consent_status TEXT DEFAULT 'pending' CHECK (consent_status IN ('pending', 'granted', 'withdrawn')),
    data_source_reliability TEXT DEFAULT 'user_provided' CHECK (data_source_reliability IN ('user_provided', 'curated_reference_data', 'verified', 'sample_data')),
    data_completeness_score REAL DEFAULT 0,
    last_updated TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Business profiles table with business_profile_id linkage
CREATE TABLE IF NOT EXISTS business_profiles (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    business_status TEXT NOT NULL CHECK (business_status IN ('New', 'Existing', 'Planning')),
    business_category TEXT NOT NULL DEFAULT 'Help me choose',
    business_idea TEXT,
    business_experience TEXT NOT NULL DEFAULT 'No experience',
    relevant_skills TEXT,
    available_shop_or_land TEXT NOT NULL CHECK (available_shop_or_land IN ('Available', 'Not available', 'Not decided')),
    business_operating_location TEXT NOT NULL,
    products_or_services TEXT,
    business_duration TEXT,
    main_business_challenges TEXT,
    available_investment REAL NOT NULL DEFAULT 0,
    personal_contribution REAL DEFAULT 0,
    funding_required REAL DEFAULT 0,
    working_capital REAL DEFAULT 0,
    data_source TEXT DEFAULT 'user_provided' CHECK (data_source IN ('user_provided', 'curated_reference_data', 'sample_data', 'verified')),
    data_quality TEXT DEFAULT 'Low' CHECK (data_quality IN ('Low', 'Medium', 'High')),
    data_completeness_score REAL DEFAULT 0,
    last_updated TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Recommendations table linked via business_profile_id
CREATE TABLE IF NOT EXISTS recommendations (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    business_profile_id INTEGER NOT NULL,
    recommended_business TEXT,
    suitability_explanation TEXT,
    assessment_factors TEXT,
    data_quality TEXT DEFAULT 'Low' CHECK (data_quality IN ('Low', 'Medium', 'High')),
    limitations TEXT,
    data_source TEXT DEFAULT 'rule_based' CHECK (data_source IN ('user_provided', 'curated_reference_data', 'verified', 'sample_data', 'rule_based')),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (business_profile_id) REFERENCES business_profiles(id) ON DELETE CASCADE
);

-- Financial plans table with revenue/expense/profit distinction
CREATE TABLE IF NOT EXISTS financial_plans (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    business_profile_id INTEGER NOT NULL,
    project_cost REAL DEFAULT 0,
    personal_contribution REAL DEFAULT 0,
    funding_gap REAL DEFAULT 0,
    emi_amount REAL DEFAULT 0,
    tenure_months INTEGER DEFAULT 6,
    interest_rate REAL DEFAULT 12.0,
    sales_revenue REAL DEFAULT 0,
    cost_of_goods REAL DEFAULT 0,
    operating_expenses REAL DEFAULT 0,
    net_operating_profit REAL DEFAULT 0,
    loan_repayment REAL DEFAULT 0,
    data_source TEXT DEFAULT 'user_provided' CHECK (data_source IN ('user_provided', 'curated_reference_data', 'verified', 'sample_data')),
    data_quality TEXT DEFAULT 'Low' CHECK (data_quality IN ('Low', 'Medium', 'High')),
    data_completeness_score REAL DEFAULT 0,
    last_updated TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (business_profile_id) REFERENCES business_profiles(id) ON DELETE CASCADE
);

-- Government schemes table with official references
CREATE TABLE IF NOT EXISTS schemes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    implementing_agency TEXT,
    eligible_applicant_types TEXT,
    eligible_business_activities TEXT,
    financial_assistance_type TEXT,
    contribution_requirements TEXT,
    official_reference TEXT,
    official_website TEXT,
    last_verified DATE DEFAULT CURRENT_DATE,
    eligibility_conditions TEXT,
    data_source TEXT DEFAULT 'verified' CHECK (data_source IN ('user_provided', 'curated_reference_data', 'verified', 'sample_data')),
    data_quality TEXT DEFAULT 'High' CHECK (data_quality IN ('Low', 'Medium', 'High'))
);

-- Market analysis table with data source tracking
CREATE TABLE IF NOT EXISTS market_analysis (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    business_profile_id INTEGER NOT NULL,
    competitor_count INTEGER DEFAULT 0,
    competition_assessment TEXT DEFAULT 'Unknown' CHECK (competition_assessment IN ('Low', 'Medium', 'High', 'Insufficient data')),
    competition_data_source TEXT DEFAULT 'user_provided' CHECK (competition_data_source IN ('user_provided', 'mapped_data', 'sample_data')),
    coverage_status TEXT DEFAULT 'Limited' CHECK (competition_data_source IN ('Adequate', 'Limited', 'Insufficient')),
    retrieval_date DATE DEFAULT CURRENT_DATE,
    provider_update_date DATE,
    market_opportunity TEXT,
    data_quality TEXT DEFAULT 'Low' CHECK (data_quality IN ('Low', 'Medium', 'High')),
    data_completeness_score REAL DEFAULT 0,
    last_updated TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (business_profile_id) REFERENCES business_profiles(id) ON DELETE CASCADE
);

-- SWOT analysis table
CREATE TABLE IF NOT EXISTS swot_analysis (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    business_profile_id INTEGER NOT NULL,
    strengths TEXT,
    weaknesses TEXT,
    opportunities TEXT,
    threats TEXT,
    data_source TEXT DEFAULT 'user_provided' CHECK (data_source IN ('user_provided', 'curated_reference_data', 'verified', 'sample_data')),
    data_quality TEXT DEFAULT 'Low' CHECK (data_quality IN ('Low', 'Medium', 'High')),
    data_completeness_score REAL DEFAULT 0,
    last_updated TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (business_profile_id) REFERENCES business_profiles(id) ON DELETE CASCADE
);

-- User consent and progress tracking
CREATE TABLE IF NOT EXISTS user_progress (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER,
    current_step INTEGER DEFAULT 1,
    completed_fields JSON DEFAULT '{}',
    saved_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    resume_from_localstorage BOOLEAN DEFAULT FALSE,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
);

-- Create indexes for performance
CREATE INDEX IF NOT EXISTS idx_users_state ON users(state);
CREATE INDEX IF NOT EXISTS idx_users_district ON users(district);
CREATE INDEX IF NOT EXISTS idx_business_profiles_category ON business_profiles(business_category);
CREATE INDEX IF NOT EXISTS idx_business_profiles_status ON business_profiles(business_status);
CREATE INDEX IF NOT EXISTS idx_financial_profiles_profit ON financial_plans(net_operating_profit);
CREATE INDEX IF NOT EXISTS idx_market_analysis_competition ON market_analysis(competition_assessment);
CREATE INDEX IF NOT EXISTS idx_recommendations_quality ON recommendations(data_quality);
