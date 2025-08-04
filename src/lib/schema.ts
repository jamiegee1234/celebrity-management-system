import { sql } from "drizzle-orm";
import { 
  pgTable, 
  text, 
  varchar, 
  integer, 
  timestamp, 
  decimal, 
  jsonb, 
  boolean,
  index 
} from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Session storage table for future auth implementation
export const sessions = pgTable(
  "sessions",
  {
    sid: varchar("sid").primaryKey(),
    sess: jsonb("sess").notNull(),
    expire: timestamp("expire").notNull(),
  },
  (table) => [index("IDX_session_expire").on(table.expire)],
);

// Celebrity profiles with detailed attributes
export const celebrities = pgTable("celebrities", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: varchar("name", { length: 255 }).notNull(),
  industry: varchar("industry", { length: 50 }).notNull(), // acting, music, sports, social_media, business
  tier: varchar("tier", { length: 20 }).notNull().default('D-List'), // A-List, B-List, C-List, D-List
  profileImageUrl: text("profile_image_url"),
  
  // Core Attributes (0-100 scale)
  acting: integer("acting").default(50),
  charisma: integer("charisma").default(50),
  socialMediaSavvy: integer("social_media_savvy").default(50),
  professionalism: integer("professionalism").default(50),
  controversyResistance: integer("controversy_resistance").default(50),
  musicality: integer("musicality").default(50),
  athleticism: integer("athleticism").default(50),
  businessAcumen: integer("business_acumen").default(50),
  creativity: integer("creativity").default(50),
  marketability: integer("marketability").default(50),
  
  // Reputation metrics (0-100 scale)
  publicReputation: integer("public_reputation").default(50),
  industryReputation: integer("industry_reputation").default(50),
  mediaRelations: integer("media_relations").default(50),
  
  // Financial data
  monthlyEarnings: decimal("monthly_earnings", { precision: 12, scale: 2 }).default('0'),
  totalNetWorth: decimal("total_net_worth", { precision: 15, scale: 2 }).default('0'),
  
  // Status tracking
  isActive: boolean("is_active").default(true),
  currentStatus: varchar("current_status", { length: 50 }).default('Available'), // Available, Busy, Crisis, Negotiating
  
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Projects (movies, albums, tours, endorsements)
export const projects = pgTable("projects", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: varchar("title", { length: 255 }).notNull(),
  type: varchar("type", { length: 50 }).notNull(), // movie, album, tour, endorsement, appearance
  status: varchar("status", { length: 50 }).notNull().default('Planning'), // Planning, Pre-Production, Production, Post-Production, Released, Cancelled
  budget: decimal("budget", { precision: 15, scale: 2 }),
  expectedRevenue: decimal("expected_revenue", { precision: 15, scale: 2 }),
  actualRevenue: decimal("actual_revenue", { precision: 15, scale: 2 }).default('0'),
  
  // Timeline
  startDate: timestamp("start_date"),
  endDate: timestamp("end_date"),
  releaseDate: timestamp("release_date"),
  
  // Quality metrics
  productionQuality: integer("production_quality").default(50), // 0-100
  marketingBudget: decimal("marketing_budget", { precision: 12, scale: 2 }).default('0'),
  
  // Metadata
  description: text("description"),
  genre: varchar("genre", { length: 100 }),
  targetAudience: varchar("target_audience", { length: 100 }),
  
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Celebrity-Project relationships
export const celebrityProjects = pgTable("celebrity_projects", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  celebrityId: varchar("celebrity_id").notNull().references(() => celebrities.id, { onDelete: 'cascade' }),
  projectId: varchar("project_id").notNull().references(() => projects.id, { onDelete: 'cascade' }),
  role: varchar("role", { length: 100 }).notNull(), // Lead Actor, Supporting, Producer, etc.
  compensation: decimal("compensation", { precision: 12, scale: 2 }),
  equityPercentage: decimal("equity_percentage", { precision: 5, scale: 2 }).default('0'),
  
  createdAt: timestamp("created_at").defaultNow(),
});

// Crisis and reputation events
export const crises = pgTable("crises", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  celebrityId: varchar("celebrity_id").notNull().references(() => celebrities.id, { onDelete: 'cascade' }),
  title: varchar("title", { length: 255 }).notNull(),
  description: text("description").notNull(),
  severity: varchar("severity", { length: 20 }).notNull(), // Low, Medium, High, Critical
  type: varchar("type", { length: 50 }).notNull(), // scandal, lawsuit, controversy, accident
  status: varchar("status", { length: 20 }).notNull().default('Active'), // Active, Resolved, Escalated
  
  // Impact metrics
  reputationImpact: integer("reputation_impact").default(0), // Can be negative
  mediaAttention: integer("media_attention").default(0), // 0-100
  
  // Response tracking
  responseStrategy: varchar("response_strategy", { length: 100 }),
  responseCost: decimal("response_cost", { precision: 10, scale: 2 }).default('0'),
  responseDeadline: timestamp("response_deadline"),
  
  createdAt: timestamp("created_at").defaultNow(),
  resolvedAt: timestamp("resolved_at"),
});

