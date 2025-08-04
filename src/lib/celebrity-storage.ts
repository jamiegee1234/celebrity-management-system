import { db } from "./db";
import { eq, and, or, like, gte, lte, desc, asc, sql, inArray } from "drizzle-orm";
import {
  celebrities,
  projects,
  celebrityProjects,
  crises,
  news,
  financialTransactions,
  deadlines,
  aiPersonalities,
  careerMilestones,
  businessVentures,
  awards,
  celebrityProfiles,
  type Celebrity,
  type InsertCelebrity,
  type Project,
  type InsertProject,
  type CelebrityProject,
  type InsertCelebrityProject,
  type Crisis,
  type InsertCrisis,
  type News,
  type InsertNews,
  type FinancialTransaction,
  type InsertFinancialTransaction,
  type Deadline,
  type InsertDeadline,
  type AiPersonality,
  type CareerMilestone,
  type BusinessVenture,
  type Award,
  type CelebrityProfile,
  type EnhancedCelebrityWithDetails,
  type DashboardStats
} from "./schema";

export interface ICelebrityStorage {
  // Celebrity operations
  getCelebrity(id: string): Promise<Celebrity | undefined>;
  getCelebrities(limit?: number, offset?: number): Promise<Celebrity[]>;
  createCelebrity(celebrity: InsertCelebrity): Promise<Celebrity>;
  updateCelebrity(id: string, updates: Partial<InsertCelebrity>): Promise<Celebrity>;
  searchCelebrities(query: string, limit?: number): Promise<Celebrity[]>;
  getCelebritiesByIndustry(industry: string): Promise<Celebrity[]>;
  getCelebritiesByTier(tier: string): Promise<Celebrity[]>;
  getCelebrityWithDetails(id: string): Promise<EnhancedCelebrityWithDetails | undefined>;

  // Project operations
  getProject(id: string): Promise<Project | undefined>;
  getProjects(limit?: number, offset?: number): Promise<Project[]>;
  createProject(project: InsertProject): Promise<Project>;
  updateProject(id: string, updates: Partial<InsertProject>): Promise<Project>;
  getProjectsByType(type: string): Promise<Project[]>;
  getProjectsByStatus(status: string): Promise<Project[]>;

  // Celebrity-Project relationship operations
  getCelebrityProjects(celebrityId: string): Promise<CelebrityProject[]>;
  createCelebrityProject(relationship: InsertCelebrityProject): Promise<CelebrityProject>;
  updateCelebrityProject(id: string, updates: Partial<InsertCelebrityProject>): Promise<CelebrityProject>;

  // Crisis operations
  getCrisis(id: string): Promise<Crisis | undefined>;
  getCrises(celebrityId?: string, limit?: number): Promise<Crisis[]>;
  createCrisis(crisis: InsertCrisis): Promise<Crisis>;
  updateCrisis(id: string, updates: Partial<InsertCrisis>): Promise<Crisis>;
  getActiveCrises(celebrityId?: string): Promise<Crisis[]>;

  // News operations
  getNews(id: string): Promise<News | undefined>;
  getNewsArticles(limit?: number, offset?: number): Promise<News[]>;
  createNews(article: InsertNews): Promise<News>;
  updateNews(id: string, updates: Partial<InsertNews>): Promise<News>;
  getNewsByCategory(category: string): Promise<News[]>;
  getNewsByCelebrity(celebrityId: string): Promise<News[]>;

  // Financial operations
  getFinancialTransaction(id: string): Promise<FinancialTransaction | undefined>;
  getFinancialTransactions(celebrityId?: string, limit?: number): Promise<FinancialTransaction[]>;
  createFinancialTransaction(transaction: InsertFinancialTransaction): Promise<FinancialTransaction>;
  updateFinancialTransaction(id: string, updates: Partial<InsertFinancialTransaction>): Promise<FinancialTransaction>;

  // Deadline operations
  getDeadline(id: string): Promise<Deadline | undefined>;
  getDeadlines(celebrityId?: string, limit?: number): Promise<Deadline[]>;
  createDeadline(deadline: InsertDeadline): Promise<Deadline>;
  updateDeadline(id: string, updates: Partial<InsertDeadline>): Promise<Deadline>;
  getUpcomingDeadlines(celebrityId?: string, days?: number): Promise<Deadline[]>;

