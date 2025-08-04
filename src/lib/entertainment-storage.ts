import { createClient } from '@supabase/supabase-js';
import type {
  Celebrity,
  MediaAsset,
  EntertainmentEvent,
  Production,
  CelebrityRelationship,
  NewsArticle,
  HistoricalPeriod,
  CelebritySearchFilters,
  EventSearchFilters,
  ProductionSearchFilters
} from './entertainment-schema';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

export class EntertainmentStorage {
  
  // ===== CELEBRITY OPERATIONS =====
  
  async getCelebrities(filters: CelebritySearchFilters = {}, limit = 50, offset = 0): Promise<Celebrity[]> {
    try {
      let query = supabase.from('celebrities').select('*');
      
      if (filters.name) {
        query = query.ilike('name', `%${filters.name}%`);
      }
      
      if (filters.industry && filters.industry.length > 0) {
        query = query.in('industry', filters.industry);
      }
      
      if (filters.tier && filters.tier.length > 0) {
        query = query.in('tier', filters.tier);
      }
      
      if (filters.isActive !== undefined) {
        query = query.eq('is_active', filters.isActive);
      }
      
      const { data, error } = await query
        .order('name', { ascending: true })
        .range(offset, offset + limit - 1);
      
      if (error) throw error;
      return data || [];
    } catch (error) {
      console.error('Error fetching celebrities:', error);
      throw error;
    }
  }
  
  async getCelebrity(id: string): Promise<Celebrity | null> {
    try {
      const { data, error } = await supabase
        .from('celebrities')
        .select('*')
        .eq('id', id)
        .single();
      
      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Error fetching celebrity:', error);
      throw error;
    }
  }
  
  async createCelebrity(celebrityData: Omit<Celebrity, 'id' | 'created_at' | 'updated_at'>): Promise<Celebrity> {
    try {
      const { data, error } = await supabase
        .from('celebrities')
        .insert(celebrityData)
        .select()
        .single();
      
      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Error creating celebrity:', error);
      throw error;
    }
  }
  
  async updateCelebrity(id: string, celebrityData: Partial<Celebrity>): Promise<Celebrity> {
    try {
      const { data, error } = await supabase
        .from('celebrities')
        .update(celebrityData)
        .eq('id', id)
        .select()
        .single();
      
      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Error updating celebrity:', error);
      throw error;
    }
  }
  
  async searchCelebrities(query: string, limit = 20): Promise<Celebrity[]> {
    try {
      const { data, error } = await supabase
        .from('celebrities')
        .select('*')
        .or(`name.ilike.%${query}%,industry.ilike.%${query}%`)
        .limit(limit);
      
      if (error) throw error;
      return data || [];
    } catch (error) {
      console.error('Error searching celebrities:', error);
      throw error;
    }
  }
  
  async getCelebritiesByDecade(startYear: number, endYear: number): Promise<Celebrity[]> {
    try {
      const { data, error } = await supabase
        .from('celebrities')
        .select('*, celebrity_profiles(birth_date)')
        .gte('celebrity_profiles.birth_date', `${startYear}-01-01`)
        .lte('celebrity_profiles.birth_date', `${endYear}-12-31`);
      
      if (error) throw error;
      return data || [];
    } catch (error) {
      console.error('Error fetching celebrities by decade:', error);
      throw error;
    }
  }
  
  async getCelebritiesByIndustry(industry: string): Promise<Celebrity[]> {
    try {
      const { data, error } = await supabase
        .from('celebrities')
        .select('*')
        .eq('industry', industry);
      
      if (error) throw error;
      return data || [];
    } catch (error) {
      console.error('Error fetching celebrities by industry:', error);
      throw error;
    }
  }
  
  // ===== MEDIA ASSET OPERATIONS =====
  
  async getMediaAssetsByCelebrity(celebrityId: string): Promise<MediaAsset[]> {
    try {
      const { data, error } = await supabase
        .from('media_assets')
        .select('*')
        .eq('celebrity_id', celebrityId)
        .order('created_at', { ascending: false });
      
      if (error) throw error;
      return data || [];
    } catch (error) {
      console.error('Error fetching media assets by celebrity:', error);
      throw error;
    }
  }
  
