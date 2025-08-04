import { z } from "zod";

// Base schemas for all entertainment entities
export const celebritySchema = z.object({
  id: z.string().optional(),
  name: z.string().min(1, "Name is required"),
  industry: z.enum(["acting", "music", "sports", "social_media", "business"]),
  tier: z.enum(["A-List", "B-List", "C-List", "D-List"]).default("D-List"),
  profile_image_url: z.string().url().optional(),
  
  // Core attributes (0-100 scale)
  acting: z.number().min(0).max(100).default(50),
  charisma: z.number().min(0).max(100).default(50),
  social_media_savvy: z.number().min(0).max(100).default(50),
  professionalism: z.number().min(0).max(100).default(50),
  controversy_resistance: z.number().min(0).max(100).default(50),
  musicality: z.number().min(0).max(100).default(50),
  athleticism: z.number().min(0).max(100).default(50),
  business_acumen: z.number().min(0).max(100).default(50),
  creativity: z.number().min(0).max(100).default(50),
  marketability: z.number().min(0).max(100).default(50),
  
  // Reputation metrics (0-100 scale)
  public_reputation: z.number().min(0).max(100).default(50),
  industry_reputation: z.number().min(0).max(100).default(50),
  media_relations: z.number().min(0).max(100).default(50),
  
  // Financial data
  monthly_earnings: z.number().default(0),
  total_net_worth: z.number().default(0),
  
  // Status tracking
  is_active: z.boolean().default(true),
  current_status: z.enum(["Available", "Busy", "Crisis", "Negotiating"]).default("Available"),
  
  created_at: z.date().optional(),
  updated_at: z.date().optional()
});

export const mediaAssetSchema = z.object({
  id: z.string().optional(),
  celebrity_id: z.string().min(1, "Celebrity ID is required"),
  asset_type: z.enum(["photo", "video", "audio", "document", "interview"]),
  title: z.string().min(1, "Title is required"),
  description: z.string().optional(),
  
  // File information
  file_url: z.string().url("Valid URL is required"),
  file_size_bytes: z.number().optional(),
  mime_type: z.string().optional(),
  duration_seconds: z.number().optional(),
  
  // Usage rights
  usage_rights: z.enum(["Owned", "Licensed", "Public_Domain"]).default("Owned"),
  expiration_date: z.date().optional(),
  geographic_restrictions: z.array(z.string()).default([]),
  
  // Quality metrics
  resolution: z.string().optional(),
  quality_score: z.number().min(0).max(100).default(50),
  professional_grade: z.boolean().default(false),
  
  // Metadata
  tags: z.array(z.string()).default([]),
  location: z.string().optional(),
  photographer: z.string().optional(),
  copyright_holder: z.string().optional(),
  
  created_at: z.date().optional(),
  updated_at: z.date().optional()
});

export const entertainmentEventSchema = z.object({
  id: z.string().optional(),
  title: z.string().min(1, "Title is required"),
  type: z.enum(["award_ceremony", "film_premiere", "concert", "charity_gala", "industry_party"]),
  venue: z.string().optional(),
  city: z.string().optional(),
  country: z.string().optional(),
  event_date: z.date(),
  duration_hours: z.number().default(3),
  
  // Event details
  description: z.string().optional(),
  expected_attendance: z.number().optional(),
  ticket_price: z.number().optional(),
  sponsorship_opportunities: z.array(z.string()).default([]),
  
  // Media coverage
  media_coverage_level: z.enum(["Low", "Medium", "High", "Global"]).default("Medium"),
  streaming_available: z.boolean().default(false),
  press_credentials_required: z.boolean().default(true),
  
  // Business impact
  industry_impact: z.number().min(0).max(100).default(50),
  networking_opportunities: z.number().min(0).max(100).default(50),
  career_advancement_potential: z.number().min(0).max(100).default(50),
  
  created_at: z.date().optional(),
  updated_at: z.date().optional()
});

export const productionSchema = z.object({
  id: z.string().optional(),
  title: z.string().min(1, "Title is required"),
  type: z.enum(["film", "tv_show", "album", "tour", "documentary", "commercial"]),
  genre: z.string().optional(),
  
  // Production details
  budget: z.number().optional(),
  actual_cost: z.number().default(0),
  expected_revenue: z.number().optional(),
  actual_revenue: z.number().default(0),
  
  // Timeline
  pre_production_start: z.date().optional(),
  production_start: z.date().optional(),
  post_production_start: z.date().optional(),
  release_date: z.date().optional(),
  
  // Quality metrics
  critical_rating: z.number().min(0).max(10).optional(),
  audience_rating: z.number().min(0).max(10).optional(),
  box_office_performance: z.number().optional(),
  awards_nominations: z.number().default(0),
  awards_won: z.number().default(0),
  
  // Production team
  director: z.string().optional(),
  producer: z.string().optional(),
  studio: z.string().optional(),
  distributor: z.string().optional(),
  
  // Marketing
  marketing_budget: z.number().default(0),
  promotional_events: z.number().default(0),
  social_media_campaign: z.boolean().default(false),
  
  status: z.enum(["Development", "Pre-Production", "Production", "Post-Production", "Released", "Cancelled"]).default("Development"),
  
  created_at: z.date().optional(),
  updated_at: z.date().optional()
});