  // AI Personality operations
  getAiPersonality(celebrityId: string): Promise<AiPersonality | undefined>;
  createAiPersonality(personality: any): Promise<AiPersonality>;
  updateAiPersonality(celebrityId: string, updates: any): Promise<AiPersonality>;

  // Career milestone operations
  getCareerMilestones(celebrityId: string): Promise<CareerMilestone[]>;
  createCareerMilestone(milestone: any): Promise<CareerMilestone>;
  updateCareerMilestone(id: string, updates: any): Promise<CareerMilestone>;

  // Business venture operations
  getBusinessVentures(celebrityId: string): Promise<BusinessVenture[]>;
  createBusinessVenture(venture: any): Promise<BusinessVenture>;
  updateBusinessVenture(id: string, updates: any): Promise<BusinessVenture>;

  // Award operations
  getAwards(celebrityId: string): Promise<Award[]>;
  createAward(award: any): Promise<Award>;
  updateAward(id: string, updates: any): Promise<Award>;

  // Profile operations
  getCelebrityProfile(celebrityId: string): Promise<CelebrityProfile | undefined>;
  createCelebrityProfile(profile: any): Promise<CelebrityProfile>;
  updateCelebrityProfile(celebrityId: string, updates: any): Promise<CelebrityProfile>;

  // Dashboard and analytics
  getDashboardStats(): Promise<DashboardStats>;
  getCelebrityAnalytics(celebrityId: string): Promise<any>;
}

export class CelebrityDatabaseStorage implements ICelebrityStorage {
  
  // Celebrity operations
  async getCelebrity(id: string): Promise<Celebrity | undefined> {
    const [celebrity] = await db.select().from(celebrities).where(eq(celebrities.id, id));
    return celebrity;
  }

  async getCelebrities(limit = 50, offset = 0): Promise<Celebrity[]> {
    return await db
      .select()
      .from(celebrities)
      .orderBy(desc(celebrities.createdAt))
      .limit(limit)
      .offset(offset);
  }

  async createCelebrity(celebrity: InsertCelebrity): Promise<Celebrity> {
    const [created] = await db.insert(celebrities).values(celebrity).returning();
    return created;
  }