// Industry news and events
export const news = pgTable("news", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: varchar("title", { length: 255 }).notNull(),
  content: text("content").notNull(),
  source: varchar("source", { length: 100 }).notNull(),
  category: varchar("category", { length: 50 }).notNull(), // industry, celebrity, project, crisis
  priority: varchar("priority", { length: 20 }).default('Normal'), // Low, Normal, High, Breaking
  
  // Related entities
  celebrityId: varchar("celebrity_id").references(() => celebrities.id),
  projectId: varchar("project_id").references(() => projects.id),
  
  publishedAt: timestamp("published_at").defaultNow(),
  createdAt: timestamp("created_at").defaultNow(),
});

// Financial transactions and revenue tracking
export const financialTransactions = pgTable("financial_transactions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  celebrityId: varchar("celebrity_id").notNull().references(() => celebrities.id, { onDelete: 'cascade' }),
  projectId: varchar("project_id").references(() => projects.id),
  
  type: varchar("type", { length: 50 }).notNull(), // earnings, expenses, investment, royalty
  category: varchar("category", { length: 100 }).notNull(), // project_fee, endorsement, appearance, training, legal, lifestyle
  amount: decimal("amount", { precision: 15, scale: 2 }).notNull(),
  description: text("description"),
  
  transactionDate: timestamp("transaction_date").defaultNow(),
  createdAt: timestamp("created_at").defaultNow(),
});

// Deadlines and important dates
export const deadlines = pgTable("deadlines", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  celebrityId: varchar("celebrity_id").notNull().references(() => celebrities.id, { onDelete: 'cascade' }),
  projectId: varchar("project_id").references(() => projects.id),
  
  title: varchar("title", { length: 255 }).notNull(),
  description: text("description"),
  type: varchar("type", { length: 50 }).notNull(), // contract_decision, award_submission, press_tour, production_start
  priority: varchar("priority", { length: 20 }).default('Medium'), // Low, Medium, High, Critical
  
  dueDate: timestamp("due_date").notNull(),
  isCompleted: boolean("is_completed").default(false),
  completedAt: timestamp("completed_at"),
  
  createdAt: timestamp("created_at").defaultNow(),
});

// AI Personalities table for Inworld AI integration
export const aiPersonalities = pgTable("ai_personalities", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  celebrityId: varchar("celebrity_id").notNull().references(() => celebrities.id, { onDelete: 'cascade' }),
  personalityData: jsonb("personality_data").notNull(), // Core personality traits, speech patterns
  memorySystem: jsonb("memory_system").default('{}'), // AI memory and context
  behaviorPatterns: jsonb("behavior_patterns").default('{}'), // Decision-making patterns
  voiceSettings: jsonb("voice_settings"), // Voice generation settings
  conversationHistory: jsonb("conversation_history").default('[]'), // Recent interactions
  lastUpdated: timestamp("last_updated").defaultNow(),
  createdAt: timestamp("created_at").defaultNow(),
});

