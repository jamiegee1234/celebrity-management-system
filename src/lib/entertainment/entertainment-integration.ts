// Entertainment Integration Layer
// Connects the entertainment API system with the quest engine

import { QuestNode, PlayerState } from '../quest-engine/types';
import { QuestChain } from '../quest-engine/quest-chains';

export interface EntertainmentCelebrity {
  id: string;
  name: string;
  industry: string[];
  tier: string;
  nationality: string;
  birthYear: number;
  isActive: boolean;
  isDeceased: boolean;
  biography: string;
  achievements: string[];
  relationships: EntertainmentRelationship[];
  mediaAssets: EntertainmentMediaAsset[];
  events: EntertainmentEvent[];
  productions: EntertainmentProduction[];
}

export interface EntertainmentRelationship {
  id: string;
  celebrityId: string;
  relatedCelebrityId: string;
  relationshipType: string;
  strength: number;
  startYear: number;
  endYear?: number;
  description: string;
}

export interface EntertainmentMediaAsset {
  id: string;
  celebrityId: string;
  type: string;
  url: string;
  title: string;
  description: string;
  year: number;
  metadata: Record<string, any>;
}

export interface EntertainmentEvent {
  id: string;
  title: string;
  eventType: string;
  venue: string;
  city: string;
  country: string;
  date: string;
  description: string;
  celebrities: string[];
  significance: number;
}

export interface EntertainmentProduction {
  id: string;
  title: string;
  type: string;
  genre: string[];
  studio: string;
  releaseYear: number;
  rating: number;
  boxOffice: number;
  description: string;
  celebrities: string[];
}

export interface EntertainmentHistoricalPeriod {
  id: number;
  name: string;
  startYear: number;
  endYear: number;
  description: string;
  keyEvents: string[];
  culturalSignificance: string;
  celebrities: string[];
}

export class EntertainmentQuestIntegration {
  private baseUrl: string;

  constructor(baseUrl: string = 'http://localhost:3000') {
    this.baseUrl = baseUrl;
  }

  // Fetch entertainment data for quest generation
  async getCelebritiesForQuest(era: string, industry: string[] = []): Promise<EntertainmentCelebrity[]> {
    try {
      const params = new URLSearchParams();
      if (industry.length > 0) {
        industry.forEach(ind => params.append('industry', ind));
      }
      
      const response = await fetch(`${this.baseUrl}/api/celebrities?${params.toString()}`);
      if (!response.ok) throw new Error('Failed to fetch celebrities');
      
      const celebrities = await response.json();
      
      // Filter by era (birth year range)
      const eraRanges = this.getEraYearRanges(era);
      return celebrities.filter((celebrity: EntertainmentCelebrity) => {
        return celebrity.birthYear >= eraRanges.start && celebrity.birthYear <= eraRanges.end;
      });
    } catch (error) {
      console.error('Error fetching celebrities for quest:', error);
      return [];
    }
  }

  async getEventsForQuest(era: string, eventType: string[] = []): Promise<EntertainmentEvent[]> {
    try {
      const params = new URLSearchParams();
      if (eventType.length > 0) {
        eventType.forEach(type => params.append('eventType', type));
      }
      
      const response = await fetch(`${this.baseUrl}/api/events?${params.toString()}`);
      if (!response.ok) throw new Error('Failed to fetch events');
      
      const events = await response.json();
      
      // Filter by era (date range)
      const eraRanges = this.getEraYearRanges(era);
      return events.filter((event: EntertainmentEvent) => {
        const eventYear = new Date(event.date).getFullYear();
        return eventYear >= eraRanges.start && eventYear <= eraRanges.end;
      });
    } catch (error) {
      console.error('Error fetching events for quest:', error);
      return [];
    }
  }

  async getProductionsForQuest(era: string, type: string[] = []): Promise<EntertainmentProduction[]> {
    try {
      const params = new URLSearchParams();
      if (type.length > 0) {
        type.forEach(t => params.append('type', t));
      }
      
      const response = await fetch(`${this.baseUrl}/api/productions?${params.toString()}`);
      if (!response.ok) throw new Error('Failed to fetch productions');
      
      const productions = await response.json();
      
      // Filter by era (release year range)
      const eraRanges = this.getEraYearRanges(era);
      return productions.filter((production: EntertainmentProduction) => {
        return production.releaseYear >= eraRanges.start && production.releaseYear <= eraRanges.end;
      });
    } catch (error) {
      console.error('Error fetching productions for quest:', error);
      return [];
    }
  }

  async getHistoricalPeriodForQuest(era: string): Promise<EntertainmentHistoricalPeriod | null> {
    try {
      const eraRanges = this.getEraYearRanges(era);
      const response = await fetch(`${this.baseUrl}/api/historical-periods/year/${eraRanges.start}`);
      if (!response.ok) return null;
      
      return await response.json();
    } catch (error) {
      console.error('Error fetching historical period for quest:', error);
      return null;
    }
  }

