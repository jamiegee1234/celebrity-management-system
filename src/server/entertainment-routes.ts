import type { Express } from "express";
import { createServer, type Server } from "http";
import { entertainmentStorage } from "../lib/entertainment-storage";
import { 
  insertCelebritySchema,
  insertMediaAssetSchema,
  insertEntertainmentEventSchema,
  insertProductionSchema,
  insertCelebrityRelationshipSchema,
  insertNewsArticleSchema,
  insertHistoricalPeriodSchema,
  type CelebritySearchFilters,
  type EventSearchFilters,
  type ProductionSearchFilters
} from "../lib/entertainment-schema";

export async function registerEntertainmentRoutes(app: Express): Promise<Server> {
  
  // Celebrity endpoints
  app.get("/api/celebrities", async (req, res) => {
    try {
      const filters: CelebritySearchFilters = {};
      const limit = parseInt(req.query.limit as string) || 50;
      const offset = parseInt(req.query.offset as string) || 0;
      
      // Parse query parameters into filters
      if (req.query.name) filters.name = req.query.name as string;
      if (req.query.industry) filters.industry = Array.isArray(req.query.industry) ? req.query.industry as string[] : [req.query.industry as string];
      if (req.query.tier) filters.tier = Array.isArray(req.query.tier) ? req.query.tier as string[] : [req.query.tier as string];
      if (req.query.nationality) filters.nationality = Array.isArray(req.query.nationality) ? req.query.nationality as string[] : [req.query.nationality as string];
      if (req.query.isActive) filters.isActive = req.query.isActive === 'true';
      if (req.query.isDeceased) filters.isDeceased = req.query.isDeceased === 'true';
      
      if (req.query.birthYearMin || req.query.birthYearMax) {
        filters.birthYear = {};
        if (req.query.birthYearMin) filters.birthYear.min = parseInt(req.query.birthYearMin as string);
        if (req.query.birthYearMax) filters.birthYear.max = parseInt(req.query.birthYearMax as string);
      }

      const celebrities = await entertainmentStorage.getCelebrities(filters, limit, offset);
      res.json(celebrities);
    } catch (error) {
      console.error("Error fetching celebrities:", error);
      res.status(500).json({ error: "Failed to fetch celebrities" });
    }
  });

  app.get("/api/celebrities/:id", async (req, res) => {
    try {
      const celebrity = await entertainmentStorage.getCelebrity(req.params.id);
      if (!celebrity) {
        return res.status(404).json({ error: "Celebrity not found" });
      }
      res.json(celebrity);
    } catch (error) {
      console.error("Error fetching celebrity:", error);
      res.status(500).json({ error: "Failed to fetch celebrity" });
    }
  });

  app.post("/api/celebrities", async (req, res) => {
    try {
      const validatedData = insertCelebritySchema.parse(req.body);
      const celebrity = await entertainmentStorage.createCelebrity(validatedData);
      res.status(201).json(celebrity);
    } catch (error) {
      console.error("Error creating celebrity:", error);
      res.status(400).json({ error: "Invalid celebrity data" });
    }
  });

  app.put("/api/celebrities/:id", async (req, res) => {
    try {
      const validatedData = insertCelebritySchema.partial().parse(req.body);
      const celebrity = await entertainmentStorage.updateCelebrity(req.params.id, validatedData);
      res.json(celebrity);
    } catch (error) {
      console.error("Error updating celebrity:", error);
      res.status(400).json({ error: "Invalid celebrity data" });
    }
  });

  app.get("/api/celebrities/search/:query", async (req, res) => {
    try {
      const limit = parseInt(req.query.limit as string) || 20;
      const celebrities = await entertainmentStorage.searchCelebrities(req.params.query, limit);
      res.json(celebrities);
    } catch (error) {
      console.error("Error searching celebrities:", error);
      res.status(500).json({ error: "Failed to search celebrities" });
    }
  });

  app.get("/api/celebrities/decade/:startYear/:endYear", async (req, res) => {
    try {
      const startYear = parseInt(req.params.startYear);
      const endYear = parseInt(req.params.endYear);
      const celebrities = await entertainmentStorage.getCelebritiesByDecade(startYear, endYear);
      res.json(celebrities);
    } catch (error) {
      console.error("Error fetching celebrities by decade:", error);
      res.status(500).json({ error: "Failed to fetch celebrities by decade" });
    }
  });

  app.get("/api/celebrities/industry/:industry", async (req, res) => {
    try {
      const celebrities = await entertainmentStorage.getCelebritiesByIndustry(req.params.industry);
      res.json(celebrities);
    } catch (error) {
      console.error("Error fetching celebrities by industry:", error);
      res.status(500).json({ error: "Failed to fetch celebrities by industry" });
    }
  });

  // Media asset endpoints
  app.get("/api/media-assets", async (req, res) => {
    try {
      const celebrityId = req.query.celebrityId as string;
      const mediaType = req.query.mediaType as string;
      
      if (celebrityId) {
        const assets = await entertainmentStorage.getMediaAssetsByCelebrity(celebrityId);
        return res.json(assets);
      }
      
      if (mediaType) {
        const assets = await entertainmentStorage.getMediaAssetsByType(mediaType);
        return res.json(assets);
      }
      
      res.status(400).json({ error: "celebrityId or mediaType parameter required" });
    } catch (error) {
      console.error("Error fetching media assets:", error);
      res.status(500).json({ error: "Failed to fetch media assets" });
    }
  });

  app.get("/api/media-assets/:id", async (req, res) => {
    try {
      const asset = await entertainmentStorage.getMediaAsset(req.params.id);
      if (!asset) {
        return res.status(404).json({ error: "Media asset not found" });
      }
      res.json(asset);
    } catch (error) {
      console.error("Error fetching media asset:", error);
      res.status(500).json({ error: "Failed to fetch media asset" });
    }
  });

  app.post("/api/media-assets", async (req, res) => {
    try {
      const validatedData = insertMediaAssetSchema.parse(req.body);
      const asset = await entertainmentStorage.createMediaAsset(validatedData);
      res.status(201).json(asset);
    } catch (error) {
      console.error("Error creating media asset:", error);
      res.status(400).json({ error: "Invalid media asset data" });
    }
  });

  // Entertainment event endpoints
  app.get("/api/events", async (req, res) => {
    try {
      const filters: EventSearchFilters = {};
      const limit = parseInt(req.query.limit as string) || 50;
      const offset = parseInt(req.query.offset as string) || 0;
      
      // Parse query parameters into filters
      if (req.query.title) filters.title = req.query.title as string;
      if (req.query.eventType) filters.eventType = Array.isArray(req.query.eventType) ? req.query.eventType as string[] : [req.query.eventType as string];
      if (req.query.venue) filters.venue = req.query.venue as string;
      if (req.query.city) filters.city = req.query.city as string;
      if (req.query.country) filters.country = req.query.country as string;
      
      if (req.query.startDate || req.query.endDate) {
        filters.dateRange = {};
        if (req.query.startDate) filters.dateRange.start = req.query.startDate as string;
        if (req.query.endDate) filters.dateRange.end = req.query.endDate as string;
      }

      const events = await entertainmentStorage.getEntertainmentEvents(filters, limit, offset);
      res.json(events);
    } catch (error) {
      console.error("Error fetching events:", error);
      res.status(500).json({ error: "Failed to fetch events" });
    }
  });

  app.get("/api/events/:id", async (req, res) => {
    try {
      const event = await entertainmentStorage.getEntertainmentEvent(req.params.id);
      if (!event) {
        return res.status(404).json({ error: "Event not found" });
      }
      res.json(event);
    } catch (error) {
      console.error("Error fetching event:", error);
      res.status(500).json({ error: "Failed to fetch event" });
    }
  });

  app.post("/api/events", async (req, res) => {
    try {
      const validatedData = insertEntertainmentEventSchema.parse(req.body);
      const event = await entertainmentStorage.createEntertainmentEvent(validatedData);
      res.status(201).json(event);
    } catch (error) {
      console.error("Error creating event:", error);
      res.status(400).json({ error: "Invalid event data" });
    }
  });

  app.get("/api/events/upcoming", async (req, res) => {
    try {
      const limit = parseInt(req.query.limit as string) || 10;
      const events = await entertainmentStorage.getUpcomingEvents(limit);
      res.json(events);
    } catch (error) {
      console.error("Error fetching upcoming events:", error);
      res.status(500).json({ error: "Failed to fetch upcoming events" });
    }
  });

  app.get("/api/events/type/:eventType", async (req, res) => {
    try {
      const events = await entertainmentStorage.getEventsByType(req.params.eventType);
      res.json(events);
    } catch (error) {
      console.error("Error fetching events by type:", error);
      res.status(500).json({ error: "Failed to fetch events by type" });
    }
  });

  // Production endpoints
  app.get("/api/productions", async (req, res) => {
    try {
      const filters: ProductionSearchFilters = {};
      const limit = parseInt(req.query.limit as string) || 50;
      const offset = parseInt(req.query.offset as string) || 0;
      
      // Parse query parameters into filters
      if (req.query.title) filters.title = req.query.title as string;
      if (req.query.type) filters.type = Array.isArray(req.query.type) ? req.query.type as string[] : [req.query.type as string];
      if (req.query.genre) filters.genre = Array.isArray(req.query.genre) ? req.query.genre as string[] : [req.query.genre as string];
      if (req.query.studio) filters.studio = req.query.studio as string;
      if (req.query.minRating) filters.minRating = parseFloat(req.query.minRating as string);
      
      if (req.query.releaseYearMin || req.query.releaseYearMax) {
        filters.releaseYear = {};
        if (req.query.releaseYearMin) filters.releaseYear.min = parseInt(req.query.releaseYearMin as string);
        if (req.query.releaseYearMax) filters.releaseYear.max = parseInt(req.query.releaseYearMax as string);
      }

      const productions = await entertainmentStorage.getProductions(filters, limit, offset);
      res.json(productions);
    } catch (error) {
      console.error("Error fetching productions:", error);
      res.status(500).json({ error: "Failed to fetch productions" });
    }
  });

  app.get("/api/productions/:id", async (req, res) => {
    try {
      const production = await entertainmentStorage.getProduction(req.params.id);
      if (!production) {
        return res.status(404).json({ error: "Production not found" });
      }
      res.json(production);
    } catch (error) {
      console.error("Error fetching production:", error);
      res.status(500).json({ error: "Failed to fetch production" });
    }
  });

  app.post("/api/productions", async (req, res) => {
    try {
      const validatedData = insertProductionSchema.parse(req.body);
      const production = await entertainmentStorage.createProduction(validatedData);
      res.status(201).json(production);
    } catch (error) {
      console.error("Error creating production:", error);
      res.status(400).json({ error: "Invalid production data" });
    }
  });

  app.get("/api/productions/celebrity/:celebrityId", async (req, res) => {
    try {
      const productions = await entertainmentStorage.getProductionsByCelebrity(req.params.celebrityId);
      res.json(productions);
    } catch (error) {
      console.error("Error fetching productions by celebrity:", error);
      res.status(500).json({ error: "Failed to fetch productions by celebrity" });
    }
  });

  app.get("/api/productions/year/:year", async (req, res) => {
    try {
      const year = parseInt(req.params.year);
      const productions = await entertainmentStorage.getProductionsByYear(year);
      res.json(productions);
    } catch (error) {
      console.error("Error fetching productions by year:", error);
      res.status(500).json({ error: "Failed to fetch productions by year" });
    }
  });

  app.get("/api/productions/top-grossing", async (req, res) => {
    try {
      const limit = parseInt(req.query.limit as string) || 10;
      const productions = await entertainmentStorage.getTopGrossingProductions(limit);
      res.json(productions);
    } catch (error) {
      console.error("Error fetching top grossing productions:", error);
      res.status(500).json({ error: "Failed to fetch top grossing productions" });
    }
  });

  // Relationship endpoints
  app.get("/api/relationships/:celebrityId", async (req, res) => {
    try {
      const relationships = await entertainmentStorage.getCelebrityRelationships(req.params.celebrityId);
      res.json(relationships);
    } catch (error) {
      console.error("Error fetching celebrity relationships:", error);
      res.status(500).json({ error: "Failed to fetch celebrity relationships" });
    }
  });

  app.post("/api/relationships", async (req, res) => {
    try {
      const validatedData = insertCelebrityRelationshipSchema.parse(req.body);
      const relationship = await entertainmentStorage.createCelebrityRelationship(validatedData);
      res.status(201).json(relationship);
    } catch (error) {
      console.error("Error creating celebrity relationship:", error);
      res.status(400).json({ error: "Invalid relationship data" });
    }
  });

  // News endpoints
  app.get("/api/news", async (req, res) => {
    try {
      const limit = parseInt(req.query.limit as string) || 50;
      const offset = parseInt(req.query.offset as string) || 0;
      const celebrityId = req.query.celebrityId as string;
      
      if (celebrityId) {
        const articles = await entertainmentStorage.getNewsArticlesByCelebrity(celebrityId);
        return res.json(articles);
      }
      
      const articles = await entertainmentStorage.getNewsArticles(limit, offset);
      res.json(articles);
    } catch (error) {
      console.error("Error fetching news articles:", error);
      res.status(500).json({ error: "Failed to fetch news articles" });
    }
  });

  app.post("/api/news", async (req, res) => {
    try {
      const validatedData = insertNewsArticleSchema.parse(req.body);
      const article = await entertainmentStorage.createNewsArticle(validatedData);
      res.status(201).json(article);
    } catch (error) {
      console.error("Error creating news article:", error);
      res.status(400).json({ error: "Invalid news article data" });
    }
  });

  // Historical period endpoints
  app.get("/api/historical-periods", async (req, res) => {
    try {
      const periods = await entertainmentStorage.getHistoricalPeriods();
      res.json(periods);
    } catch (error) {
      console.error("Error fetching historical periods:", error);
      res.status(500).json({ error: "Failed to fetch historical periods" });
    }
  });

  app.get("/api/historical-periods/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const period = await entertainmentStorage.getHistoricalPeriod(id);
      if (!period) {
        return res.status(404).json({ error: "Historical period not found" });
      }
      res.json(period);
    } catch (error) {
      console.error("Error fetching historical period:", error);
      res.status(500).json({ error: "Failed to fetch historical period" });
    }
  });

  app.post("/api/historical-periods", async (req, res) => {
    try {
      const validatedData = insertHistoricalPeriodSchema.parse(req.body);
      const period = await entertainmentStorage.createHistoricalPeriod(validatedData);
      res.status(201).json(period);
    } catch (error) {
      console.error("Error creating historical period:", error);
      res.status(400).json({ error: "Invalid historical period data" });
    }
  });

  app.get("/api/historical-periods/year/:year", async (req, res) => {
    try {
      const year = parseInt(req.params.year);
      const period = await entertainmentStorage.getHistoricalPeriodByYear(year);
      if (!period) {
        return res.status(404).json({ error: "No historical period found for this year" });
      }
      res.json(period);
    } catch (error) {
      console.error("Error fetching historical period by year:", error);
      res.status(500).json({ error: "Failed to fetch historical period by year" });
    }
  });

  // Dashboard and analytics endpoints
  app.get("/api/dashboard/entertainment-stats", async (req, res) => {
    try {
      const stats = await entertainmentStorage.getDashboardStats();
      res.json(stats);
    } catch (error) {
      console.error("Error fetching dashboard stats:", error);
      res.status(500).json({ error: "Failed to fetch dashboard stats" });
    }
  });

  app.get("/api/timeline/:startYear/:endYear", async (req, res) => {
    try {
      const startYear = parseInt(req.params.startYear);
      const endYear = parseInt(req.params.endYear);
      const timelineData = await entertainmentStorage.getTimelineData(startYear, endYear);
      res.json(timelineData);
    } catch (error) {
      console.error("Error fetching timeline data:", error);
      res.status(500).json({ error: "Failed to fetch timeline data" });
    }
  });

  app.get("/api/network/:celebrityId", async (req, res) => {
    try {
      const depth = parseInt(req.query.depth as string) || 2;
      const networkData = await entertainmentStorage.getCelebrityNetworkData(req.params.celebrityId, depth);
      res.json(networkData);
    } catch (error) {
      console.error("Error fetching celebrity network data:", error);
      res.status(500).json({ error: "Failed to fetch celebrity network data" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
} 