  async getMediaAssetsByType(mediaType: string): Promise<MediaAsset[]> {
    try {
      const { data, error } = await supabase
        .from('media_assets')
        .select('*')
        .eq('asset_type', mediaType);
      
      if (error) throw error;
      return data || [];
    } catch (error) {
      console.error('Error fetching media assets by type:', error);
      throw error;
    }
  }
  
  async getMediaAsset(id: string): Promise<MediaAsset | null> {
    try {
      const { data, error } = await supabase
        .from('media_assets')
        .select('*')
        .eq('id', id)
        .single();
      
      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Error fetching media asset:', error);
      throw error;
    }
  }
  
  async createMediaAsset(assetData: Omit<MediaAsset, 'id' | 'created_at' | 'updated_at'>): Promise<MediaAsset> {
    try {
      const { data, error } = await supabase
        .from('media_assets')
        .insert(assetData)
        .select()
        .single();
      
      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Error creating media asset:', error);
      throw error;
    }
  }
  
  // ===== ENTERTAINMENT EVENT OPERATIONS =====
  
  async getEntertainmentEvents(filters: EventSearchFilters = {}, limit = 50, offset = 0): Promise<EntertainmentEvent[]> {
    try {
      let query = supabase.from('entertainment_events').select('*');
      
      if (filters.title) {
        query = query.ilike('title', `%${filters.title}%`);
      }
      
      if (filters.eventType && filters.eventType.length > 0) {
        query = query.in('type', filters.eventType);
      }
      
      if (filters.venue) {
        query = query.ilike('venue', `%${filters.venue}%`);
      }
      
      if (filters.city) {
        query = query.ilike('city', `%${filters.city}%`);
      }
      
      if (filters.country) {
        query = query.ilike('country', `%${filters.country}%`);
      }
      
      if (filters.dateRange) {
        if (filters.dateRange.start) {
          query = query.gte('event_date', filters.dateRange.start);
        }
        if (filters.dateRange.end) {
          query = query.lte('event_date', filters.dateRange.end);
        }
      }
      
      const { data, error } = await query
        .order('event_date', { ascending: true })
        .range(offset, offset + limit - 1);
      
      if (error) throw error;
      return data || [];
    } catch (error) {
      console.error('Error fetching entertainment events:', error);
      throw error;
    }
  }
  
  async getEntertainmentEvent(id: string): Promise<EntertainmentEvent | null> {
    try {
      const { data, error } = await supabase
        .from('entertainment_events')
        .select('*')
        .eq('id', id)
        .single();
      
      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Error fetching entertainment event:', error);
      throw error;
    }
  }
  
  async createEntertainmentEvent(eventData: Omit<EntertainmentEvent, 'id' | 'created_at' | 'updated_at'>): Promise<EntertainmentEvent> {
    try {
      const { data, error } = await supabase
        .from('entertainment_events')
        .insert(eventData)
        .select()
        .single();
      
      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Error creating entertainment event:', error);
      throw error;
    }
  }
  
  async getUpcomingEvents(limit = 10): Promise<EntertainmentEvent[]> {
    try {
      const { data, error } = await supabase
        .from('entertainment_events')
        .select('*')
        .gte('event_date', new Date().toISOString())
        .order('event_date', { ascending: true })
        .limit(limit);
      
      if (error) throw error;
      return data || [];
    } catch (error) {
      console.error('Error fetching upcoming events:', error);
      throw error;
    }
  }
  
  async getEventsByType(eventType: string): Promise<EntertainmentEvent[]> {
    try {
      const { data, error } = await supabase
        .from('entertainment_events')
        .select('*')
        .eq('type', eventType);
      
      if (error) throw error;
      return data || [];
    } catch (error) {
      console.error('Error fetching events by type:', error);
      throw error;
    }
  }
  
  // ===== PRODUCTION OPERATIONS =====
  