  // Generate quests using entertainment data
  async generateEntertainmentQuest(
    era: string,
    category: string,
    playerState: PlayerState,
    celebrityId?: string
  ): Promise<QuestNode> {
    const celebrities = await this.getCelebritiesForQuest(era, [category]);
    const events = await this.getEventsForQuest(era, ['concert', 'award-show', 'premiere']);
    const productions = await this.getProductionsForQuest(era, ['movie', 'album', 'show']);
    const historicalPeriod = await this.getHistoricalPeriodForQuest(era);

    // Select relevant entertainment data
    const celebrity = celebrityId 
      ? celebrities.find(c => c.id === celebrityId)
      : celebrities[Math.floor(Math.random() * celebrities.length)];
    
    const event = events[Math.floor(Math.random() * events.length)];
    const production = productions[Math.floor(Math.random() * productions.length)];

    return this.createEntertainmentQuest(celebrity, event, production, historicalPeriod, era, category, playerState);
  }

  // Create entertainment-themed quest
  private createEntertainmentQuest(
    celebrity: EntertainmentCelebrity | undefined,
    event: EntertainmentEvent | undefined,
    production: EntertainmentProduction | undefined,
    historicalPeriod: EntertainmentHistoricalPeriod | null,
    era: string,
    category: string,
    playerState: PlayerState
  ): QuestNode {
    const questId = `entertainment-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    
    let title = 'Entertainment Opportunity';
    let description = 'Navigate the entertainment industry and make your mark.';
    let choices = [];
    let outcomes = [];

    if (celebrity) {
      title = `Meeting ${celebrity.name}`;
      description = `You have the opportunity to meet ${celebrity.name}, a ${celebrity.industry.join(', ')} star. This could be your big break into the entertainment world.`;
      
      choices = [
        {
          id: 'approach',
          text: 'Approach the celebrity professionally',
          consequences: [
            {
              type: 'reputation',
              value: 10,
              description: 'Gain respect in entertainment circles'
            }
          ]
        },
        {
          id: 'observe',
          text: 'Observe from a distance and learn',
          consequences: [
            {
              type: 'skill',
              value: { entertainment: 5 },
              description: 'Learn about the entertainment industry'
            }
          ]
        },
        {
          id: 'avoid',
          text: 'Avoid the situation entirely',
          consequences: [
            {
              type: 'reputation',
              value: -5,
              description: 'Missed opportunity for networking'
            }
          ]
        }
      ];

      outcomes = [
        {
          id: 'success',
          title: 'Successful Networking',
          description: `You successfully connected with ${celebrity.name} and gained valuable insights into the entertainment industry.`,
          rewards: [
            {
              type: 'money',
              value: 5000,
              description: 'Entertainment industry payment'
            },
            {
              type: 'reputation',
              value: 15,
              description: 'Entertainment industry recognition'
            },
            {
              type: 'relationship',
              value: { [celebrity.id]: 20 },
              description: `Relationship with ${celebrity.name}`
            }
          ]
        },
        {
          id: 'learning',
          title: 'Industry Knowledge',
          description: 'You gained valuable knowledge about the entertainment industry and its inner workings.',
          rewards: [
            {
              type: 'skill',
              value: { entertainment: 10 },
              description: 'Entertainment industry skills'
            },
            {
              type: 'trait',
              value: 'observant',
              description: 'Became more observant'
            }
          ]
        },
        {
          id: 'missed',
          title: 'Missed Opportunity',
          description: 'You chose to avoid the situation and missed a potential networking opportunity.',
          rewards: [
            {
              type: 'money',
              value: 0,
              description: 'No financial gain'
            }
          ]
        }
      ];
    }

    if (event) {
      title = `Attending ${event.title}`;
      description = `You have the chance to attend ${event.title} at ${event.venue} in ${event.city}. This could be a major networking opportunity.`;
      
      // Add event-specific choices
      choices.push({
        id: 'attend',
        text: 'Attend the event and network',
        consequences: [
          {
            type: 'money',
            value: -1000,
            description: 'Event ticket and expenses'
          },
          {
            type: 'reputation',
            value: 20,
            description: 'High-profile event attendance'
          }
        ]
      });
    }

    if (production) {
      title = `Working on ${production.title}`;
      description = `You have the opportunity to work on ${production.title}, a ${production.type} by ${production.studio}. This could launch your entertainment career.`;
      
      choices.push({
        id: 'participate',
        text: 'Participate in the production',
        consequences: [
          {
            type: 'skill',
            value: { entertainment: 15 },
            description: 'Production experience'
          },
          {
            type: 'money',
            value: 10000,
            description: 'Production payment'
          }
        ]
      });
    }

    return {
      id: questId,
      title,
      description,
      era,
      category: 'entertainment',
      requirements: {
        player_level: playerState.level,
        reputation: playerState.reputation,
        money: 0,
        skills: {},
        items: [],
        completed_quests: [],
        relationships: {}
      },
      choices,
      outcomes,
      metadata: {
        difficulty: 'medium',
        estimated_duration: 5,
        tags: ['entertainment', 'networking', 'career'],
        historical_accuracy: 90,
        branching_complexity: 2,
        replayability: 7,
        entertainment_data: {
          celebrity: celebrity?.id,
          event: event?.id,
          production: production?.id,
          historical_period: historicalPeriod?.id
        }
      },
      version: 1,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };
  }

  // Generate entertainment quest chains
  async generateEntertainmentQuestChain(
    era: string,
    playerState: PlayerState,
    chainLength: number = 3
  ): Promise<QuestChain> {
    const celebrities = await this.getCelebritiesForQuest(era, ['music', 'acting', 'sports']);
    const events = await this.getEventsForQuest(era, ['concert', 'award-show', 'premiere']);
    const productions = await this.getProductionsForQuest(era, ['movie', 'album', 'show']);

    const quests: QuestNode[] = [];
    
    for (let i = 0; i < chainLength; i++) {
      const celebrity = celebrities[Math.floor(Math.random() * celebrities.length)];
      const event = events[Math.floor(Math.random() * events.length)];
      const production = productions[Math.floor(Math.random() * productions.length)];
      
      const quest = this.createEntertainmentQuest(
        celebrity,
        event,
        production,
        null,
        era,
        'entertainment',
        playerState
      );
      
      quests.push(quest);
    }

    return {
      id: `entertainment-chain-${Date.now()}`,
      title: 'Entertainment Career Path',
      description: 'Navigate the entertainment industry and build your career through networking, events, and productions.',
      era,
      category: 'entertainment',
      difficulty: 'medium',
      total_quests: quests.length,
      completed_quests: 0,
      current_quest_index: 0,
      quests,
      branching_points: [],
      storylines: [
        {
          id: 'entertainment-storyline',
          title: 'Rise to Fame',
          description: 'Follow the journey of an aspiring entertainer navigating the industry.',
          quests: quests.map(q => q.id),
          branching_points: [],
          narrative_arc: {
            act_1: ['Industry Introduction', 'First Networking'],
            act_2: ['Building Connections', 'Event Attendance'],
            act_3: ['Production Work', 'Career Breakthrough'],
            climax: 'Entertainment Success',
            resolution: 'Established Career'
          },
          characters: celebrities.slice(0, 3).map(c => ({
            id: c.id,
            name: c.name,
            role: 'mentor' as const,
            description: `${c.industry.join(', ')} professional`,
            relationships: {},
            quest_appearances: [quests[0].id]
          })),
          locations: events.slice(0, 2).map(e => ({
            id: e.id,
            name: e.venue,
            description: e.description,
            era,
            quest_appearances: [quests[1].id],
            significance: e.significance
          })),
          timeline: quests.map((q, i) => ({
            event_id: `event-${i}`,
            quest_id: q.id,
            description: `Entertainment career step ${i + 1}`,
            timestamp: new Date().toISOString(),
            significance: 5 + i * 2
          }))
        }
      ],
      rewards: [
        {
          type: 'money',
          value: 50000,
          description: 'Entertainment career earnings'
        },
        {
          type: 'reputation',
          value: 100,
          description: 'Entertainment industry recognition'
        },
        {
          type: 'skill',
          value: { entertainment: 50 },
          description: 'Entertainment industry expertise'
        }
      ],
      requirements: {
        player_level: 3,
        reputation: 10,
        money: 1000,
        skills: {},
        items: [],
        completed_quests: [],
        relationships: {}
      },
      status: 'available',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };
  }

  // Helper methods
  private getEraYearRanges(era: string): { start: number; end: number } {
    const ranges: Record<string, { start: number; end: number }> = {
      '1920s': { start: 1920, end: 1929 },
      '1930s': { start: 1930, end: 1939 },
      '1940s': { start: 1940, end: 1949 },
      '1950s': { start: 1950, end: 1959 },
      '1960s': { start: 1960, end: 1969 },
      '1970s': { start: 1970, end: 1979 },
      '1980s': { start: 1980, end: 1989 },
      '1990s': { start: 1990, end: 1999 },
      '2000s': { start: 2000, end: 2009 },
      '2010s': { start: 2010, end: 2019 },
      '2020s': { start: 2020, end: 2029 }
    };
    
    return ranges[era] || ranges['1970s'];
  }

  // Get entertainment analytics for quest generation
  async getEntertainmentAnalytics(): Promise<any> {
    try {
      const response = await fetch(`${this.baseUrl}/api/dashboard/entertainment-stats`);
      if (!response.ok) throw new Error('Failed to fetch entertainment analytics');
      
      return await response.json();
    } catch (error) {
      console.error('Error fetching entertainment analytics:', error);
      return null;
    }
  }

  // Get celebrity network data for complex quests
  async getCelebrityNetwork(celebrityId: string, depth: number = 2): Promise<any> {
    try {
      const response = await fetch(`${this.baseUrl}/api/network/${celebrityId}?depth=${depth}`);
      if (!response.ok) throw new Error('Failed to fetch celebrity network');
      
      return await response.json();
    } catch (error) {
      console.error('Error fetching celebrity network:', error);
      return null;
    }
  }
}

// Factory function for creating entertainment integration
export function createEntertainmentQuestIntegration(baseUrl?: string): EntertainmentQuestIntegration {
  return new EntertainmentQuestIntegration(baseUrl);
} 