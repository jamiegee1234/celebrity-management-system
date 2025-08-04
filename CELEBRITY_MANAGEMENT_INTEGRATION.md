# Celebrity Management System Integration

This document outlines the integration of a comprehensive celebrity management system into the Glory Boxing project using Drizzle ORM and Supabase.

## Overview

The celebrity management system provides a Football Manager-style approach to managing celebrities across multiple industries (acting, music, sports, social media, business). It includes detailed attribute tracking, project management, crisis handling, and AI personality integration.

## Architecture

### Database Schema

The system uses Drizzle ORM with PostgreSQL (Supabase) and includes the following core tables:

#### Core Tables
- **celebrities** - Main celebrity profiles with detailed attributes
- **projects** - Movies, albums, tours, endorsements
- **celebrity_projects** - Many-to-many relationships between celebrities and projects
- **crises** - Reputation and crisis management
- **news** - Industry news and events
- **financial_transactions** - Revenue and expense tracking
- **deadlines** - Important dates and contract decisions

#### Advanced Features
- **ai_personalities** - Inworld AI integration for personality simulation
- **career_milestones** - Achievement tracking and progression
- **business_ventures** - Investment and business management
- **awards** - Professional recognition and awards
- **celebrity_profiles** - Enhanced profile data (Football Manager style)

### Key Features

#### 1. Detailed Attribute System
Each celebrity has 10 core attributes (0-100 scale):
- Acting, Charisma, Social Media Savvy, Professionalism
- Controversy Resistance, Musicality, Athleticism
- Business Acumen, Creativity, Marketability

#### 2. Reputation Management
- Public Reputation, Industry Reputation, Media Relations
- Crisis tracking and response strategies
- Real-time reputation impact calculations

#### 3. Financial Tracking
- Monthly earnings and total net worth
- Project-based revenue tracking
- Investment and business venture management

#### 4. Project Management
- Multi-industry project support (movies, albums, tours, endorsements)
- Timeline tracking and status management
- Revenue forecasting and actual performance

#### 5. AI Integration
- Personality data storage for AI interactions
- Memory system for context retention
- Voice settings for audio generation
- Conversation history tracking

## Installation & Setup

### 1. Install Dependencies

```bash
npm install drizzle-orm drizzle-zod postgres
```

### 2. Database Migration

Run the migration to create all celebrity management tables:

```bash
supabase db push
```

The migration file `supabase/migrations/007_celebrity_management_system.sql` contains:
- All table definitions with proper relationships
- Indexes for performance optimization
- Row Level Security (RLS) policies
- Sample data for testing

### 3. Environment Configuration

Ensure your environment variables are set:

```env
DATABASE_URL=your_supabase_connection_string
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

## Usage

### Database Operations

The system provides a comprehensive storage interface through `CelebrityDatabaseStorage`:

```typescript
import { celebrityStorage } from '@/lib/celebrity-storage';

// Get all celebrities
const celebrities = await celebrityStorage.getCelebrities();

// Create a new celebrity
const newCelebrity = await celebrityStorage.createCelebrity({
  name: 'Emma Stone',
  industry: 'acting',
  tier: 'A-List',
  // ... other attributes
});

// Get celebrity with full details
const celebrityWithDetails = await celebrityStorage.getCelebrityWithDetails(id);
```

### API Endpoints

#### GET /api/celebrities
- Fetch celebrities with pagination
- Query parameters: `limit`, `offset`

#### POST /api/celebrities
- Create a new celebrity
- Requires celebrity data in request body

#### GET /api/celebrities/stats
- Get dashboard statistics
- Returns revenue, counts, and performance metrics

### React Components

#### CelebrityDashboard
A comprehensive dashboard component that displays:
- Key performance metrics
- Celebrity cards with attributes
- Status indicators and badges
- Progress bars for key attributes

```typescript
import CelebrityDashboard from '@/components/CelebrityManagement/CelebrityDashboard';

// Use in your page
<CelebrityDashboard />
```

## Data Structure

### Celebrity Object
```typescript
interface Celebrity {
  id: string;
  name: string;
  industry: 'acting' | 'music' | 'sports' | 'social_media' | 'business';
  tier: 'A-List' | 'B-List' | 'C-List' | 'D-List';
  
  // Core Attributes (0-100)
  acting: number;
  charisma: number;
  socialMediaSavvy: number;
  professionalism: number;
  controversyResistance: number;
  musicality: number;
  athleticism: number;
  businessAcumen: number;
  creativity: number;
  marketability: number;
  
  // Reputation
  publicReputation: number;
  industryReputation: number;
  mediaRelations: number;
  