  async updateCelebrity(id: string, updates: Partial<InsertCelebrity>): Promise<Celebrity> {
    const [updated] = await db
      .update(celebrities)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(celebrities.id, id))
      .returning();
    return updated;
  }

  async searchCelebrities(query: string, limit = 20): Promise<Celebrity[]> {
    return await db
      .select()
      .from(celebrities)
      .where(like(celebrities.name, `%${query}%`))
      .orderBy(desc(celebrities.tier), desc(celebrities.createdAt))
      .limit(limit);
  }

  async getCelebritiesByIndustry(industry: string): Promise<Celebrity[]> {
    return await db
      .select()
      .from(celebrities)
      .where(eq(celebrities.industry, industry))
      .orderBy(desc(celebrities.tier));
  }

  async getCelebritiesByTier(tier: string): Promise<Celebrity[]> {
    return await db
      .select()
      .from(celebrities)
      .where(eq(celebrities.tier, tier))
      .orderBy(desc(celebrities.createdAt));
  }

  async getCelebrityWithDetails(id: string): Promise<EnhancedCelebrityWithDetails | undefined> {
    const celebrity = await this.getCelebrity(id);
    if (!celebrity) return undefined;

    const [
      profile,
      awardsList,
      milestonesList,
      businessVenturesList,
      aiPersonality,
      activeCrisesList,
      upcomingDeadlinesList,
      recentTransactionsList
    ] = await Promise.all([
      this.getCelebrityProfile(id),
      this.getAwards(id),
      this.getCareerMilestones(id),
      this.getBusinessVentures(id),
      this.getAiPersonality(id),
      this.getActiveCrises(id),
      this.getUpcomingDeadlines(id),
      this.getFinancialTransactions(id, 10)
    ]);

    return {
      ...celebrity,
      profile,
      awards: awardsList,
      milestones: milestonesList,
      businessVentures: businessVenturesList,
      aiPersonality,
      activeCrises: activeCrisesList,
      upcomingDeadlines: upcomingDeadlinesList,
      recentTransactions: recentTransactionsList,
    };
  }

  // Project operations
  async getProject(id: string): Promise<Project | undefined> {
    const [project] = await db.select().from(projects).where(eq(projects.id, id));
    return project;
  }

  async getProjects(limit = 50, offset = 0): Promise<Project[]> {
    return await db
      .select()
      .from(projects)
      .orderBy(desc(projects.createdAt))
      .limit(limit)
      .offset(offset);
  }

  async createProject(project: InsertProject): Promise<Project> {
    const [created] = await db.insert(projects).values(project).returning();
    return created;
  }

  async updateProject(id: string, updates: Partial<InsertProject>): Promise<Project> {
    const [updated] = await db
      .update(projects)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(projects.id, id))
      .returning();
    return updated;
  }

  async getProjectsByType(type: string): Promise<Project[]> {
    return await db
      .select()
      .from(projects)
      .where(eq(projects.type, type))
      .orderBy(desc(projects.createdAt));
  }

  async getProjectsByStatus(status: string): Promise<Project[]> {
    return await db
      .select()
      .from(projects)
      .where(eq(projects.status, status))
      .orderBy(desc(projects.createdAt));
  }

  // Celebrity-Project relationship operations
  async getCelebrityProjects(celebrityId: string): Promise<CelebrityProject[]> {
    return await db
      .select()
      .from(celebrityProjects)
      .where(eq(celebrityProjects.celebrityId, celebrityId))
      .orderBy(desc(celebrityProjects.createdAt));
  }

  async createCelebrityProject(relationship: InsertCelebrityProject): Promise<CelebrityProject> {
    const [created] = await db.insert(celebrityProjects).values(relationship).returning();
    return created;
  }

  async updateCelebrityProject(id: string, updates: Partial<InsertCelebrityProject>): Promise<CelebrityProject> {
    const [updated] = await db
      .update(celebrityProjects)
      .set(updates)
      .where(eq(celebrityProjects.id, id))
      .returning();
    return updated;
  }

  // Crisis operations
  async getCrisis(id: string): Promise<Crisis | undefined> {
    const [crisis] = await db.select().from(crises).where(eq(crises.id, id));
    return crisis;
  }

  async getCrises(celebrityId?: string, limit = 50): Promise<Crisis[]> {
    let query = db.select().from(crises);
    
    if (celebrityId) {
      query = query.where(eq(crises.celebrityId, celebrityId));
    }
    
    return await query
      .orderBy(desc(crises.createdAt))
      .limit(limit);
  }

  async createCrisis(crisis: InsertCrisis): Promise<Crisis> {
    const [created] = await db.insert(crises).values(crisis).returning();
    return created;
  }

  async updateCrisis(id: string, updates: Partial<InsertCrisis>): Promise<Crisis> {
    const [updated] = await db
      .update(crises)
      .set(updates)
      .where(eq(crises.id, id))
      .returning();
    return updated;
  }

  async getActiveCrises(celebrityId?: string): Promise<Crisis[]> {
    let query = db.select().from(crises).where(eq(crises.status, 'Active'));
    
    if (celebrityId) {
      query = query.where(eq(crises.celebrityId, celebrityId));
    }
    
    return await query.orderBy(desc(crises.createdAt));
  }

  // News operations
  async getNews(id: string): Promise<News | undefined> {
    const [article] = await db.select().from(news).where(eq(news.id, id));
    return article;
  }

  async getNewsArticles(limit = 50, offset = 0): Promise<News[]> {
    return await db
      .select()
      .from(news)
      .orderBy(desc(news.publishedAt))
      .limit(limit)
      .offset(offset);
  }

  async createNews(article: InsertNews): Promise<News> {
    const [created] = await db.insert(news).values(article).returning();
    return created;
  }

  async updateNews(id: string, updates: Partial<InsertNews>): Promise<News> {
    const [updated] = await db
      .update(news)
      .set(updates)
      .where(eq(news.id, id))
      .returning();
    return updated;
  }

  async getNewsByCategory(category: string): Promise<News[]> {
    return await db
      .select()
      .from(news)
      .where(eq(news.category, category))
      .orderBy(desc(news.publishedAt));
  }

  async getNewsByCelebrity(celebrityId: string): Promise<News[]> {
    return await db
      .select()
      .from(news)
      .where(eq(news.celebrityId, celebrityId))
      .orderBy(desc(news.publishedAt));
  }

  // Financial operations
  async getFinancialTransaction(id: string): Promise<FinancialTransaction | undefined> {
    const [transaction] = await db.select().from(financialTransactions).where(eq(financialTransactions.id, id));
    return transaction;
  }

  async getFinancialTransactions(celebrityId?: string, limit = 50): Promise<FinancialTransaction[]> {
    let query = db.select().from(financialTransactions);
    
    if (celebrityId) {
      query = query.where(eq(financialTransactions.celebrityId, celebrityId));
    }
    
    return await query
      .orderBy(desc(financialTransactions.transactionDate))
      .limit(limit);
  }

  async createFinancialTransaction(transaction: InsertFinancialTransaction): Promise<FinancialTransaction> {
    const [created] = await db.insert(financialTransactions).values(transaction).returning();
    return created;
  }

  async updateFinancialTransaction(id: string, updates: Partial<InsertFinancialTransaction>): Promise<FinancialTransaction> {
    const [updated] = await db
      .update(financialTransactions)
      .set(updates)
      .where(eq(financialTransactions.id, id))
      .returning();
    return updated;
  }

  // Deadline operations
  async getDeadline(id: string): Promise<Deadline | undefined> {
    const [deadline] = await db.select().from(deadlines).where(eq(deadlines.id, id));
    return deadline;
  }

  async getDeadlines(celebrityId?: string, limit = 50): Promise<Deadline[]> {
    let query = db.select().from(deadlines);
    
    if (celebrityId) {
      query = query.where(eq(deadlines.celebrityId, celebrityId));
    }
    
    return await query
      .orderBy(asc(deadlines.dueDate))
      .limit(limit);
  }

  async createDeadline(deadline: InsertDeadline): Promise<Deadline> {
    const [created] = await db.insert(deadlines).values(deadline).returning();
    return created;
  }

  async updateDeadline(id: string, updates: Partial<InsertDeadline>): Promise<Deadline> {
    const [updated] = await db
      .update(deadlines)
      .set(updates)
      .where(eq(deadlines.id, id))
      .returning();
    return updated;
  }

  async getUpcomingDeadlines(celebrityId?: string, days = 30): Promise<Deadline[]> {
    const futureDate = new Date();
    futureDate.setDate(futureDate.getDate() + days);
    
    let query = db
      .select()
      .from(deadlines)
      .where(
        and(
          eq(deadlines.isCompleted, false),
          gte(deadlines.dueDate, new Date()),
          lte(deadlines.dueDate, futureDate)
        )
      );
    
    if (celebrityId) {
      query = query.where(eq(deadlines.celebrityId, celebrityId));
    }
    
    return await query.orderBy(asc(deadlines.dueDate));
  }

  // AI Personality operations
  async getAiPersonality(celebrityId: string): Promise<AiPersonality | undefined> {
    const [personality] = await db.select().from(aiPersonalities).where(eq(aiPersonalities.celebrityId, celebrityId));
    return personality;
  }

  async createAiPersonality(personality: any): Promise<AiPersonality> {
    const [created] = await db.insert(aiPersonalities).values(personality).returning();
    return created;
  }

  async updateAiPersonality(celebrityId: string, updates: any): Promise<AiPersonality> {
    const [updated] = await db
      .update(aiPersonalities)
      .set({ ...updates, lastUpdated: new Date() })
      .where(eq(aiPersonalities.celebrityId, celebrityId))
      .returning();
    return updated;
  }

  // Career milestone operations
  async getCareerMilestones(celebrityId: string): Promise<CareerMilestone[]> {
    return await db
      .select()
      .from(careerMilestones)
      .where(eq(careerMilestones.celebrityId, celebrityId))
      .orderBy(desc(careerMilestones.achievedAt));
  }

  async createCareerMilestone(milestone: any): Promise<CareerMilestone> {
    const [created] = await db.insert(careerMilestones).values(milestone).returning();
    return created;
  }

  async updateCareerMilestone(id: string, updates: any): Promise<CareerMilestone> {
    const [updated] = await db
      .update(careerMilestones)
      .set(updates)
      .where(eq(careerMilestones.id, id))
      .returning();
    return updated;
  }

  // Business venture operations
  async getBusinessVentures(celebrityId: string): Promise<BusinessVenture[]> {
    return await db
      .select()
      .from(businessVentures)
      .where(eq(businessVentures.celebrityId, celebrityId))
      .orderBy(desc(businessVentures.launchedAt));
  }

  async createBusinessVenture(venture: any): Promise<BusinessVenture> {
    const [created] = await db.insert(businessVentures).values(venture).returning();
    return created;
  }

  async updateBusinessVenture(id: string, updates: any): Promise<BusinessVenture> {
    const [updated] = await db
      .update(businessVentures)
      .set(updates)
      .where(eq(businessVentures.id, id))
      .returning();
    return updated;
  }

  // Award operations
  async getAwards(celebrityId: string): Promise<Award[]> {
    return await db
      .select()
      .from(awards)
      .where(eq(awards.celebrityId, celebrityId))
      .orderBy(desc(awards.year));
  }

  async createAward(award: any): Promise<Award> {
    const [created] = await db.insert(awards).values(award).returning();
    return created;
  }

  async updateAward(id: string, updates: any): Promise<Award> {
    const [updated] = await db
      .update(awards)
      .set(updates)
      .where(eq(awards.id, id))
      .returning();
    return updated;
  }

  // Profile operations
  async getCelebrityProfile(celebrityId: string): Promise<CelebrityProfile | undefined> {
    const [profile] = await db.select().from(celebrityProfiles).where(eq(celebrityProfiles.celebrityId, celebrityId));
    return profile;
  }

  async createCelebrityProfile(profile: any): Promise<CelebrityProfile> {
    const [created] = await db.insert(celebrityProfiles).values(profile).returning();
    return created;
  }

  async updateCelebrityProfile(celebrityId: string, updates: any): Promise<CelebrityProfile> {
    const [updated] = await db
      .update(celebrityProfiles)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(celebrityProfiles.celebrityId, celebrityId))
      .returning();
    return updated;
  }

  // Dashboard and analytics
  async getDashboardStats(): Promise<DashboardStats> {
    // Get counts
    const [totalCelebritiesResult] = await db.select({ count: sql<number>`count(*)` }).from(celebrities);
    const [totalProjectsResult] = await db.select({ count: sql<number>`count(*)` }).from(projects);
    const [activeCrisesResult] = await db.select({ count: sql<number>`count(*)` }).from(crises).where(eq(crises.status, 'Active'));
    
    // Calculate total revenue
    const [totalRevenueResult] = await db
      .select({ total: sql<string>`COALESCE(SUM(${financialTransactions.amount}), 0)` })
      .from(financialTransactions)
      .where(eq(financialTransactions.type, 'earnings'));

    // Calculate average rating
    const [avgRatingResult] = await db
      .select({ avg: sql<number>`AVG(${celebrities.publicReputation})` })
      .from(celebrities);

    return {
      totalRevenue: totalRevenueResult.total || '0',
      activeCelebrities: totalCelebritiesResult.count,
      activeProjects: totalProjectsResult.count,
      activeCrises: activeCrisesResult.count,
      averageRating: Math.round(avgRatingResult.avg || 0),
      agencyLevel: 1, // Placeholder
      agencyReputation: 'Good', // Placeholder
      agencyXP: 0, // Placeholder
      agencyProgress: 0, // Placeholder
    };
  }

  async getCelebrityAnalytics(celebrityId: string): Promise<any> {
    const [
      financialData,
      crisisData,
      projectData,
      newsData
    ] = await Promise.all([
      this.getFinancialTransactions(celebrityId, 100),
      this.getCrises(celebrityId),
      this.getCelebrityProjects(celebrityId),
      this.getNewsByCelebrity(celebrityId)
    ]);

    return {
      financialData,
      crisisData,
      projectData,
      newsData,
      // Add more analytics as needed
    };
  }
}

export const celebrityStorage = new CelebrityDatabaseStorage(); 