  async getProductions(filters: ProductionSearchFilters = {}, limit = 50, offset = 0): Promise<Production[]> {
    try {
      let query = supabase.from('productions').select('*');
      
      if (filters.title) {
        query = query.ilike('title', `%${filters.title}%`);
      }
      
      if (filters.type && filters.type.length > 0) {
        query = query.in('type', filters.type);
      }
      
      if (filters.genre && filters.genre.length > 0) {
        query = query.in('genre', filters.genre);
      }
      
      if (filters.studio) {
        query = query.ilike('studio', `%${filters.studio}%`);
      }
      
      if (filters.minRating) {
        query = query.gte('critical_rating', filters.minRating);
      }
      
      const { data, error } = await query
        .order('release_date', { ascending: false })
        .range(offset, offset + limit - 1);
      
      if (error) throw error;
      return data || [];
    } catch (error) {
      console.error('Error fetching productions:', error);
      throw error;
    }
  }
  
  async getProduction(id: string): Promise<Production | null> {
    try {
      const { data, error } = await supabase
        .from('productions')
        .select('*')
        .eq('id', id)
        .single();
      
      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Error fetching production:', error);
      throw error;
    }
  }
  
  async createProduction(productionData: Omit<Production, 'id' | 'created_at' | 'updated_at'>): Promise<Production> {
    try {
      const { data, error } = await supabase
        .from('productions')
        .insert(productionData)
        .select()
        .single();
      
      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Error creating production:', error);
      throw error;
    }
  }
  
  async getProductionsByCelebrity(celebrityId: string): Promise<Production[]> {
    try {
      const { data, error } = await supabase
        .from('productions')
        .select(`
          *,
          celebrity_projects!inner(*)
        `)
        .eq('celebrity_projects.celebrity_id', celebrityId);
      
      if (error) throw error;
      return data || [];
    } catch (error) {
      console.error('Error fetching productions by celebrity:', error);
      throw error;
    }
  }
  
  async getProductionsByYear(year: number): Promise<Production[]> {
    try {
      const { data, error } = await supabase
        .from('productions')
        .select('*')
        .gte('release_date', `${year}-01-01`)
        .lte('release_date', `${year}-12-31`);
      
      if (error) throw error;
      return data || [];
    } catch (error) {
      console.error('Error fetching productions by year:', error);
      throw error;
    }
  }
  
  async getTopGrossingProductions(limit = 10): Promise<Production[]> {
    try {
      const { data, error } = await supabase
        .from('productions')
        .select('*')
        .not('actual_revenue', 'is', null)
        .order('actual_revenue', { ascending: false })
        .limit(limit);
      
      if (error) throw error;
      return data || [];
    } catch (error) {
      console.error('Error fetching top grossing productions:', error);
      throw error;
    }
  }
  
  // ===== RELATIONSHIP OPERATIONS =====
  
  async getCelebrityRelationships(celebrityId: string): Promise<CelebrityRelationship[]> {
    try {
      const { data, error } = await supabase
        .from('celebrity_relationships')
        .select(`
          *,
          celebrities!celebrity_relationships_celebrity_id_1_fkey(*),
          celebrities!celebrity_relationships_celebrity_id_2_fkey(*)
        `)
        .or(`celebrity_id_1.eq.${celebrityId},celebrity_id_2.eq.${celebrityId}`);
      
      if (error) throw error;
      return data || [];
    } catch (error) {
      console.error('Error fetching celebrity relationships:', error);
      throw error;
    }
  }
  
  async createCelebrityRelationship(relationshipData: Omit<CelebrityRelationship, 'id' | 'created_at' | 'updated_at'>): Promise<CelebrityRelationship> {
    try {
      const { data, error } = await supabase
        .from('celebrity_relationships')
        .insert(relationshipData)
        .select()
        .single();
      
      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Error creating celebrity relationship:', error);
      throw error;
    }
  }
  
  // ===== NEWS OPERATIONS =====
  
  async getNewsArticles(limit = 50, offset = 0): Promise<NewsArticle[]> {
    try {
      const { data, error } = await supabase
        .from('news_articles')
        .select('*')
        .order('published_at', { ascending: false })
        .range(offset, offset + limit - 1);
      
      if (error) throw error;
      return data || [];
    } catch (error) {
      console.error('Error fetching news articles:', error);
      throw error;
    }
  }
  
