-- Glory Boxing Manager - Task Management Database
-- SQL schema for tracking all development tasks and their status

-- Create the database
CREATE DATABASE IF NOT EXISTS glory_boxing_tasks;
USE glory_boxing_tasks;

-- Task Categories
CREATE TABLE task_categories (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    description TEXT,
    priority_level ENUM('CRITICAL', 'HIGH', 'MEDIUM', 'LOW') DEFAULT 'MEDIUM',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Task Status
CREATE TABLE task_status (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(50) NOT NULL,
    color VARCHAR(7) DEFAULT '#000000',
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Main Tasks Table
CREATE TABLE tasks (
    id INT PRIMARY KEY AUTO_INCREMENT,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    category_id INT,
    status_id INT,
    priority ENUM('CRITICAL', 'HIGH', 'MEDIUM', 'LOW') DEFAULT 'MEDIUM',
    estimated_hours DECIMAL(5,2) DEFAULT 0,
    actual_hours DECIMAL(5,2) DEFAULT 0,
    assigned_to VARCHAR(100),
    due_date DATE,
    completed_date DATE,
    files_to_update TEXT,
    dependencies TEXT,
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (category_id) REFERENCES task_categories(id),
    FOREIGN KEY (status_id) REFERENCES task_status(id)
);

-- Task Dependencies
CREATE TABLE task_dependencies (
    id INT PRIMARY KEY AUTO_INCREMENT,
    task_id INT,
    depends_on_task_id INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (task_id) REFERENCES tasks(id),
    FOREIGN KEY (depends_on_task_id) REFERENCES tasks(id)
);

-- Task Progress Tracking
CREATE TABLE task_progress (
    id INT PRIMARY KEY AUTO_INCREMENT,
    task_id INT,
    progress_percentage DECIMAL(5,2) DEFAULT 0,
    notes TEXT,
    updated_by VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (task_id) REFERENCES tasks(id)
);

-- Insert default statuses
INSERT INTO task_status (name, color, description) VALUES
('NOT_STARTED', '#FF0000', 'Task has not been started'),
('IN_PROGRESS', '#FFA500', 'Task is currently being worked on'),
('REVIEW', '#FFFF00', 'Task is completed and needs review'),
('COMPLETED', '#00FF00', 'Task is fully completed'),
('BLOCKED', '#800080', 'Task is blocked by dependencies'),
('CANCELLED', '#808080', 'Task has been cancelled');

-- Insert task categories
INSERT INTO task_categories (name, description, priority_level) VALUES
('CRITICAL_FIXES', 'Critical bugs and issues that must be fixed immediately', 'CRITICAL'),
('CORE_GAME_INTEGRATION', 'Core game loop and main gameplay systems', 'CRITICAL'),
('FIGHTER_MANAGEMENT', 'Fighter creation, management, and development systems', 'HIGH'),
('MATCH_EVENT_SYSTEM', 'Match scheduling, fight cards, and event management', 'HIGH'),
('RANKINGS_TITLES', 'Rankings system, titles, and championship management', 'HIGH'),
('PRESS_MEDIA', 'Press conferences, media relations, and news systems', 'MEDIUM'),
('AI_SYSTEMS', 'AI content generation, opponent generation, and game master', 'MEDIUM'),
('GAMEPLAY_SYSTEMS', 'Career mode, tournaments, training, and development', 'MEDIUM'),
('ANALYTICS_REPORTING', 'Financial reporting, analytics, and performance tracking', 'MEDIUM'),
('UI_UX_POLISH', 'User interface improvements and user experience enhancements', 'LOW'),
('TESTING_DEPLOYMENT', 'Testing, bug fixes, and production deployment', 'HIGH');

-- Insert all tasks from the roadmap analysis
INSERT INTO tasks (title, description, category_id, status_id, priority, estimated_hours, files_to_update, dependencies, notes) VALUES

-- CRITICAL FIXES
('Fix Currency Display Bug', 'Replace all $ with £ throughout the application', 1, 1, 'CRITICAL', 4.0, 
'src/app/page.tsx, src/components/Analytics/AnalyticsDashboard.tsx, src/components/AdvancedAnalyticsDashboard.tsx, glory-ui/src/components/AdvancedAnalyticsDashboard.tsx', 
NULL, 'High impact - affects all financial displays'),

('Complete Fighter Creation System', 'Integrate fighter creation with database and add management interface', 1, 1, 'CRITICAL', 16.0,
'src/components/FighterManagement/FighterCreationSystem.tsx, src/lib/supabase.ts', 
NULL, 'Fighter creation exists but lacks proper database integration'),

('Connect Combat Engine to Main Game', 'Integrate combat engine with main game flow and add match scheduling', 1, 1, 'CRITICAL', 20.0,
'src/lib/combat-engine.ts, src/components/EnhancedFightSimulator.tsx, src/app/page.tsx', 
NULL, 'Combat engine exists but not connected to main game flow'),

-- CORE GAME INTEGRATION
('Complete Fighter Creation Workflow', 'Full fighter creation and management workflow with database integration', 2, 1, 'CRITICAL', 24.0,
'src/components/GameCore/GameProgressionManager.tsx, src/lib/game-core/game-progression.ts', 
'Complete Fighter Creation System', 'Needs complete fighter creation and management workflow'),

('Match Scheduling System', 'Create match scheduling and fight card creation system', 2, 1, 'CRITICAL', 20.0,
'src/components/GameCore/MatchScheduler.tsx, src/lib/game-core/match-scheduler.ts', 
'Connect Combat Engine to Main Game', 'Needs match scheduling and fight card creation'),

('Result Processing System', 'Implement result processing and fighter record updates', 2, 1, 'CRITICAL', 16.0,
'src/components/GameCore/ResultProcessor.tsx, src/lib/game-core/fighter-records.ts', 
'Match Scheduling System', 'Needs result processing and fighter record updates'),

('Game Progression System', 'Weekly advancement system with revenue generation', 2, 1, 'CRITICAL', 24.0,
'src/components/GameCore/GameProgressionManager.tsx, src/lib/game-core/revenue-system.ts', 
'Result Processing System', 'Needs weekly advancement and revenue generation'),

-- FIGHTER MANAGEMENT
('Fighter Roster Management', 'Complete fighter roster display and management interface', 3, 1, 'HIGH', 16.0,
'src/components/FighterManagement/FighterRoster.tsx, src/components/FighterManagement/FighterProfile.tsx', 
'Complete Fighter Creation Workflow', 'Needs complete fighter roster management'),

('Individual Fighter Profiles', 'Detailed fighter profiles with stats and history', 3, 1, 'HIGH', 20.0,
'src/components/FighterManagement/FighterProfile.tsx', 
'Fighter Roster Management', 'Needs individual fighter profiles and stats'),

('Training and Development System', 'Complete training system with skill development', 3, 1, 'HIGH', 24.0,
'src/components/FighterManagement/TrainingSystem.tsx', 
'Individual Fighter Profiles', 'Needs training and development system'),

('Injury Management System', 'Injury tracking and recovery management', 3, 1, 'HIGH', 16.0,
'src/components/FighterManagement/InjuryManager.tsx', 
'Individual Fighter Profiles', 'Needs injury management and recovery'),

('Contract Negotiation System', 'Contract negotiations and management interface', 3, 1, 'HIGH', 20.0,
'src/components/FighterManagement/ContractNegotiation.tsx', 
'Individual Fighter Profiles', 'Needs contract negotiations and management'),

-- MATCH & EVENT SYSTEM
('Match Creation Interface', 'Match creation and scheduling interface', 4, 1, 'HIGH', 16.0,
'src/components/Events/MatchCreator.tsx', 
'Match Scheduling System', 'Needs match creation and scheduling interface'),

('Fight Card Management', 'Fight card creation and management system', 4, 1, 'HIGH', 20.0,
'src/components/Events/FightCardManager.tsx', 
'Match Creation Interface', 'Needs fight card management'),

('Event Promotion System', 'Event promotion and ticket sales management', 4, 1, 'HIGH', 16.0,
'src/components/Events/EventPromotion.tsx', 
'Fight Card Management', 'Needs event promotion and ticket sales'),

('Venue Management System', 'Venue selection and management interface', 4, 1, 'HIGH', 12.0,
'src/components/Events/VenueManager.tsx', 
'Event Promotion System', 'Needs venue selection and management'),

('Broadcasting Management', 'Broadcasting and media rights management', 4, 1, 'HIGH', 16.0,
'src/components/Events/BroadcastingManager.tsx', 
'Event Promotion System', 'Needs broadcasting and media rights'),

-- RANKINGS & TITLES
('Complete Rankings System', 'Full rankings system with calculations and updates', 5, 1, 'HIGH', 20.0,
'src/components/Rankings/RankingsSystem.tsx', 
'Result Processing System', 'Needs complete rankings system'),

('Title Fight Scheduling', 'Title fight scheduling and championship management', 5, 1, 'HIGH', 16.0,
'src/components/Rankings/TitleManager.tsx', 
'Complete Rankings System', 'Needs title fight scheduling'),

('Championship Belt Management', 'Championship belt tracking and management', 5, 1, 'HIGH', 12.0,
'src/components/Rankings/ChampionshipBelts.tsx', 
'Title Fight Scheduling', 'Needs championship belt management'),

('International Rankings Integration', 'Integration with international rankings systems', 5, 1, 'HIGH', 16.0,
'src/components/Rankings/InternationalRankings.tsx', 
'Complete Rankings System', 'Needs international rankings integration'),

-- PRESS & MEDIA
('Press Conference Management', 'Press conference scheduling and management', 6, 1, 'MEDIUM', 16.0,
'src/components/Media/PressConferenceManager.tsx', 
'Event Promotion System', 'Needs press conference management'),

('Media Relations System', 'Media relationship and public relations management', 6, 1, 'MEDIUM', 20.0,
'src/components/Media/MediaRelations.tsx', 
'Press Conference Management', 'Needs media relations system'),

('Public Relations Management', 'Public relations and reputation management', 6, 1, 'MEDIUM', 16.0,
'src/components/Media/PublicRelations.tsx', 
'Media Relations System', 'Needs public relations management'),

('News Article Generation', 'AI-powered news article generation system', 6, 1, 'MEDIUM', 20.0,
'src/components/Media/NewsGenerator.tsx', 
'Media Relations System', 'Needs news article generation'),

-- AI SYSTEMS
('Enhanced AI Content Generation', 'Enhanced fighter portrait and voice generation', 7, 1, 'MEDIUM', 24.0,
'src/lib/ai/portrait-generator.ts, src/lib/ai/voice-generator.ts', 
NULL, 'Needs enhanced AI content generation'),

('AI Opponent Generation', 'AI-generated opponents with realistic stats and personalities', 7, 1, 'MEDIUM', 32.0,
'src/lib/ai/opponent-generator.ts', 
'Enhanced AI Content Generation', 'Needs AI opponent generation'),

('Dynamic Commentary Generation', 'Real-time commentary generation for fights', 7, 1, 'MEDIUM', 20.0,
'src/lib/ai/commentary-generator.ts', 
'Enhanced AI Content Generation', 'Needs dynamic commentary generation'),

('AI Game Master', 'Dynamic event generation and storyline management', 7, 1, 'MEDIUM', 40.0,
'src/lib/ai/game-master.ts', 
'AI Opponent Generation', 'Needs AI game master system'),

-- GAMEPLAY SYSTEMS
('Career Mode System', 'Complete career progression system with multiple paths', 8, 1, 'MEDIUM', 48.0,
'src/components/Career/CareerMode.tsx, src/lib/career/career-progression.ts', 
'Game Progression System', 'Needs complete career mode system'),

('Single-Player Tournament System', 'Tournament brackets and scheduling for single-player', 8, 1, 'MEDIUM', 24.0,
'src/components/Tournament/SinglePlayerTournament.tsx', 
'Fight Card Management', 'Needs single-player tournament system'),

('Complete Training System', 'Full training system with skill development', 8, 1, 'MEDIUM', 32.0,
'src/components/Training/TrainingSystem.tsx', 
'Training and Development System', 'Needs complete training system'),

('Coach Management System', 'Coach hiring and management interface', 8, 1, 'MEDIUM', 20.0,
'src/components/Training/CoachManager.tsx', 
'Complete Training System', 'Needs coach management system'),

-- ANALYTICS & REPORTING
('Complete Financial Dashboard', 'Full financial reporting and analysis system', 9, 1, 'MEDIUM', 24.0,
'src/components/Analytics/FinancialDashboard.tsx', 
'Game Progression System', 'Needs complete financial dashboard'),

('Fighter Performance Analytics', 'Fighter performance analytics and statistics', 9, 1, 'MEDIUM', 20.0,
'src/components/Analytics/FighterAnalytics.tsx', 
'Individual Fighter Profiles', 'Needs fighter performance analytics'),

('Match Statistics Analysis', 'Detailed match statistics and analysis system', 9, 1, 'MEDIUM', 16.0,
'src/components/Analytics/MatchAnalytics.tsx', 
'Result Processing System', 'Needs match statistics analysis'),

-- TESTING & DEPLOYMENT
('Comprehensive Testing', 'Full testing of all systems and features', 11, 1, 'HIGH', 40.0,
'tests/, src/__tests__/', 
'All other tasks', 'Needs comprehensive testing of all systems'),

('Performance Optimization', 'Performance optimization and bug fixes', 11, 1, 'HIGH', 24.0,
'src/, glory-ui/src/', 
'Comprehensive Testing', 'Needs performance optimization'),

('Production Deployment', 'Final deployment and production setup', 11, 1, 'HIGH', 16.0,
'deployment/, production/', 
'Performance Optimization', 'Needs production deployment');

-- Create views for easier querying
CREATE VIEW critical_tasks AS
SELECT t.*, c.name as category_name, s.name as status_name, s.color as status_color
FROM tasks t
JOIN task_categories c ON t.category_id = c.id
JOIN task_status s ON t.status_id = s.id
WHERE t.priority = 'CRITICAL'
ORDER BY t.created_at;

CREATE VIEW high_priority_tasks AS
SELECT t.*, c.name as category_name, s.name as status_name, s.color as status_color
FROM tasks t
JOIN task_categories c ON t.category_id = c.id
JOIN task_status s ON t.status_id = s.id
WHERE t.priority IN ('CRITICAL', 'HIGH')
ORDER BY t.priority DESC, t.created_at;

CREATE VIEW task_progress_summary AS
SELECT 
    c.name as category_name,
    COUNT(t.id) as total_tasks,
    SUM(CASE WHEN s.name = 'COMPLETED' THEN 1 ELSE 0 END) as completed_tasks,
    SUM(CASE WHEN s.name = 'IN_PROGRESS' THEN 1 ELSE 0 END) as in_progress_tasks,
    SUM(CASE WHEN s.name = 'NOT_STARTED' THEN 1 ELSE 0 END) as not_started_tasks,
    ROUND((SUM(CASE WHEN s.name = 'COMPLETED' THEN 1 ELSE 0 END) / COUNT(t.id)) * 100, 2) as completion_percentage
FROM tasks t
JOIN task_categories c ON t.category_id = c.id
JOIN task_status s ON t.status_id = s.id
GROUP BY c.id, c.name
ORDER BY completion_percentage DESC;

-- Insert sample progress data
INSERT INTO task_progress (task_id, progress_percentage, notes, updated_by) VALUES
(1, 0, 'Currency display bug identified - needs immediate fix', 'Developer'),
(2, 25, 'Fighter creation system partially implemented - needs database integration', 'Developer'),
(3, 0, 'Combat engine exists but not connected to main game', 'Developer');

-- Create indexes for better performance
CREATE INDEX idx_tasks_priority ON tasks(priority);
CREATE INDEX idx_tasks_status ON tasks(status_id);
CREATE INDEX idx_tasks_category ON tasks(category_id);
CREATE INDEX idx_tasks_due_date ON tasks(due_date); 