export const celebrityRelationshipSchema = z.object({
  id: z.string().optional(),
  celebrity_id_1: z.string().min(1, "First celebrity ID is required"),
  celebrity_id_2: z.string().min(1, "Second celebrity ID is required"),
  relationship_type: z.enum(["romantic", "friendship", "rivalry", "collaboration", "mentor"]),
  strength: z.number().min(0).max(100).default(50),
  
  // Relationship details
  description: z.string().optional(),
  public_awareness: z.boolean().default(false),
  media_coverage_level: z.enum(["Low", "Medium", "High"]).default("Low"),
  
  // Timeline
  started_at: z.date().optional(),
  ended_at: z.date().optional(),
  is_active: z.boolean().default(true),
  
  // Impact metrics
  career_impact_1: z.number().default(0),
  career_impact_2: z.number().default(0),
  public_interest_score: z.number().default(0),
  
  created_at: z.date().optional(),
  updated_at: z.date().optional()
});

export const newsArticleSchema = z.object({
  id: z.string().optional(),
  title: z.string().min(1, "Title is required"),
  content: z.string().min(1, "Content is required"),
  author: z.string().optional(),
  publication: z.string().min(1, "Publication is required"),
  category: z.enum(["celebrity", "industry", "project", "scandal", "achievement"]),
  tone: z.enum(["Positive", "Negative", "Neutral", "Controversial"]).default("Neutral"),
  
  // Article metrics
  readership_estimate: z.number().optional(),
  social_shares: z.number().default(0),
  engagement_score: z.number().default(0),
  
  // Related entities
  celebrity_id: z.string().optional(),
  project_id: z.string().optional(),
  event_id: z.string().optional(),
  
  // SEO and visibility
  keywords: z.array(z.string()).default([]),
  trending_score: z.number().default(0),
  viral_potential: z.number().default(0),
  
  published_at: z.date().optional(),
  created_at: z.date().optional()
});

export const historicalPeriodSchema = z.object({
  id: z.number().optional(),
  name: z.string().min(1, "Name is required"),
  start_year: z.number().min(1800).max(2100),
  end_year: z.number().min(1800).max(2100).optional(),
  description: z.string().optional(),
  
  // Cultural context
  dominant_music_genres: z.array(z.string()).default([]),
  popular_film_styles: z.array(z.string()).default([]),
  fashion_trends: z.array(z.string()).default([]),
  social_movements: z.array(z.string()).default([]),
  
  // Technology context
  available_technologies: z.array(z.string()).default([]),
  media_platforms: z.array(z.string()).default([]),
  communication_methods: z.array(z.string()).default([]),
  
  // Industry landscape
  major_studios: z.array(z.string()).default([]),
  record_labels: z.array(z.string()).default([]),
  sports_leagues: z.array(z.string()).default([]),
  social_media_platforms: z.array(z.string()).default([]),
  
  // Economic factors
  average_income: z.number().optional(),
  inflation_rate: z.number().optional(),
  entertainment_budget_percentage: z.number().optional(),
  
  created_at: z.date().optional()
});

// Insert schemas (for POST requests)
export const insertCelebritySchema = celebritySchema.omit({ 
  id: true, 
  created_at: true, 
  updated_at: true 
});

export const insertMediaAssetSchema = mediaAssetSchema.omit({ 
  id: true, 
  created_at: true, 
  updated_at: true 
});

export const insertEntertainmentEventSchema = entertainmentEventSchema.omit({ 
  id: true, 
  created_at: true, 
  updated_at: true 
});

export const insertProductionSchema = productionSchema.omit({ 
  id: true, 
  created_at: true, 
  updated_at: true 
});

export const insertCelebrityRelationshipSchema = celebrityRelationshipSchema.omit({ 
  id: true, 
  created_at: true, 
  updated_at: true 
});

export const insertNewsArticleSchema = newsArticleSchema.omit({ 
  id: true, 
  created_at: true 
});

export const insertHistoricalPeriodSchema = historicalPeriodSchema.omit({ 
  id: true, 
  created_at: true 
});

// Search filter types
export type CelebritySearchFilters = {
  name?: string;
  industry?: string[];
  tier?: string[];
  nationality?: string[];
  isActive?: boolean;
  isDeceased?: boolean;
  birthYear?: {
    min?: number;
    max?: number;
  };
};

export type EventSearchFilters = {
  title?: string;
  eventType?: string[];
  venue?: string;
  city?: string;
  country?: string;
  dateRange?: {
    start?: string;
    end?: string;
  };
};

export type ProductionSearchFilters = {
  title?: string;
  type?: string[];
  genre?: string[];
  studio?: string;
  minRating?: number;
  releaseYear?: {
    min?: number;
    max?: number;
  };
};

// Export types
export type Celebrity = z.infer<typeof celebritySchema>;
export type MediaAsset = z.infer<typeof mediaAssetSchema>;
export type EntertainmentEvent = z.infer<typeof entertainmentEventSchema>;
export type Production = z.infer<typeof productionSchema>;
export type CelebrityRelationship = z.infer<typeof celebrityRelationshipSchema>;
export type NewsArticle = z.infer<typeof newsArticleSchema>;
export type HistoricalPeriod = z.infer<typeof historicalPeriodSchema>; 