  async getNewsArticlesByCelebrity(celebrityId: string): Promise<NewsArticle[]> {
    try {
      const { data, error } = await supabase
        .from('news_articles')
        .select('*')
        .eq('celebrity_id', celebrityId)
        .order('published_at', { ascending: false });
      
      if (error) throw error;
      return data || [];
    } catch (error) {
      console.error('Error fetching news articles by celebrity:', error);
      throw error;
    }
  }
  
  async createNewsArticle(articleData: Omit<NewsArticle, 'id' | 'created_at'>): Promise<NewsArticle> {
    try {
      const { data, error } = await supabase
        .from('news_articles')
        .insert(articleData)
        .select()
        .single();
      
      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Error creating news article:', error);
      throw error;
    }
  }
  
  // ===== HISTORICAL PERIOD OPERATIONS =====
  
  async getHistoricalPeriods(): Promise<HistoricalPeriod[]> {
    try {
      const { data, error } = await supabase
        .from('historical_periods')
        .select('*')
        .order('start_year', { ascending: true });
      
      if (error) throw error;
      return data || [];
    } catch (error) {
      console.error('Error fetching historical periods:', error);
      throw error;
    }
  }
  
  async getHistoricalPeriod(id: number): Promise<HistoricalPeriod | null> {
    try {
      const { data, error } = await supabase
        .from('historical_periods')
        .select('*')
        .eq('id', id)
        .single();
      
      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Error fetching historical period:', error);
      throw error;
    }
  }
  
  async createHistoricalPeriod(periodData: Omit<HistoricalPeriod, 'id' | 'created_at'>): Promise<HistoricalPeriod> {
    try {
      const { data, error } = await supabase
        .from('historical_periods')
        .insert(periodData)
        .select()
        .single();
      
      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Error creating historical period:', error);
      throw error;
    }
  }
  
  async getHistoricalPeriodByYear(year: number): Promise<HistoricalPeriod | null> {
    try {
      const { data, error } = await supabase
        .from('historical_periods')
        .select('*')
        .lte('start_year', year)
        .gte('end_year', year)
        .single();
      
      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Error fetching historical period by year:', error);
      throw error;
    }
  }
  
  // ===== DASHBOARD AND ANALYTICS OPERATIONS =====
  
  async getDashboardStats(): Promise<any> {
    try {
      const [
        { count: celebrityCount },
        { count: eventCount },
        { count: productionCount },
        { count: newsCount }
      ] = await Promise.all([
        supabase.from('celebrities').select('*', { count: 'exact', head: true }),
        supabase.from('entertainment_events').select('*', { count: 'exact', head: true }),
        supabase.from('productions').select('*', { count: 'exact', head: true }),
        supabase.from('news_articles').select('*', { count: 'exact', head: true })
      ]);
      
      return {
        celebrityCount: celebrityCount || 0,
        eventCount: eventCount || 0,
        productionCount: productionCount || 0,
        newsCount: newsCount || 0
      };
    } catch (error) {
      console.error('Error fetching dashboard stats:', error);
      throw error;
    }
  }
  
  async getTimelineData(startYear: number, endYear: number): Promise<any> {
    try {
      const { data, error } = await supabase
        .from('entertainment_events')
        .select('*')
        .gte('event_date', `${startYear}-01-01`)
        .lte('event_date', `${endYear}-12-31`)
        .order('event_date', { ascending: true });
      
      if (error) throw error;
      return data || [];
    } catch (error) {
      console.error('Error fetching timeline data:', error);
      throw error;
    }
  }
  
  async getCelebrityNetworkData(celebrityId: string, depth = 2): Promise<any> {
    try {
      const { data, error } = await supabase
        .from('celebrity_relationships')
        .select(`
          *,
          celebrities!celebrity_relationships_celebrity_id_1_fkey(*),
          celebrities!celebrity_relationships_celebrity_id_2_fkey(*)
        `)
        .or(`celebrity_id_1.eq.${celebrityId},celebrity_id_2.eq.${celebrityId}`);
      
      if (error) throw error;
      return data || [];
    } catch (error) {
      console.error('Error fetching celebrity network data:', error);
      throw error;
    }
  }
}

export const entertainmentStorage = new EntertainmentStorage(); 