  // Financial
  monthlyEarnings: string;
  totalNetWorth: string;
  
  // Status
  currentStatus: 'Available' | 'Busy' | 'Crisis' | 'Negotiating';
  isActive: boolean;
}
```

### Enhanced Celebrity with Details
```typescript
interface EnhancedCelebrityWithDetails extends Celebrity {
  profile?: CelebrityProfile;
  awards: Award[];
  milestones: CareerMilestone[];
  businessVentures: BusinessVenture[];
  aiPersonality?: AiPersonality;
  currentProject?: Project;
  activeCrises: Crisis[];
  upcomingDeadlines: Deadline[];
  recentTransactions: FinancialTransaction[];
}
```

## Advanced Features

### 1. AI Personality Integration
The system supports Inworld AI integration for realistic celebrity interactions:

```typescript
// Create AI personality
const personality = await celebrityStorage.createAiPersonality({
  celebrityId: 'celebrity-id',
  personalityData: {
    traits: ['confident', 'charismatic', 'professional'],
    speechPatterns: ['formal', 'engaging'],
    interests: ['acting', 'philanthropy']
  },
  voiceSettings: {
    voiceId: 'voice-123',
    speed: 1.0,
    pitch: 0.5
  }
});
```

### 2. Crisis Management
Track and manage reputation crises:

```typescript
// Create crisis
const crisis = await celebrityStorage.createCrisis({
  celebrityId: 'celebrity-id',
  title: 'Social Media Controversy',
  description: 'Inappropriate tweet causes backlash',
  severity: 'Medium',
  type: 'scandal',
  reputationImpact: -15,
  mediaAttention: 75
});
```

### 3. Project Management
Manage complex projects with multiple celebrities:

```typescript
// Create project
const project = await celebrityStorage.createProject({
  title: 'The Amazing Spider-Man 3',
  type: 'movie',
  status: 'Planning',
  budget: '200000000',
  expectedRevenue: '800000000',
  genre: 'Action',
  targetAudience: 'General Audience'
});

// Assign celebrity to project
await celebrityStorage.createCelebrityProject({
  celebrityId: 'celebrity-id',
  projectId: 'project-id',
  role: 'Lead Actress',
  compensation: '15000000',
  equityPercentage: '5.0'
});
```

## Performance Considerations

### Indexes
The migration includes comprehensive indexing:
- Industry and tier-based queries
- Status-based filtering
- Date-based sorting
- Foreign key relationships

### RLS Policies
Row Level Security is enabled for all tables with:
- Public read access
- Authenticated write access
- Proper cascade deletion

### Query Optimization
The storage layer includes:
- Efficient pagination
- Selective field loading
- Relationship preloading
- Aggregation queries for stats

## Future Enhancements

### 1. Real-time Updates
- Supabase Realtime subscriptions for live data
- WebSocket connections for instant updates

### 2. Advanced Analytics
- Machine learning for trend prediction
- Performance forecasting
- Market analysis integration

### 3. AI Enhancement
- GPT integration for content generation
- Voice synthesis for interviews
- Automated crisis response suggestions

### 4. Multiplayer Features
- Agency competition
- Celebrity trading
- Collaborative projects

## Testing

### Unit Tests
```bash
npm test
```

### API Testing
```bash
# Test celebrity endpoints
curl http://localhost:3000/api/celebrities
curl http://localhost:3000/api/celebrities/stats
```

### Database Testing
```bash
# Reset database
npm run db:reset

# Generate types
npm run db:generate
```

## Troubleshooting

### Common Issues

1. **Database Connection Errors**
   - Verify DATABASE_URL is correct
   - Check Supabase project status
   - Ensure RLS policies are properly configured

2. **Migration Failures**
   - Check for existing table conflicts
   - Verify PostgreSQL extensions are enabled
   - Review error logs for specific issues

3. **Type Errors**
   - Regenerate database types: `npm run db:generate`
   - Check for schema mismatches
   - Verify Drizzle configuration

### Debug Mode
Enable detailed logging:

```typescript
// In db.ts
const client = postgres(connectionString, {
  max: 1,
  ssl: process.env.NODE_ENV === 'production',
  debug: process.env.NODE_ENV === 'development'
});
```

## Contributing

When adding new features to the celebrity management system:

1. Update the schema in `src/lib/schema.ts`
2. Add corresponding migration
3. Update the storage interface
4. Add API endpoints
5. Create React components
6. Write tests
7. Update documentation

## License

This celebrity management system is part of the Glory Boxing project and follows the same MIT license. 