// Career milestones and achievements
export const careerMilestones = pgTable("career_milestones", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  celebrityId: varchar("celebrity_id").notNull().references(() => celebrities.id, { onDelete: 'cascade' }),
  milestoneType: varchar("milestone_type", { length: 50 }).notNull(), // award, breakthrough_role, chart_topper, viral_moment
  title: varchar("title", { length: 255 }).notNull(),
  description: text("description"),
  achievementData: jsonb("achievement_data"), // Award details, stats, etc.
  prestigeValue: integer("prestige_value").default(0), // Industry impact score
  publicImpact: integer("public_impact").default(0), // Public recognition score
  unlockedFeatures: text("unlocked_features").array(), // New opportunities unlocked
  achievedAt: timestamp("achieved_at").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

// Business ventures and investments
export const businessVentures = pgTable("business_ventures", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  celebrityId: varchar("celebrity_id").notNull().references(() => celebrities.id, { onDelete: 'cascade' }),
  ventureType: varchar("venture_type", { length: 50 }).notNull(), // restaurant, clothing_line, tech_startup, production_company
  name: varchar("name", { length: 255 }).notNull(),
  description: text("description"),
  investmentAmount: decimal("investment_amount", { precision: 15, scale: 2 }).notNull(),
  currentValuation: decimal("current_valuation", { precision: 15, scale: 2 }).default('0'),
  monthlyRevenue: decimal("monthly_revenue", { precision: 12, scale: 2 }).default('0'),
  equityPercentage: decimal("equity_percentage", { precision: 5, scale: 2 }).notNull(),
  status: varchar("status", { length: 50 }).default('Active'), // Active, Sold, Failed, IPO
  launchedAt: timestamp("launched_at").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

// Professional achievements and awards
export const awards = pgTable("awards", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  celebrityId: varchar("celebrity_id").notNull().references(() => celebrities.id, { onDelete: 'cascade' }),
  projectId: varchar("project_id").references(() => projects.id),
  awardName: varchar("award_name", { length: 255 }).notNull(), // Oscar, Grammy, Emmy, Golden Globe
  category: varchar("category", { length: 255 }).notNull(),
  result: varchar("result", { length: 50 }).notNull(), // Won, Nominated, Shortlisted
  year: integer("year").notNull(),
  ceremony: varchar("ceremony", { length: 255 }),
  importance: varchar("importance", { length: 20 }).default('Medium'), // Low, Medium, High, Legendary
  createdAt: timestamp("created_at").defaultNow(),
});

// Enhanced celebrity profiles with Football Manager-style data
export const celebrityProfiles = pgTable("celebrity_profiles", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  celebrityId: varchar("celebrity_id").notNull().references(() => celebrities.id, { onDelete: 'cascade' }),
  realPhotoUrl: text("real_photo_url"), // Professional headshot URL
  birthDate: timestamp("birth_date"),
  birthPlace: varchar("birth_place", { length: 255 }),
  nationality: varchar("nationality", { length: 100 }),
  height: varchar("height", { length: 20 }),
  education: text("education"),
  familyBackground: text("family_background"),
  careerStartDate: timestamp("career_start_date"),
  breakthrough: text("breakthrough"), // First major success
  signature: text("signature"), // Known for
  personalQuotes: text("personal_quotes").array(),
  socialMediaFollowers: jsonb("social_media_followers"), // Platform-specific follower counts
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Relations
export const celebritiesRelations = relations(celebrities, ({ many }) => ({
  projects: many(celebrityProjects),
  crises: many(crises),
  transactions: many(financialTransactions),
  deadlines: many(deadlines),
  news: many(news),
  aiPersonality: many(aiPersonalities),
  milestones: many(careerMilestones),
  businessVentures: many(businessVentures),
  awards: many(awards),
  profile: many(celebrityProfiles),
}));

export const projectsRelations = relations(projects, ({ many }) => ({
  celebrities: many(celebrityProjects),
  news: many(news),
  deadlines: many(deadlines),
  transactions: many(financialTransactions),
  awards: many(awards),
}));

export const celebrityProjectsRelations = relations(celebrityProjects, ({ one }) => ({
  celebrity: one(celebrities, {
    fields: [celebrityProjects.celebrityId],
    references: [celebrities.id],
  }),
  project: one(projects, {
    fields: [celebrityProjects.projectId],
    references: [projects.id],
  }),
}));

export const crisesRelations = relations(crises, ({ one }) => ({
  celebrity: one(celebrities, {
    fields: [crises.celebrityId],
    references: [celebrities.id],
  }),
}));

export const newsRelations = relations(news, ({ one }) => ({
  celebrity: one(celebrities, {
    fields: [news.celebrityId],
    references: [celebrities.id],
  }),
  project: one(projects, {
    fields: [news.projectId],
    references: [projects.id],
  }),
}));

export const financialTransactionsRelations = relations(financialTransactions, ({ one }) => ({
  celebrity: one(celebrities, {
    fields: [financialTransactions.celebrityId],
    references: [celebrities.id],
  }),
  project: one(projects, {
    fields: [financialTransactions.projectId],
    references: [projects.id],
  }),
}));

export const deadlinesRelations = relations(deadlines, ({ one }) => ({
  celebrity: one(celebrities, {
    fields: [deadlines.celebrityId],
    references: [celebrities.id],
  }),
  project: one(projects, {
    fields: [deadlines.projectId],
    references: [projects.id],
  }),
}));

export const aiPersonalitiesRelations = relations(aiPersonalities, ({ one }) => ({
  celebrity: one(celebrities, {
    fields: [aiPersonalities.celebrityId],
    references: [celebrities.id],
  }),
}));

export const careerMilestonesRelations = relations(careerMilestones, ({ one }) => ({
  celebrity: one(celebrities, {
    fields: [careerMilestones.celebrityId],
    references: [celebrities.id],
  }),
}));

export const businessVenturesRelations = relations(businessVentures, ({ one }) => ({
  celebrity: one(celebrities, {
    fields: [businessVentures.celebrityId],
    references: [celebrities.id],
  }),
}));

export const awardsRelations = relations(awards, ({ one }) => ({
  celebrity: one(celebrities, {
    fields: [awards.celebrityId],
    references: [celebrities.id],
  }),
  project: one(projects, {
    fields: [awards.projectId],
    references: [projects.id],
  }),
}));

export const celebrityProfilesRelations = relations(celebrityProfiles, ({ one }) => ({
  celebrity: one(celebrities, {
    fields: [celebrityProfiles.celebrityId],
    references: [celebrities.id],
  }),
}));

// Insert schemas
export const insertCelebritySchema = createInsertSchema(celebrities).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertProjectSchema = createInsertSchema(projects).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertCrisisSchema = createInsertSchema(crises).omit({
  id: true,
  createdAt: true,
  resolvedAt: true,
});

export const insertNewsSchema = createInsertSchema(news).omit({
  id: true,
  createdAt: true,
  publishedAt: true,
});

// Types
export type Celebrity = typeof celebrities.$inferSelect;
export type InsertCelebrity = z.infer<typeof insertCelebritySchema>;

export type Project = typeof projects.$inferSelect;
export type InsertProject = z.infer<typeof insertProjectSchema>;

export type CelebrityProject = typeof celebrityProjects.$inferSelect;
export type InsertCelebrityProject = typeof celebrityProjects.$inferInsert;

export type Crisis = typeof crises.$inferSelect;
export type InsertCrisis = z.infer<typeof insertCrisisSchema>;

export type News = typeof news.$inferSelect;
export type InsertNews = z.infer<typeof insertNewsSchema>;

export type FinancialTransaction = typeof financialTransactions.$inferSelect;
export type InsertFinancialTransaction = typeof financialTransactions.$inferInsert;

export type Deadline = typeof deadlines.$inferSelect;
export type InsertDeadline = typeof deadlines.$inferInsert;

export type CelebrityProfile = typeof celebrityProfiles.$inferSelect;
export type Award = typeof awards.$inferSelect;
export type CareerMilestone = typeof careerMilestones.$inferSelect;
export type BusinessVenture = typeof businessVentures.$inferSelect;
export type AiPersonality = typeof aiPersonalities.$inferSelect;

// Extended types for API responses
export type CelebrityWithDetails = Celebrity & {
  currentProject?: Project;
  activeCrises: Crisis[];
  upcomingDeadlines: Deadline[];
  recentTransactions: FinancialTransaction[];
};

export type EnhancedCelebrityWithDetails = Celebrity & {
  profile?: CelebrityProfile;
  awards: Award[];
  milestones: CareerMilestone[];
  businessVentures: BusinessVenture[];
  aiPersonality?: AiPersonality;
  currentProject?: Project;
  activeCrises: Crisis[];
  upcomingDeadlines: Deadline[];
  recentTransactions: FinancialTransaction[];
};

export type DashboardStats = {
  totalRevenue: string;
  activeCelebrities: number;
  activeProjects: number;
  activeCrises: number;
  averageRating: number;
  agencyLevel: number;
  agencyReputation: string;
  agencyXP: number;
  agencyProgress: number;
}; 