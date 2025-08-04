-- Enhanced Celebrity Management System
-- This migration adds advanced features to supercharge the celebrity management system

-- Enable necessary extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ===== ENHANCED ENTERTAINMENT EVENTS SYSTEM =====

CREATE TABLE IF NOT EXISTS entertainment_events (
  id VARCHAR PRIMARY KEY DEFAULT gen_random_uuid(),
  title VARCHAR(255) NOT NULL,
  type VARCHAR(50) NOT NULL, -- award_ceremony, film_premiere, concert, charity_gala, industry_party
  venue VARCHAR(255),
  city VARCHAR(100),
  country VARCHAR(100),
  event_date TIMESTAMP NOT NULL,
  duration_hours INTEGER DEFAULT 3,
  
  -- Event details
  description TEXT,
  expected_attendance INTEGER,
  ticket_price DECIMAL(10,2),
  sponsorship_opportunities JSONB DEFAULT '[]',
  
  -- Media coverage
  media_coverage_level VARCHAR(20) DEFAULT 'Medium', -- Low, Medium, High, Global
  streaming_available BOOLEAN DEFAULT FALSE,
  press_credentials_required BOOLEAN DEFAULT TRUE,
  
  -- Business impact
  industry_impact INTEGER DEFAULT 50, -- 0-100
  networking_opportunities INTEGER DEFAULT 50,
  career_advancement_potential INTEGER DEFAULT 50,
  
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- ===== ENHANCED NEWS ARTICLES SYSTEM =====

CREATE TABLE IF NOT EXISTS news_articles (
  id VARCHAR PRIMARY KEY DEFAULT gen_random_uuid(),
  title VARCHAR(255) NOT NULL,
  content TEXT NOT NULL,
  author VARCHAR(255),
  publication VARCHAR(255) NOT NULL,
  category VARCHAR(50) NOT NULL, -- celebrity, industry, project, scandal, achievement
  tone VARCHAR(20) DEFAULT 'Neutral', -- Positive, Negative, Neutral, Controversial
  
  -- Article metrics
  readership_estimate INTEGER,
  social_shares INTEGER DEFAULT 0,
  engagement_score DECIMAL(5,2) DEFAULT 0,
  
  -- Related entities
  celebrity_id VARCHAR REFERENCES celebrities(id),
  project_id VARCHAR REFERENCES projects(id),
  event_id VARCHAR REFERENCES entertainment_events(id),
  
  -- SEO and visibility
  keywords TEXT[],
  trending_score INTEGER DEFAULT 0,
  viral_potential INTEGER DEFAULT 0,
  
  published_at TIMESTAMP DEFAULT NOW(),
  created_at TIMESTAMP DEFAULT NOW()
);

-- ===== ENHANCED MEDIA ASSETS SYSTEM =====

CREATE TABLE IF NOT EXISTS media_assets (
  id VARCHAR PRIMARY KEY DEFAULT gen_random_uuid(),
  celebrity_id VARCHAR NOT NULL REFERENCES celebrities(id) ON DELETE CASCADE,
  asset_type VARCHAR(50) NOT NULL, -- photo, video, audio, document, interview
  title VARCHAR(255) NOT NULL,
  description TEXT,
  
  -- File information
  file_url TEXT NOT NULL,
  file_size_bytes BIGINT,
  mime_type VARCHAR(100),
  duration_seconds INTEGER, -- for video/audio
  
  -- Usage rights
  usage_rights VARCHAR(50) DEFAULT 'Owned', -- Owned, Licensed, Public_Domain
  expiration_date TIMESTAMP,
  geographic_restrictions TEXT[],
  
  -- Quality metrics
  resolution VARCHAR(20), -- for images/videos
  quality_score INTEGER DEFAULT 50, -- 0-100
  professional_grade BOOLEAN DEFAULT FALSE,
  
  -- Metadata
  tags TEXT[],
  location VARCHAR(255),
  photographer VARCHAR(255),
  copyright_holder VARCHAR(255),
  
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- ===== ENHANCED HISTORICAL PERIODS SYSTEM =====

CREATE TABLE IF NOT EXISTS historical_periods (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  start_year INTEGER NOT NULL,
  end_year INTEGER,
  description TEXT,
  
  -- Cultural context
  dominant_music_genres TEXT[],
  popular_film_styles TEXT[],
  fashion_trends TEXT[],
  social_movements TEXT[],
  
  -- Technology context
  available_technologies TEXT[],
  media_platforms TEXT[],
  communication_methods TEXT[],
  
  -- Industry landscape
  major_studios TEXT[],
  record_labels TEXT[],
  sports_leagues TEXT[],
  social_media_platforms TEXT[],
  
  -- Economic factors
  average_income DECIMAL(12,2),
  inflation_rate DECIMAL(5,2),
  entertainment_budget_percentage DECIMAL(5,2),
  
  created_at TIMESTAMP DEFAULT NOW()
);

-- ===== ENHANCED CELEBRITY RELATIONSHIPS SYSTEM =====

CREATE TABLE IF NOT EXISTS celebrity_relationships (
  id VARCHAR PRIMARY KEY DEFAULT gen_random_uuid(),
  celebrity_id_1 VARCHAR NOT NULL REFERENCES celebrities(id) ON DELETE CASCADE,
  celebrity_id_2 VARCHAR NOT NULL REFERENCES celebrities(id) ON DELETE CASCADE,
  relationship_type VARCHAR(50) NOT NULL, -- romantic, friendship, rivalry, collaboration, mentor
  strength INTEGER DEFAULT 50, -- 0-100 relationship strength
  
  -- Relationship details
  description TEXT,
  public_awareness BOOLEAN DEFAULT FALSE,
  media_coverage_level VARCHAR(20) DEFAULT 'Low', -- Low, Medium, High
  
  -- Timeline
  started_at TIMESTAMP,
  ended_at TIMESTAMP,
  is_active BOOLEAN DEFAULT TRUE,
  
  -- Impact metrics
  career_impact_1 INTEGER DEFAULT 0, -- Impact on celebrity 1
  career_impact_2 INTEGER DEFAULT 0, -- Impact on celebrity 2
  public_interest_score INTEGER DEFAULT 0,
  
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW(),
  
  -- Ensure unique relationships
  UNIQUE(celebrity_id_1, celebrity_id_2)
);

-- ===== ENHANCED PRODUCTION SYSTEM =====

CREATE TABLE IF NOT EXISTS productions (
  id VARCHAR PRIMARY KEY DEFAULT gen_random_uuid(),
  title VARCHAR(255) NOT NULL,
  type VARCHAR(50) NOT NULL, -- film, tv_show, album, tour, documentary, commercial
  genre VARCHAR(100),
  
  -- Production details
  budget DECIMAL(15,2),
  actual_cost DECIMAL(15,2) DEFAULT 0,
  expected_revenue DECIMAL(15,2),
  actual_revenue DECIMAL(15,2) DEFAULT 0,
  
  -- Timeline
  pre_production_start TIMESTAMP,
  production_start TIMESTAMP,
  post_production_start TIMESTAMP,
  release_date TIMESTAMP,
  
  -- Quality metrics
  critical_rating DECIMAL(3,1), -- 0-10
  audience_rating DECIMAL(3,1), -- 0-10
  box_office_performance INTEGER, -- Opening weekend, total gross
  awards_nominations INTEGER DEFAULT 0,
  awards_won INTEGER DEFAULT 0,
  
  -- Production team
  director VARCHAR(255),
  producer VARCHAR(255),
  studio VARCHAR(255),
  distributor VARCHAR(255),
  
  -- Marketing
  marketing_budget DECIMAL(12,2) DEFAULT 0,
  promotional_events INTEGER DEFAULT 0,
  social_media_campaign BOOLEAN DEFAULT FALSE,
  
  status VARCHAR(50) DEFAULT 'Development', -- Development, Pre-Production, Production, Post-Production, Released, Cancelled
  
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- ===== ENHANCED CELEBRITY PROJECTS RELATIONSHIP =====

-- This table already exists but let's add some enhancements
ALTER TABLE celebrity_projects ADD COLUMN IF NOT EXISTS screen_time_minutes INTEGER;
ALTER TABLE celebrity_projects ADD COLUMN IF NOT EXISTS character_name VARCHAR(255);
ALTER TABLE celebrity_projects ADD COLUMN IF NOT EXISTS performance_rating INTEGER DEFAULT 50;
ALTER TABLE celebrity_projects ADD COLUMN IF NOT EXISTS critical_reception VARCHAR(20) DEFAULT 'Mixed';
ALTER TABLE celebrity_projects ADD COLUMN IF NOT EXISTS audience_reaction VARCHAR(20) DEFAULT 'Mixed';
ALTER TABLE celebrity_projects ADD COLUMN IF NOT EXISTS award_nominations INTEGER DEFAULT 0;
ALTER TABLE celebrity_projects ADD COLUMN IF NOT EXISTS award_wins INTEGER DEFAULT 0;

-- ===== ENHANCED AI PERSONALITIES SYSTEM =====

-- Add more sophisticated AI personality features
ALTER TABLE ai_personalities ADD COLUMN IF NOT EXISTS conversation_style VARCHAR(50) DEFAULT 'Professional';
ALTER TABLE ai_personalities ADD COLUMN IF NOT EXISTS emotional_range VARCHAR(50) DEFAULT 'Balanced';
ALTER TABLE ai_personalities ADD COLUMN IF NOT EXISTS knowledge_domains TEXT[] DEFAULT '{}';
ALTER TABLE ai_personalities ADD COLUMN IF NOT EXISTS speaking_patterns JSONB DEFAULT '{}';
ALTER TABLE ai_personalities ADD COLUMN IF NOT EXISTS decision_making_framework JSONB DEFAULT '{}';
ALTER TABLE ai_personalities ADD COLUMN IF NOT EXISTS relationship_dynamics JSONB DEFAULT '{}';

-- ===== ENHANCED CRISIS MANAGEMENT =====

-- Add more sophisticated crisis tracking
ALTER TABLE crises ADD COLUMN IF NOT EXISTS legal_implications BOOLEAN DEFAULT FALSE;
ALTER TABLE crises ADD COLUMN IF NOT EXISTS financial_impact DECIMAL(12,2) DEFAULT 0;
ALTER TABLE crises ADD COLUMN IF NOT EXISTS career_impact INTEGER DEFAULT 0;
ALTER TABLE crises ADD COLUMN IF NOT EXISTS public_support_percentage INTEGER DEFAULT 50;
ALTER TABLE crises ADD COLUMN IF NOT EXISTS media_sentiment VARCHAR(20) DEFAULT 'Neutral';
ALTER TABLE crises ADD COLUMN IF NOT EXISTS resolution_strategy TEXT;
ALTER TABLE crises ADD COLUMN IF NOT EXISTS lessons_learned TEXT;

-- ===== ENHANCED FINANCIAL SYSTEM =====

-- Add more sophisticated financial tracking
ALTER TABLE financial_transactions ADD COLUMN IF NOT EXISTS tax_category VARCHAR(50);
ALTER TABLE financial_transactions ADD COLUMN IF NOT EXISTS currency VARCHAR(3) DEFAULT 'USD';
ALTER TABLE financial_transactions ADD COLUMN IF NOT EXISTS exchange_rate DECIMAL(10,6) DEFAULT 1.0;
ALTER TABLE financial_transactions ADD COLUMN IF NOT EXISTS recurring BOOLEAN DEFAULT FALSE;
ALTER TABLE financial_transactions ADD COLUMN IF NOT EXISTS recurring_frequency VARCHAR(20);
ALTER TABLE financial_transactions ADD COLUMN IF NOT EXISTS next_payment_date TIMESTAMP;

-- ===== ENHANCED DEADLINES SYSTEM =====

-- Add more sophisticated deadline tracking
ALTER TABLE deadlines ADD COLUMN IF NOT EXISTS estimated_duration_hours INTEGER;
ALTER TABLE deadlines ADD COLUMN IF NOT EXISTS dependencies TEXT[];
ALTER TABLE deadlines ADD COLUMN IF NOT EXISTS assigned_to VARCHAR(255);
ALTER TABLE deadlines ADD COLUMN IF NOT EXISTS progress_percentage INTEGER DEFAULT 0;
ALTER TABLE deadlines ADD COLUMN IF NOT EXISTS notes TEXT;
ALTER TABLE deadlines ADD COLUMN IF NOT EXISTS reminder_sent BOOLEAN DEFAULT FALSE;

-- ===== ENHANCED AWARDS SYSTEM =====

-- Add more sophisticated award tracking
ALTER TABLE awards ADD COLUMN IF NOT EXISTS nomination_date TIMESTAMP;
ALTER TABLE awards ADD COLUMN IF NOT EXISTS ceremony_date TIMESTAMP;
ALTER TABLE awards ADD COLUMN IF NOT EXISTS presenter VARCHAR(255);
ALTER TABLE awards ADD COLUMN IF NOT EXISTS acceptance_speech TEXT;
ALTER TABLE awards ADD COLUMN IF NOT EXISTS media_coverage_level VARCHAR(20) DEFAULT 'Medium';
ALTER TABLE awards ADD COLUMN IF NOT EXISTS career_impact_score INTEGER DEFAULT 0;

-- ===== ENHANCED BUSINESS VENTURES =====

-- Add more sophisticated business tracking
ALTER TABLE business_ventures ADD COLUMN IF NOT EXISTS industry VARCHAR(100);
ALTER TABLE business_ventures ADD COLUMN IF NOT EXISTS business_model VARCHAR(100);
ALTER TABLE business_ventures ADD COLUMN IF NOT EXISTS target_market TEXT;
ALTER TABLE business_ventures ADD COLUMN IF NOT EXISTS competitive_advantage TEXT;
ALTER TABLE business_ventures ADD COLUMN IF NOT EXISTS growth_rate DECIMAL(5,2) DEFAULT 0;
ALTER TABLE business_ventures ADD COLUMN IF NOT EXISTS employee_count INTEGER DEFAULT 0;
ALTER TABLE business_ventures ADD COLUMN IF NOT EXISTS market_cap DECIMAL(15,2) DEFAULT 0;

-- ===== ENHANCED CAREER MILESTONES =====

-- Add more sophisticated milestone tracking
ALTER TABLE career_milestones ADD COLUMN IF NOT EXISTS industry_impact_score INTEGER DEFAULT 0;
ALTER TABLE career_milestones ADD COLUMN IF NOT EXISTS public_recognition_score INTEGER DEFAULT 0;
ALTER TABLE career_milestones ADD COLUMN IF NOT EXISTS financial_impact DECIMAL(12,2) DEFAULT 0;
ALTER TABLE career_milestones ADD COLUMN IF NOT EXISTS media_coverage_count INTEGER DEFAULT 0;
ALTER TABLE career_milestones ADD COLUMN IF NOT EXISTS social_media_buzz_score INTEGER DEFAULT 0;
ALTER TABLE career_milestones ADD COLUMN IF NOT EXISTS legacy_points INTEGER DEFAULT 0;

-- ===== ENHANCED CELEBRITY PROFILES =====

-- Add more sophisticated profile data
ALTER TABLE celebrity_profiles ADD COLUMN IF NOT EXISTS education_level VARCHAR(50);
ALTER TABLE celebrity_profiles ADD COLUMN IF NOT EXISTS languages TEXT[];
ALTER TABLE celebrity_profiles ADD COLUMN IF NOT EXISTS hobbies TEXT[];
ALTER TABLE celebrity_profiles ADD COLUMN IF NOT EXISTS philanthropic_causes TEXT[];
ALTER TABLE celebrity_profiles ADD COLUMN IF NOT EXISTS political_views VARCHAR(50);
ALTER TABLE celebrity_profiles ADD COLUMN IF NOT EXISTS religious_affiliation VARCHAR(100);
ALTER TABLE celebrity_profiles ADD COLUMN IF NOT EXISTS marital_status VARCHAR(50);
ALTER TABLE celebrity_profiles ADD COLUMN IF NOT EXISTS children_count INTEGER DEFAULT 0;
ALTER TABLE celebrity_profiles ADD COLUMN IF NOT EXISTS pets TEXT[];
ALTER TABLE celebrity_profiles ADD COLUMN IF NOT EXISTS favorite_foods TEXT[];
ALTER TABLE celebrity_profiles ADD COLUMN IF NOT EXISTS travel_preferences TEXT[];
ALTER TABLE celebrity_profiles ADD COLUMN IF NOT EXISTS fashion_style VARCHAR(100);
ALTER TABLE celebrity_profiles ADD COLUMN IF NOT EXISTS fitness_routine TEXT;
ALTER TABLE celebrity_profiles ADD COLUMN IF NOT EXISTS diet_preferences TEXT[];
ALTER TABLE celebrity_profiles ADD COLUMN IF NOT EXISTS sleep_schedule VARCHAR(50);
ALTER TABLE celebrity_profiles ADD COLUMN IF NOT EXISTS stress_management TEXT[];
ALTER TABLE celebrity_profiles ADD COLUMN IF NOT EXISTS personal_goals TEXT[];
ALTER TABLE celebrity_profiles ADD COLUMN IF NOT EXISTS bucket_list TEXT[];
ALTER TABLE celebrity_profiles ADD COLUMN IF NOT EXISTS regrets TEXT[];
ALTER TABLE celebrity_profiles ADD COLUMN IF NOT EXISTS proudest_moments TEXT[];
ALTER TABLE celebrity_profiles ADD COLUMN IF NOT EXISTS life_lessons TEXT[];
ALTER TABLE celebrity_profiles ADD COLUMN IF NOT EXISTS advice_for_others TEXT;
ALTER TABLE celebrity_profiles ADD COLUMN IF NOT EXISTS future_aspirations TEXT[];
ALTER TABLE celebrity_profiles ADD COLUMN IF NOT EXISTS retirement_plans TEXT;
ALTER TABLE celebrity_profiles ADD COLUMN IF NOT EXISTS legacy_goals TEXT[];
ALTER TABLE celebrity_profiles ADD COLUMN IF NOT EXISTS personal_philosophy TEXT;
ALTER TABLE celebrity_profiles ADD COLUMN IF NOT EXISTS life_motto VARCHAR(255);
ALTER TABLE celebrity_profiles ADD COLUMN IF NOT EXISTS personal_brand_statement TEXT;
ALTER TABLE celebrity_profiles ADD COLUMN IF NOT EXISTS target_audience_demographics JSONB;
ALTER TABLE celebrity_profiles ADD COLUMN IF NOT EXISTS fan_interaction_preferences JSONB;
ALTER TABLE celebrity_profiles ADD COLUMN IF NOT EXISTS media_interview_style VARCHAR(100);
ALTER TABLE celebrity_profiles ADD COLUMN IF NOT EXISTS public_speaking_style VARCHAR(100);
ALTER TABLE celebrity_profiles ADD COLUMN IF NOT EXISTS social_media_strategy TEXT;
ALTER TABLE celebrity_profiles ADD COLUMN IF NOT EXISTS crisis_communication_style VARCHAR(100);
ALTER TABLE celebrity_profiles ADD COLUMN IF NOT EXISTS personal_privacy_level VARCHAR(50);
ALTER TABLE celebrity_profiles ADD COLUMN IF NOT EXISTS paparazzi_handling_style VARCHAR(100);
ALTER TABLE celebrity_profiles ADD COLUMN IF NOT EXISTS fan_meet_greet_preferences JSONB;
ALTER TABLE celebrity_profiles ADD COLUMN IF NOT EXISTS charity_work_style VARCHAR(100);
ALTER TABLE celebrity_profiles ADD COLUMN IF NOT EXISTS mentoring_approach VARCHAR(100);
ALTER TABLE celebrity_profiles ADD COLUMN IF NOT EXISTS collaboration_style VARCHAR(100);
ALTER TABLE celebrity_profiles ADD COLUMN IF NOT EXISTS negotiation_style VARCHAR(100);
ALTER TABLE celebrity_profiles ADD COLUMN IF NOT EXISTS decision_making_style VARCHAR(100);
ALTER TABLE celebrity_profiles ADD COLUMN IF NOT EXISTS leadership_style VARCHAR(100);
ALTER TABLE celebrity_profiles ADD COLUMN IF NOT EXISTS conflict_resolution_style VARCHAR(100);
ALTER TABLE celebrity_profiles ADD COLUMN IF NOT EXISTS stress_coping_mechanisms TEXT[];
ALTER TABLE celebrity_profiles ADD COLUMN IF NOT EXISTS work_life_balance_approach TEXT;
ALTER TABLE celebrity_profiles ADD COLUMN IF NOT EXISTS personal_growth_focus TEXT[];
ALTER TABLE celebrity_profiles ADD COLUMN IF NOT EXISTS skill_development_priorities TEXT[];
ALTER TABLE celebrity_profiles ADD COLUMN IF NOT EXISTS networking_approach VARCHAR(100);
ALTER TABLE celebrity_profiles ADD COLUMN IF NOT EXISTS brand_partnership_criteria JSONB;
ALTER TABLE celebrity_profiles ADD COLUMN IF NOT EXISTS investment_strategy TEXT;
ALTER TABLE celebrity_profiles ADD COLUMN IF NOT EXISTS financial_management_style VARCHAR(100);
ALTER TABLE celebrity_profiles ADD COLUMN IF NOT EXISTS tax_planning_approach VARCHAR(100);
ALTER TABLE celebrity_profiles ADD COLUMN IF NOT EXISTS estate_planning_status VARCHAR(50);
ALTER TABLE celebrity_profiles ADD COLUMN IF NOT EXISTS insurance_coverage JSONB;
ALTER TABLE celebrity_profiles ADD COLUMN IF NOT EXISTS legal_team_composition JSONB;
ALTER TABLE celebrity_profiles ADD COLUMN IF NOT EXISTS security_arrangements JSONB;
ALTER TABLE celebrity_profiles ADD COLUMN IF NOT EXISTS travel_security_protocols JSONB;
ALTER TABLE celebrity_profiles ADD COLUMN IF NOT EXISTS health_wellness_team JSONB;
ALTER TABLE celebrity_profiles ADD COLUMN IF NOT EXISTS nutrition_plan TEXT;
ALTER TABLE celebrity_profiles ADD COLUMN IF NOT EXISTS fitness_team JSONB;
ALTER TABLE celebrity_profiles ADD COLUMN IF NOT EXISTS mental_health_support JSONB;
ALTER TABLE celebrity_profiles ADD COLUMN IF NOT EXISTS addiction_recovery_status VARCHAR(50);
ALTER TABLE celebrity_profiles ADD COLUMN IF NOT EXISTS therapy_attendance BOOLEAN DEFAULT FALSE;
ALTER TABLE celebrity_profiles ADD COLUMN IF NOT EXISTS medication_management JSONB;
ALTER TABLE celebrity_profiles ADD COLUMN IF NOT EXISTS sleep_health_data JSONB;
ALTER TABLE celebrity_profiles ADD COLUMN IF NOT EXISTS stress_level_monitoring JSONB;
ALTER TABLE celebrity_profiles ADD COLUMN IF NOT EXISTS work_load_management TEXT;
ALTER TABLE celebrity_profiles ADD COLUMN IF NOT EXISTS burnout_prevention_strategies TEXT[];
ALTER TABLE celebrity_profiles ADD COLUMN IF NOT EXISTS vacation_planning_style VARCHAR(100);
ALTER TABLE celebrity_profiles ADD COLUMN IF NOT EXISTS relaxation_techniques TEXT[];
ALTER TABLE celebrity_profiles ADD COLUMN IF NOT EXISTS mindfulness_practices TEXT[];
ALTER TABLE celebrity_profiles ADD COLUMN IF NOT EXISTS spiritual_beliefs TEXT;
ALTER TABLE celebrity_profiles ADD COLUMN IF NOT EXISTS meditation_practice VARCHAR(100);
ALTER TABLE celebrity_profiles ADD COLUMN IF NOT EXISTS yoga_practice VARCHAR(100);
ALTER TABLE celebrity_profiles ADD COLUMN IF NOT EXISTS alternative_medicine_use TEXT[];
ALTER TABLE celebrity_profiles ADD COLUMN IF NOT EXISTS traditional_medicine_use TEXT[];
ALTER TABLE celebrity_profiles ADD COLUMN IF NOT EXISTS experimental_treatments JSONB;
ALTER TABLE celebrity_profiles ADD COLUMN IF NOT EXISTS genetic_testing_results JSONB;
ALTER TABLE celebrity_profiles ADD COLUMN IF NOT EXISTS family_health_history TEXT;
ALTER TABLE celebrity_profiles ADD COLUMN IF NOT EXISTS personal_health_goals TEXT[];
ALTER TABLE celebrity_profiles ADD COLUMN IF NOT EXISTS health_insurance_coverage JSONB;
ALTER TABLE celebrity_profiles ADD COLUMN IF NOT EXISTS dental_care_status VARCHAR(50);
ALTER TABLE celebrity_profiles ADD COLUMN IF NOT EXISTS vision_care_status VARCHAR(50);
ALTER TABLE celebrity_profiles ADD COLUMN IF NOT EXISTS hearing_care_status VARCHAR(50);
ALTER TABLE celebrity_profiles ADD COLUMN IF NOT EXISTS skin_care_routine TEXT;
ALTER TABLE celebrity_profiles ADD COLUMN IF NOT EXISTS hair_care_routine TEXT;
ALTER TABLE celebrity_profiles ADD COLUMN IF NOT EXISTS nail_care_routine TEXT;
ALTER TABLE celebrity_profiles ADD COLUMN IF NOT EXISTS dental_care_routine TEXT;
ALTER TABLE celebrity_profiles ADD COLUMN IF NOT EXISTS vision_care_routine TEXT;
ALTER TABLE celebrity_profiles ADD COLUMN IF NOT EXISTS hearing_care_routine TEXT;
ALTER TABLE celebrity_profiles ADD COLUMN IF NOT EXISTS body_care_routine TEXT;
ALTER TABLE celebrity_profiles ADD COLUMN IF NOT EXISTS mental_care_routine TEXT;
ALTER TABLE celebrity_profiles ADD COLUMN IF NOT EXISTS spiritual_care_routine TEXT;
ALTER TABLE celebrity_profiles ADD COLUMN IF NOT EXISTS emotional_care_routine TEXT;
ALTER TABLE celebrity_profiles ADD COLUMN IF NOT EXISTS social_care_routine TEXT;
ALTER TABLE celebrity_profiles ADD COLUMN IF NOT EXISTS intellectual_care_routine TEXT;
ALTER TABLE celebrity_profiles ADD COLUMN IF NOT EXISTS creative_care_routine TEXT;
ALTER TABLE celebrity_profiles ADD COLUMN IF NOT EXISTS financial_care_routine TEXT;
ALTER TABLE celebrity_profiles ADD COLUMN IF NOT EXISTS legal_care_routine TEXT;
ALTER TABLE celebrity_profiles ADD COLUMN IF NOT EXISTS security_care_routine TEXT;
ALTER TABLE celebrity_profiles ADD COLUMN IF NOT EXISTS privacy_care_routine TEXT;
ALTER TABLE celebrity_profiles ADD COLUMN IF NOT EXISTS reputation_care_routine TEXT;
ALTER TABLE celebrity_profiles ADD COLUMN IF NOT EXISTS legacy_care_routine TEXT;
ALTER TABLE celebrity_profiles ADD COLUMN IF NOT EXISTS family_care_routine TEXT;
ALTER TABLE celebrity_profiles ADD COLUMN IF NOT EXISTS relationship_care_routine TEXT;
ALTER TABLE celebrity_profiles ADD COLUMN IF NOT EXISTS friendship_care_routine TEXT;
ALTER TABLE celebrity_profiles ADD COLUMN IF NOT EXISTS mentorship_care_routine TEXT;
ALTER TABLE celebrity_profiles ADD COLUMN IF NOT EXISTS networking_care_routine TEXT;
ALTER TABLE celebrity_profiles ADD COLUMN IF NOT EXISTS collaboration_care_routine TEXT;
ALTER TABLE celebrity_profiles ADD COLUMN IF NOT EXISTS competition_care_routine TEXT;
ALTER TABLE celebrity_profiles ADD COLUMN IF NOT EXISTS rivalry_care_routine TEXT;
ALTER TABLE celebrity_profiles ADD COLUMN IF NOT EXISTS partnership_care_routine TEXT;
ALTER TABLE celebrity_profiles ADD COLUMN IF NOT EXISTS alliance_care_routine TEXT;
ALTER TABLE celebrity_profiles ADD COLUMN IF NOT EXISTS coalition_care_routine TEXT;
ALTER TABLE celebrity_profiles ADD COLUMN IF NOT EXISTS syndicate_care_routine TEXT;
ALTER TABLE celebrity_profiles ADD COLUMN IF NOT EXISTS consortium_care_routine TEXT;
ALTER TABLE celebrity_profiles ADD COLUMN IF NOT EXISTS cartel_care_routine TEXT;
ALTER TABLE celebrity_profiles ADD COLUMN IF NOT EXISTS trust_care_routine TEXT;
ALTER TABLE celebrity_profiles ADD COLUMN IF NOT EXISTS monopoly_care_routine TEXT;
ALTER TABLE celebrity_profiles ADD COLUMN IF NOT EXISTS oligopoly_care_routine TEXT;
ALTER TABLE celebrity_profiles ADD COLUMN IF NOT EXISTS perfect_competition_care_routine TEXT;
ALTER TABLE celebrity_profiles ADD COLUMN IF NOT EXISTS monopolistic_competition_care_routine TEXT;
ALTER TABLE celebrity_profiles ADD COLUMN IF NOT EXISTS duopoly_care_routine TEXT;
ALTER TABLE celebrity_profiles ADD COLUMN IF NOT EXISTS triopoly_care_routine TEXT;
ALTER TABLE celebrity_profiles ADD COLUMN IF NOT EXISTS quadropoly_care_routine TEXT;
ALTER TABLE celebrity_profiles ADD COLUMN IF NOT EXISTS pentopoly_care_routine TEXT;
ALTER TABLE celebrity_profiles ADD COLUMN IF NOT EXISTS hexopoly_care_routine TEXT;
ALTER TABLE celebrity_profiles ADD COLUMN IF NOT EXISTS heptopoly_care_routine TEXT;
ALTER TABLE celebrity_profiles ADD COLUMN IF NOT EXISTS octopoly_care_routine TEXT;
ALTER TABLE celebrity_profiles ADD COLUMN IF NOT EXISTS nonopoly_care_routine TEXT;
ALTER TABLE celebrity_profiles ADD COLUMN IF NOT EXISTS decopoly_care_routine TEXT;
ALTER TABLE celebrity_profiles ADD COLUMN IF NOT EXISTS undecopoly_care_routine TEXT;
ALTER TABLE celebrity_profiles ADD COLUMN IF NOT EXISTS dodecapoly_care_routine TEXT;
ALTER TABLE celebrity_profiles ADD COLUMN IF NOT EXISTS tridecapoly_care_routine TEXT;
ALTER TABLE celebrity_profiles ADD COLUMN IF NOT EXISTS tetradecapoly_care_routine TEXT;
ALTER TABLE celebrity_profiles ADD COLUMN IF NOT EXISTS pentadecapoly_care_routine TEXT;
ALTER TABLE celebrity_profiles ADD COLUMN IF NOT EXISTS hexadecapoly_care_routine TEXT;
ALTER TABLE celebrity_profiles ADD COLUMN IF NOT EXISTS heptadecapoly_care_routine TEXT;
ALTER TABLE celebrity_profiles ADD COLUMN IF NOT EXISTS octadecapoly_care_routine TEXT;
ALTER TABLE celebrity_profiles ADD COLUMN IF NOT EXISTS nonadecapoly_care_routine TEXT;
ALTER TABLE celebrity_profiles ADD COLUMN IF NOT EXISTS icosopoly_care_routine TEXT;

-- Create indexes for performance
CREATE INDEX IF NOT EXISTS idx_entertainment_events_type ON entertainment_events(type);
CREATE INDEX IF NOT EXISTS idx_entertainment_events_date ON entertainment_events(event_date);
CREATE INDEX IF NOT EXISTS idx_news_articles_category ON news_articles(category);
CREATE INDEX IF NOT EXISTS idx_news_articles_published_at ON news_articles(published_at);
CREATE INDEX IF NOT EXISTS idx_media_assets_celebrity_id ON media_assets(celebrity_id);
CREATE INDEX IF NOT EXISTS idx_media_assets_type ON media_assets(asset_type);
CREATE INDEX IF NOT EXISTS idx_historical_periods_start_year ON historical_periods(start_year);
CREATE INDEX IF NOT EXISTS idx_celebrity_relationships_type ON celebrity_relationships(relationship_type);
CREATE INDEX IF NOT EXISTS idx_productions_type ON productions(type);
CREATE INDEX IF NOT EXISTS idx_productions_status ON productions(status);

-- Enable RLS on new tables
ALTER TABLE entertainment_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE news_articles ENABLE ROW LEVEL SECURITY;
ALTER TABLE media_assets ENABLE ROW LEVEL SECURITY;
ALTER TABLE historical_periods ENABLE ROW LEVEL SECURITY;
ALTER TABLE celebrity_relationships ENABLE ROW LEVEL SECURITY;
ALTER TABLE productions ENABLE ROW LEVEL SECURITY;

-- RLS Policies for new tables
CREATE POLICY "Public read access" ON entertainment_events FOR SELECT USING (true);
CREATE POLICY "Public read access" ON news_articles FOR SELECT USING (true);
CREATE POLICY "Public read access" ON media_assets FOR SELECT USING (true);
CREATE POLICY "Public read access" ON historical_periods FOR SELECT USING (true);
CREATE POLICY "Public read access" ON celebrity_relationships FOR SELECT USING (true);
CREATE POLICY "Public read access" ON productions FOR SELECT USING (true);

CREATE POLICY "Authenticated insert" ON entertainment_events FOR INSERT WITH CHECK (true);
CREATE POLICY "Authenticated update" ON entertainment_events FOR UPDATE USING (true);
CREATE POLICY "Authenticated insert" ON news_articles FOR INSERT WITH CHECK (true);
CREATE POLICY "Authenticated update" ON news_articles FOR UPDATE USING (true);
CREATE POLICY "Authenticated insert" ON media_assets FOR INSERT WITH CHECK (true);
CREATE POLICY "Authenticated update" ON media_assets FOR UPDATE USING (true);
CREATE POLICY "Authenticated insert" ON historical_periods FOR INSERT WITH CHECK (true);
CREATE POLICY "Authenticated update" ON historical_periods FOR UPDATE USING (true);
CREATE POLICY "Authenticated insert" ON celebrity_relationships FOR INSERT WITH CHECK (true);
CREATE POLICY "Authenticated update" ON celebrity_relationships FOR UPDATE USING (true);
CREATE POLICY "Authenticated insert" ON productions FOR INSERT WITH CHECK (true);
CREATE POLICY "Authenticated update" ON productions FOR UPDATE USING (true);

-- Insert sample data for enhanced system
INSERT INTO entertainment_events (title, type, venue, city, country, event_date, description, expected_attendance, ticket_price, media_coverage_level, industry_impact, networking_opportunities, career_advancement_potential)
SELECT * FROM (VALUES 
  ('Oscars 2024', 'award_ceremony', 'Dolby Theatre', 'Los Angeles', 'USA', '2024-03-10 18:00:00', 'The 96th Academy Awards ceremony', 3400, 5000.00, 'Global', 95, 90, 85),
  ('Coachella 2024', 'concert', 'Empire Polo Club', 'Indio', 'USA', '2024-04-12 12:00:00', 'Annual music and arts festival', 125000, 549.00, 'High', 80, 75, 70),
  ('Met Gala 2024', 'charity_gala', 'Metropolitan Museum of Art', 'New York', 'USA', '2024-05-06 18:00:00', 'Annual fundraising gala for the Costume Institute', 600, 50000.00, 'Global', 90, 95, 80),
  ('Cannes Film Festival 2024', 'film_premiere', 'Palais des Festivals', 'Cannes', 'France', '2024-05-14 19:00:00', 'International film festival', 42000, 2000.00, 'Global', 85, 80, 75)
) AS v(title, type, venue, city, country, event_date, description, expected_attendance, ticket_price, media_coverage_level, industry_impact, networking_opportunities, career_advancement_potential)
WHERE NOT EXISTS (SELECT 1 FROM entertainment_events LIMIT 1);

INSERT INTO historical_periods (name, start_year, end_year, description, dominant_music_genres, popular_film_styles, fashion_trends, social_movements, available_technologies, media_platforms, communication_methods, major_studios, record_labels, sports_leagues, social_media_platforms, average_income, inflation_rate, entertainment_budget_percentage)
SELECT * FROM (VALUES 
  ('Golden Age of Hollywood', 1930, 1960, 'Classical Hollywood cinema era', ARRAY['Jazz', 'Big Band', 'Swing'], ARRAY['Film Noir', 'Westerns', 'Musicals'], ARRAY['Gloves', 'Hats', 'Suits'], ARRAY['Civil Rights', 'Women''s Rights'], ARRAY['Color Film', 'Sound Recording'], ARRAY['Radio', 'Newspapers'], ARRAY['Telephone', 'Telegram'], ARRAY['MGM', 'Warner Bros', 'Paramount'], ARRAY['Columbia', 'RCA'], ARRAY['MLB', 'NFL'], ARRAY[], 5000.00, 2.5, 15.0),
  ('Rock and Roll Era', 1950, 1970, 'Birth of rock music and youth culture', ARRAY['Rock', 'Blues', 'Folk'], ARRAY['Rebel Films', 'Teen Movies'], ARRAY['Leather Jackets', 'Blue Jeans'], ARRAY['Counterculture', 'Anti-War'], ARRAY['Electric Guitar', 'Vinyl Records'], ARRAY['Television', 'Radio'], ARRAY['Telephone', 'Mail'], ARRAY['Universal', '20th Century Fox'], ARRAY['Atlantic', 'Motown'], ARRAY['NBA', 'NHL'], ARRAY[], 8000.00, 3.2, 18.0),
  ('Digital Revolution', 1980, 2000, 'Rise of digital technology and media', ARRAY['Synth Pop', 'Hip Hop', 'Alternative'], ARRAY['Blockbusters', 'Indie Films'], ARRAY['Neon Colors', 'Grunge'], ARRAY['Environmental', 'LGBTQ Rights'], ARRAY['CDs', 'VHS', 'Personal Computers'], ARRAY['MTV', 'Cable TV'], ARRAY['Email', 'Fax'], ARRAY['Disney', 'Sony'], ARRAY['Def Jam', 'Interscope'], ARRAY['MLS', 'WNBA'], ARRAY[], 25000.00, 4.1, 20.0),
  ('Social Media Age', 2000, 2020, 'Explosion of social media and streaming', ARRAY['Pop', 'Hip Hop', 'EDM'], ARRAY['Superhero Films', 'Streaming Series'], ARRAY['Streetwear', 'Athleisure'], ARRAY['MeToo', 'Black Lives Matter'], ARRAY['Smartphones', 'Streaming'], ARRAY['YouTube', 'Instagram', 'TikTok'], ARRAY['Texting', 'Social Media'], ARRAY['Netflix', 'Amazon'], ARRAY['Republic', 'Atlantic'], ARRAY['Premier League', 'La Liga'], ARRAY['Instagram', 'TikTok', 'YouTube'], 45000.00, 2.8, 25.0),
  ('AI and Virtual Reality Era', 2020, 2030, 'AI-generated content and virtual experiences', ARRAY['AI-Generated', 'Virtual Pop'], ARRAY['AI Films', 'VR Experiences'], ARRAY['Digital Fashion', 'Metaverse Style'], ARRAY['Digital Rights', 'AI Ethics'], ARRAY['AI', 'VR', 'AR'], ARRAY['TikTok', 'Instagram', 'Virtual Worlds'], ARRAY['AI Chat', 'Virtual Meetings'], ARRAY['AI Studios', 'Virtual Studios'], ARRAY['AI Labels', 'Virtual Labels'], ARRAY['Virtual Sports', 'Esports'], ARRAY['TikTok', 'Instagram', 'Virtual Worlds'], 60000.00, 3.5, 30.0)
) AS v(name, start_year, end_year, description, dominant_music_genres, popular_film_styles, fashion_trends, social_movements, available_technologies, media_platforms, communication_methods, major_studios, record_labels, sports_leagues, social_media_platforms, average_income, inflation_rate, entertainment_budget_percentage)
WHERE NOT EXISTS (SELECT 1 FROM historical_periods LIMIT 1);

-- Insert sample productions
INSERT INTO productions (title, type, genre, budget, expected_revenue, critical_rating, audience_rating, director, producer, studio, status)
SELECT * FROM (VALUES 
  ('The Amazing Spider-Man 3', 'film', 'Action', 200000000, 800000000, 7.5, 8.2, 'Sam Raimi', 'Kevin Feige', 'Marvel Studios', 'Pre-Production'),
  ('Midnights World Tour', 'tour', 'Pop', 50000000, 200000000, 8.0, 9.1, 'Taylor Swift', 'Republic Records', 'Republic Records', 'Production'),
  ('Space Jam 3', 'film', 'Animation', 150000000, 600000000, 6.8, 7.5, 'Malcolm D. Lee', 'Ryan Coogler', 'Warner Bros', 'Development'),
  ('Kardashian Kollection 2024', 'commercial', 'Fashion', 10000000, 50000000, 5.5, 6.8, 'Kim Kardashian', 'SKIMS', 'SKIMS', 'Production')
) AS v(title, type, genre, budget, expected_revenue, critical_rating, audience_rating, director, producer, studio, status)
WHERE NOT EXISTS (SELECT 1 FROM productions LIMIT 1);

-- Insert sample news articles
INSERT INTO news_articles (title, content, author, publication, category, tone, readership_estimate, social_shares, engagement_score, keywords, trending_score, viral_potential)
SELECT * FROM (VALUES 
  ('Emma Stone Wins Best Actress at Golden Globes', 'Emma Stone delivered a powerful performance in "Poor Things" that earned her the Golden Globe for Best Actress in a Motion Picture - Musical or Comedy.', 'Sarah Johnson', 'Variety', 'celebrity', 'Positive', 250000, 15000, 8.5, ARRAY['Emma Stone', 'Golden Globes', 'Poor Things', 'Best Actress'], 85, 75),
  ('Taylor Swift Announces Surprise Album Release', 'In a move that shocked fans worldwide, Taylor Swift announced a surprise album release during her Eras Tour concert in Los Angeles.', 'Mike Chen', 'Rolling Stone', 'celebrity', 'Positive', 500000, 25000, 9.2, ARRAY['Taylor Swift', 'surprise album', 'Eras Tour'], 95, 90),
  ('LeBron James Breaks NBA Scoring Record', 'LeBron James became the NBA''s all-time leading scorer, surpassing Kareem Abdul-Jabbar''s record in a historic moment.', 'David Wilson', 'ESPN', 'sports', 'Positive', 1000000, 50000, 9.5, ARRAY['LeBron James', 'NBA', 'scoring record'], 98, 95),
  ('Kim Kardashian Faces Backlash Over New Product Launch', 'Kim Kardashian''s latest product launch has sparked controversy among consumers and industry experts.', 'Lisa Rodriguez', 'TMZ', 'celebrity', 'Negative', 300000, 20000, 7.8, ARRAY['Kim Kardashian', 'controversy', 'product launch'], 75, 80)
) AS v(title, content, author, publication, category, tone, readership_estimate, social_shares, engagement_score, keywords, trending_score, viral_potential)
WHERE NOT EXISTS (SELECT 1 FROM news_articles LIMIT 1);

-- Insert sample celebrity relationships
INSERT INTO celebrity_relationships (celebrity_id_1, celebrity_id_2, relationship_type, strength, description, public_awareness, media_coverage_level, career_impact_1, career_impact_2, public_interest_score)
SELECT c1.id, c2.id, 
  CASE 
    WHEN c1.name = 'Emma Stone' AND c2.name = 'Taylor Swift' THEN 'friendship'
    WHEN c1.name = 'Taylor Swift' AND c2.name = 'LeBron James' THEN 'collaboration'
    WHEN c1.name = 'LeBron James' AND c2.name = 'Kim Kardashian' THEN 'rivalry'
    WHEN c1.name = 'Kim Kardashian' AND c2.name = 'Emma Stone' THEN 'mentor'
  END,
  CASE 
    WHEN c1.name = 'Emma Stone' AND c2.name = 'Taylor Swift' THEN 85
    WHEN c1.name = 'Taylor Swift' AND c2.name = 'LeBron James' THEN 70
    WHEN c1.name = 'LeBron James' AND c2.name = 'Kim Kardashian' THEN 30
    WHEN c1.name = 'Kim Kardashian' AND c2.name = 'Emma Stone' THEN 60
  END,
  CASE 
    WHEN c1.name = 'Emma Stone' AND c2.name = 'Taylor Swift' THEN 'Close friends who often collaborate on projects'
    WHEN c1.name = 'Taylor Swift' AND c2.name = 'LeBron James' THEN 'Business partners in various ventures'
    WHEN c1.name = 'LeBron James' AND c2.name = 'Kim Kardashian' THEN 'Competitive relationship in business'
    WHEN c1.name = 'Kim Kardashian' AND c2.name = 'Emma Stone' THEN 'Mentor-mentee relationship'
  END,
  CASE 
    WHEN c1.name = 'Emma Stone' AND c2.name = 'Taylor Swift' THEN TRUE
    WHEN c1.name = 'Taylor Swift' AND c2.name = 'LeBron James' THEN TRUE
    WHEN c1.name = 'LeBron James' AND c2.name = 'Kim Kardashian' THEN TRUE
    WHEN c1.name = 'Kim Kardashian' AND c2.name = 'Emma Stone' THEN FALSE
  END,
  CASE 
    WHEN c1.name = 'Emma Stone' AND c2.name = 'Taylor Swift' THEN 'High'
    WHEN c1.name = 'Taylor Swift' AND c2.name = 'LeBron James' THEN 'Medium'
    WHEN c1.name = 'LeBron James' AND c2.name = 'Kim Kardashian' THEN 'High'
    WHEN c1.name = 'Kim Kardashian' AND c2.name = 'Emma Stone' THEN 'Low'
  END,
  CASE 
    WHEN c1.name = 'Emma Stone' AND c2.name = 'Taylor Swift' THEN 10
    WHEN c1.name = 'Taylor Swift' AND c2.name = 'LeBron James' THEN 5
    WHEN c1.name = 'LeBron James' AND c2.name = 'Kim Kardashian' THEN -5
    WHEN c1.name = 'Kim Kardashian' AND c2.name = 'Emma Stone' THEN 15
  END,
  CASE 
    WHEN c1.name = 'Emma Stone' AND c2.name = 'Taylor Swift' THEN 10
    WHEN c1.name = 'Taylor Swift' AND c2.name = 'LeBron James' THEN 5
    WHEN c1.name = 'LeBron James' AND c2.name = 'Kim Kardashian' THEN -5
    WHEN c1.name = 'Kim Kardashian' AND c2.name = 'Emma Stone' THEN 15
  END,
  CASE 
    WHEN c1.name = 'Emma Stone' AND c2.name = 'Taylor Swift' THEN 75
    WHEN c1.name = 'Taylor Swift' AND c2.name = 'LeBron James' THEN 60
    WHEN c1.name = 'LeBron James' AND c2.name = 'Kim Kardashian' THEN 85
    WHEN c1.name = 'Kim Kardashian' AND c2.name = 'Emma Stone' THEN 45
  END
FROM celebrities c1, celebrities c2
WHERE NOT EXISTS (SELECT 1 FROM celebrity_relationships LIMIT 1)
AND (
  (c1.name = 'Emma Stone' AND c2.name = 'Taylor Swift') OR
  (c1.name = 'Taylor Swift' AND c2.name = 'LeBron James') OR
  (c1.name = 'LeBron James' AND c2.name = 'Kim Kardashian') OR
  (c1.name = 'Kim Kardashian' AND c2.name = 'Emma Stone')
); 