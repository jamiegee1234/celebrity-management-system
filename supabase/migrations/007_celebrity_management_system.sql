-- Celebrity Management System Schema
-- This migration adds all tables for the celebrity management system

-- Enable necessary extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- Session storage table for future auth implementation
CREATE TABLE IF NOT EXISTS sessions (
  sid VARCHAR PRIMARY KEY,
  sess JSONB NOT NULL,
  expire TIMESTAMP NOT NULL
);

CREATE INDEX IF NOT EXISTS IDX_session_expire ON sessions(expire);

-- Celebrity profiles with detailed attributes
CREATE TABLE IF NOT EXISTS celebrities (
  id VARCHAR PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL,
  industry VARCHAR(50) NOT NULL, -- acting, music, sports, social_media, business
  tier VARCHAR(20) NOT NULL DEFAULT 'D-List', -- A-List, B-List, C-List, D-List
  profile_image_url TEXT,
  
  -- Core Attributes (0-100 scale)
  acting INTEGER DEFAULT 50,
  charisma INTEGER DEFAULT 50,
  social_media_savvy INTEGER DEFAULT 50,
  professionalism INTEGER DEFAULT 50,
  controversy_resistance INTEGER DEFAULT 50,
  musicality INTEGER DEFAULT 50,
  athleticism INTEGER DEFAULT 50,
  business_acumen INTEGER DEFAULT 50,
  creativity INTEGER DEFAULT 50,
  marketability INTEGER DEFAULT 50,
  
  -- Reputation metrics (0-100 scale)
  public_reputation INTEGER DEFAULT 50,
  industry_reputation INTEGER DEFAULT 50,
  media_relations INTEGER DEFAULT 50,
  
  -- Financial data
  monthly_earnings DECIMAL(12,2) DEFAULT 0,
  total_net_worth DECIMAL(15,2) DEFAULT 0,
  
  -- Status tracking
  is_active BOOLEAN DEFAULT TRUE,
  current_status VARCHAR(50) DEFAULT 'Available', -- Available, Busy, Crisis, Negotiating
  
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Projects (movies, albums, tours, endorsements)
CREATE TABLE IF NOT EXISTS projects (
  id VARCHAR PRIMARY KEY DEFAULT gen_random_uuid(),
  title VARCHAR(255) NOT NULL,
  type VARCHAR(50) NOT NULL, -- movie, album, tour, endorsement, appearance
  status VARCHAR(50) NOT NULL DEFAULT 'Planning', -- Planning, Pre-Production, Production, Post-Production, Released, Cancelled
  budget DECIMAL(15,2),
  expected_revenue DECIMAL(15,2),
  actual_revenue DECIMAL(15,2) DEFAULT 0,
  
  -- Timeline
  start_date TIMESTAMP,
  end_date TIMESTAMP,
  release_date TIMESTAMP,
  
  -- Quality metrics
  production_quality INTEGER DEFAULT 50, -- 0-100
  marketing_budget DECIMAL(12,2) DEFAULT 0,
  
  -- Metadata
  description TEXT,
  genre VARCHAR(100),
  target_audience VARCHAR(100),
  
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Celebrity-Project relationships
CREATE TABLE IF NOT EXISTS celebrity_projects (
  id VARCHAR PRIMARY KEY DEFAULT gen_random_uuid(),
  celebrity_id VARCHAR NOT NULL REFERENCES celebrities(id) ON DELETE CASCADE,
  project_id VARCHAR NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  role VARCHAR(100) NOT NULL, -- Lead Actor, Supporting, Producer, etc.
  compensation DECIMAL(12,2),
  equity_percentage DECIMAL(5,2) DEFAULT 0,
  
  created_at TIMESTAMP DEFAULT NOW()
);

-- Crisis and reputation events
CREATE TABLE IF NOT EXISTS crises (
  id VARCHAR PRIMARY KEY DEFAULT gen_random_uuid(),
  celebrity_id VARCHAR NOT NULL REFERENCES celebrities(id) ON DELETE CASCADE,
  title VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  severity VARCHAR(20) NOT NULL, -- Low, Medium, High, Critical
  type VARCHAR(50) NOT NULL, -- scandal, lawsuit, controversy, accident
  status VARCHAR(20) NOT NULL DEFAULT 'Active', -- Active, Resolved, Escalated
  
  -- Impact metrics
  reputation_impact INTEGER DEFAULT 0, -- Can be negative
  media_attention INTEGER DEFAULT 0, -- 0-100
  
  -- Response tracking
  response_strategy VARCHAR(100),
  response_cost DECIMAL(10,2) DEFAULT 0,
  response_deadline TIMESTAMP,
  
  created_at TIMESTAMP DEFAULT NOW(),
  resolved_at TIMESTAMP
);

-- Industry news and events
CREATE TABLE IF NOT EXISTS news (
  id VARCHAR PRIMARY KEY DEFAULT gen_random_uuid(),
  title VARCHAR(255) NOT NULL,
  content TEXT NOT NULL,
  source VARCHAR(100) NOT NULL,
  category VARCHAR(50) NOT NULL, -- industry, celebrity, project, crisis
  priority VARCHAR(20) DEFAULT 'Normal', -- Low, Normal, High, Breaking
  
  -- Related entities
  celebrity_id VARCHAR REFERENCES celebrities(id),
  project_id VARCHAR REFERENCES projects(id),
  
  published_at TIMESTAMP DEFAULT NOW(),
  created_at TIMESTAMP DEFAULT NOW()
);

-- Financial transactions and revenue tracking
CREATE TABLE IF NOT EXISTS financial_transactions (
  id VARCHAR PRIMARY KEY DEFAULT gen_random_uuid(),
  celebrity_id VARCHAR NOT NULL REFERENCES celebrities(id) ON DELETE CASCADE,
  project_id VARCHAR REFERENCES projects(id),
  
  type VARCHAR(50) NOT NULL, -- earnings, expenses, investment, royalty
  category VARCHAR(100) NOT NULL, -- project_fee, endorsement, appearance, training, legal, lifestyle
  amount DECIMAL(15,2) NOT NULL,
  description TEXT,
  
  transaction_date TIMESTAMP DEFAULT NOW(),
  created_at TIMESTAMP DEFAULT NOW()
);

-- Deadlines and important dates
CREATE TABLE IF NOT EXISTS deadlines (
  id VARCHAR PRIMARY KEY DEFAULT gen_random_uuid(),
  celebrity_id VARCHAR NOT NULL REFERENCES celebrities(id) ON DELETE CASCADE,
  project_id VARCHAR REFERENCES projects(id),
  
  title VARCHAR(255) NOT NULL,
  description TEXT,
  type VARCHAR(50) NOT NULL, -- contract_decision, award_submission, press_tour, production_start
  priority VARCHAR(20) DEFAULT 'Medium', -- Low, Medium, High, Critical
  
  due_date TIMESTAMP NOT NULL,
  is_completed BOOLEAN DEFAULT FALSE,
  completed_at TIMESTAMP,
  
  created_at TIMESTAMP DEFAULT NOW()
);

-- AI Personalities table for Inworld AI integration
CREATE TABLE IF NOT EXISTS ai_personalities (
  id VARCHAR PRIMARY KEY DEFAULT gen_random_uuid(),
  celebrity_id VARCHAR NOT NULL REFERENCES celebrities(id) ON DELETE CASCADE,
  personality_data JSONB NOT NULL, -- Core personality traits, speech patterns
  memory_system JSONB DEFAULT '{}', -- AI memory and context
  behavior_patterns JSONB DEFAULT '{}', -- Decision-making patterns
  voice_settings JSONB, -- Voice generation settings
  conversation_history JSONB DEFAULT '[]', -- Recent interactions
  last_updated TIMESTAMP DEFAULT NOW(),
  created_at TIMESTAMP DEFAULT NOW()
);

-- Career milestones and achievements
CREATE TABLE IF NOT EXISTS career_milestones (
  id VARCHAR PRIMARY KEY DEFAULT gen_random_uuid(),
  celebrity_id VARCHAR NOT NULL REFERENCES celebrities(id) ON DELETE CASCADE,
  milestone_type VARCHAR(50) NOT NULL, -- award, breakthrough_role, chart_topper, viral_moment
  title VARCHAR(255) NOT NULL,
  description TEXT,
  achievement_data JSONB, -- Award details, stats, etc.
  prestige_value INTEGER DEFAULT 0, -- Industry impact score
  public_impact INTEGER DEFAULT 0, -- Public recognition score
  unlocked_features TEXT[], -- New opportunities unlocked
  achieved_at TIMESTAMP NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Business ventures and investments
CREATE TABLE IF NOT EXISTS business_ventures (
  id VARCHAR PRIMARY KEY DEFAULT gen_random_uuid(),
  celebrity_id VARCHAR NOT NULL REFERENCES celebrities(id) ON DELETE CASCADE,
  venture_type VARCHAR(50) NOT NULL, -- restaurant, clothing_line, tech_startup, production_company
  name VARCHAR(255) NOT NULL,
  description TEXT,
  investment_amount DECIMAL(15,2) NOT NULL,
  current_valuation DECIMAL(15,2) DEFAULT 0,
  monthly_revenue DECIMAL(12,2) DEFAULT 0,
  equity_percentage DECIMAL(5,2) NOT NULL,
  status VARCHAR(50) DEFAULT 'Active', -- Active, Sold, Failed, IPO
  launched_at TIMESTAMP NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Professional achievements and awards
CREATE TABLE IF NOT EXISTS awards (
  id VARCHAR PRIMARY KEY DEFAULT gen_random_uuid(),
  celebrity_id VARCHAR NOT NULL REFERENCES celebrities(id) ON DELETE CASCADE,
  project_id VARCHAR REFERENCES projects(id),
  award_name VARCHAR(255) NOT NULL, -- Oscar, Grammy, Emmy, Golden Globe
  category VARCHAR(255) NOT NULL,
  result VARCHAR(50) NOT NULL, -- Won, Nominated, Shortlisted
  year INTEGER NOT NULL,
  ceremony VARCHAR(255),
  importance VARCHAR(20) DEFAULT 'Medium', -- Low, Medium, High, Legendary
  created_at TIMESTAMP DEFAULT NOW()
);

-- Enhanced celebrity profiles with Football Manager-style data
CREATE TABLE IF NOT EXISTS celebrity_profiles (
  id VARCHAR PRIMARY KEY DEFAULT gen_random_uuid(),
  celebrity_id VARCHAR NOT NULL REFERENCES celebrities(id) ON DELETE CASCADE,
  real_photo_url TEXT, -- Professional headshot URL
  birth_date TIMESTAMP,
  birth_place VARCHAR(255),
  nationality VARCHAR(100),
  height VARCHAR(20),
  education TEXT,
  family_background TEXT,
  career_start_date TIMESTAMP,
  breakthrough TEXT, -- First major success
  signature TEXT, -- Known for
  personal_quotes TEXT[],
  social_media_followers JSONB, -- Platform-specific follower counts
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Create indexes for performance
CREATE INDEX IF NOT EXISTS idx_celebrities_industry ON celebrities(industry);
CREATE INDEX IF NOT EXISTS idx_celebrities_tier ON celebrities(tier);
CREATE INDEX IF NOT EXISTS idx_celebrities_is_active ON celebrities(is_active);
CREATE INDEX IF NOT EXISTS idx_projects_type ON projects(type);
CREATE INDEX IF NOT EXISTS idx_projects_status ON projects(status);
CREATE INDEX IF NOT EXISTS idx_celebrity_projects_celebrity_id ON celebrity_projects(celebrity_id);
CREATE INDEX IF NOT EXISTS idx_celebrity_projects_project_id ON celebrity_projects(project_id);
CREATE INDEX IF NOT EXISTS idx_crises_celebrity_id ON crises(celebrity_id);
CREATE INDEX IF NOT EXISTS idx_crises_status ON crises(status);
CREATE INDEX IF NOT EXISTS idx_news_category ON news(category);
CREATE INDEX IF NOT EXISTS idx_news_published_at ON news(published_at);
CREATE INDEX IF NOT EXISTS idx_financial_transactions_celebrity_id ON financial_transactions(celebrity_id);
CREATE INDEX IF NOT EXISTS idx_financial_transactions_type ON financial_transactions(type);
CREATE INDEX IF NOT EXISTS idx_deadlines_celebrity_id ON deadlines(celebrity_id);
CREATE INDEX IF NOT EXISTS idx_deadlines_due_date ON deadlines(due_date);
CREATE INDEX IF NOT EXISTS idx_deadlines_is_completed ON deadlines(is_completed);
CREATE INDEX IF NOT EXISTS idx_ai_personalities_celebrity_id ON ai_personalities(celebrity_id);
CREATE INDEX IF NOT EXISTS idx_career_milestones_celebrity_id ON career_milestones(celebrity_id);
CREATE INDEX IF NOT EXISTS idx_business_ventures_celebrity_id ON business_ventures(celebrity_id);
CREATE INDEX IF NOT EXISTS idx_awards_celebrity_id ON awards(celebrity_id);
CREATE INDEX IF NOT EXISTS idx_celebrity_profiles_celebrity_id ON celebrity_profiles(celebrity_id);

-- Row Level Security (RLS) Policies
ALTER TABLE celebrities ENABLE ROW LEVEL SECURITY;
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE celebrity_projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE crises ENABLE ROW LEVEL SECURITY;
ALTER TABLE news ENABLE ROW LEVEL SECURITY;
ALTER TABLE financial_transactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE deadlines ENABLE ROW LEVEL SECURITY;
ALTER TABLE ai_personalities ENABLE ROW LEVEL SECURITY;
ALTER TABLE career_milestones ENABLE ROW LEVEL SECURITY;
ALTER TABLE business_ventures ENABLE ROW LEVEL SECURITY;
ALTER TABLE awards ENABLE ROW LEVEL SECURITY;
ALTER TABLE celebrity_profiles ENABLE ROW LEVEL SECURITY;

-- RLS Policies for public read access
CREATE POLICY "Public read access" ON celebrities FOR SELECT USING (true);
CREATE POLICY "Public read access" ON projects FOR SELECT USING (true);
CREATE POLICY "Public read access" ON celebrity_projects FOR SELECT USING (true);
CREATE POLICY "Public read access" ON crises FOR SELECT USING (true);
CREATE POLICY "Public read access" ON news FOR SELECT USING (true);
CREATE POLICY "Public read access" ON financial_transactions FOR SELECT USING (true);
CREATE POLICY "Public read access" ON deadlines FOR SELECT USING (true);
CREATE POLICY "Public read access" ON ai_personalities FOR SELECT USING (true);
CREATE POLICY "Public read access" ON career_milestones FOR SELECT USING (true);
CREATE POLICY "Public read access" ON business_ventures FOR SELECT USING (true);
CREATE POLICY "Public read access" ON awards FOR SELECT USING (true);
CREATE POLICY "Public read access" ON celebrity_profiles FOR SELECT USING (true);

-- RLS Policies for authenticated write access
CREATE POLICY "Authenticated insert" ON celebrities FOR INSERT WITH CHECK (true);
CREATE POLICY "Authenticated update" ON celebrities FOR UPDATE USING (true);
CREATE POLICY "Authenticated insert" ON projects FOR INSERT WITH CHECK (true);
CREATE POLICY "Authenticated update" ON projects FOR UPDATE USING (true);
CREATE POLICY "Authenticated insert" ON celebrity_projects FOR INSERT WITH CHECK (true);
CREATE POLICY "Authenticated update" ON celebrity_projects FOR UPDATE USING (true);
CREATE POLICY "Authenticated insert" ON crises FOR INSERT WITH CHECK (true);
CREATE POLICY "Authenticated update" ON crises FOR UPDATE USING (true);
CREATE POLICY "Authenticated insert" ON news FOR INSERT WITH CHECK (true);
CREATE POLICY "Authenticated update" ON news FOR UPDATE USING (true);
CREATE POLICY "Authenticated insert" ON financial_transactions FOR INSERT WITH CHECK (true);
CREATE POLICY "Authenticated update" ON financial_transactions FOR UPDATE USING (true);
CREATE POLICY "Authenticated insert" ON deadlines FOR INSERT WITH CHECK (true);
CREATE POLICY "Authenticated update" ON deadlines FOR UPDATE USING (true);
CREATE POLICY "Authenticated insert" ON ai_personalities FOR INSERT WITH CHECK (true);
CREATE POLICY "Authenticated update" ON ai_personalities FOR UPDATE USING (true);
CREATE POLICY "Authenticated insert" ON career_milestones FOR INSERT WITH CHECK (true);
CREATE POLICY "Authenticated update" ON career_milestones FOR UPDATE USING (true);
CREATE POLICY "Authenticated insert" ON business_ventures FOR INSERT WITH CHECK (true);
CREATE POLICY "Authenticated update" ON business_ventures FOR UPDATE USING (true);
CREATE POLICY "Authenticated insert" ON awards FOR INSERT WITH CHECK (true);
CREATE POLICY "Authenticated update" ON awards FOR UPDATE USING (true);
CREATE POLICY "Authenticated insert" ON celebrity_profiles FOR INSERT WITH CHECK (true);
CREATE POLICY "Authenticated update" ON celebrity_profiles FOR UPDATE USING (true);

-- Insert sample celebrities for testing
INSERT INTO celebrities (name, industry, tier, acting, charisma, social_media_savvy, professionalism, controversy_resistance, musicality, athleticism, business_acumen, creativity, marketability, public_reputation, industry_reputation, media_relations, monthly_earnings, total_net_worth, current_status)
SELECT * FROM (VALUES 
  ('Emma Stone', 'acting', 'A-List', 95, 90, 85, 95, 90, 70, 75, 80, 90, 95, 95, 90, 85, 2000000, 50000000, 'Available'),
  ('Tom Hanks', 'acting', 'A-List', 98, 95, 80, 98, 95, 65, 70, 85, 90, 95, 98, 95, 90, 3000000, 400000000, 'Available'),
  ('Taylor Swift', 'music', 'A-List', 85, 95, 98, 90, 85, 95, 80, 90, 95, 98, 95, 90, 95, 5000000, 800000000, 'Busy'),
  ('LeBron James', 'sports', 'A-List', 75, 90, 95, 85, 90, 70, 98, 85, 80, 95, 90, 85, 90, 4000000, 1000000000, 'Available'),
  ('Kim Kardashian', 'social_media', 'A-List', 70, 95, 98, 80, 75, 65, 70, 90, 85, 90, 85, 80, 85, 3000000, 1200000000, 'Busy')
) AS v(name, industry, tier, acting, charisma, social_media_savvy, professionalism, controversy_resistance, musicality, athleticism, business_acumen, creativity, marketability, public_reputation, industry_reputation, media_relations, monthly_earnings, total_net_worth, current_status)
WHERE NOT EXISTS (SELECT 1 FROM celebrities LIMIT 1);

-- Insert sample projects
INSERT INTO projects (title, type, status, budget, expected_revenue, description, genre, target_audience)
SELECT * FROM (VALUES 
  ('The Amazing Spider-Man 3', 'movie', 'Planning', 200000000, 800000000, 'The next installment in the Spider-Man franchise', 'Action', 'General Audience'),
  ('Midnights Tour 2024', 'tour', 'Production', 50000000, 200000000, 'World tour supporting the Midnights album', 'Pop', 'Young Adults'),
  ('Space Jam 3', 'movie', 'Pre-Production', 150000000, 600000000, 'Sequel to the Space Jam franchise', 'Animation', 'Family'),
  ('Kardashian Kollection 2024', 'endorsement', 'Production', 10000000, 50000000, 'New fashion line collaboration', 'Fashion', 'Young Adults')
) AS v(title, type, status, budget, expected_revenue, description, genre, target_audience)
WHERE NOT EXISTS (SELECT 1 FROM projects LIMIT 1);

-- Insert sample celebrity-project relationships
INSERT INTO celebrity_projects (celebrity_id, project_id, role, compensation, equity_percentage)
SELECT c.id, p.id, 
  CASE 
    WHEN p.title LIKE '%Spider-Man%' THEN 'Lead Actress'
    WHEN p.title LIKE '%Midnights%' THEN 'Headliner'
    WHEN p.title LIKE '%Space Jam%' THEN 'Lead Actor'
    WHEN p.title LIKE '%Kardashian%' THEN 'Brand Ambassador'
  END,
  CASE 
    WHEN p.title LIKE '%Spider-Man%' THEN 15000000
    WHEN p.title LIKE '%Midnights%' THEN 5000000
    WHEN p.title LIKE '%Space Jam%' THEN 20000000
    WHEN p.title LIKE '%Kardashian%' THEN 2000000
  END,
  CASE 
    WHEN p.title LIKE '%Spider-Man%' THEN 5.0
    WHEN p.title LIKE '%Midnights%' THEN 15.0
    WHEN p.title LIKE '%Space Jam%' THEN 8.0
    WHEN p.title LIKE '%Kardashian%' THEN 10.0
  END
FROM celebrities c, projects p
WHERE NOT EXISTS (SELECT 1 FROM celebrity_projects LIMIT 1)
AND (
  (c.name = 'Emma Stone' AND p.title LIKE '%Spider-Man%') OR
  (c.name = 'Taylor Swift' AND p.title LIKE '%Midnights%') OR
  (c.name = 'LeBron James' AND p.title LIKE '%Space Jam%') OR
  (c.name = 'Kim Kardashian' AND p.title LIKE '%Kardashian%')
); 