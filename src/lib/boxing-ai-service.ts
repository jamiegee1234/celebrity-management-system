import { Fighter, GameState, Fight } from '@/lib/supabase';

export interface FighterPersonalityTraits {
  // Core personality traits
  aggression: number; // 0-100: Aggressive vs defensive fighting style
  confidence: number; // 0-100: Self-belief and mental strength
  discipline: number; // 0-100: Training dedication and focus
  adaptability: number; // 0-100: Ability to adjust strategy mid-fight
  pressureHandling: number; // 0-100: Performance under stress
  
  // Boxing-specific traits
  riskTolerance: number; // 0-100: Willingness to take risks in fights
  mediaComfort: number; // 0-100: Comfort with press and publicity
  teamLoyalty: number; // 0-100: Loyalty to management and team
  egoLevel: number; // 0-100: Self-importance and demands
  workEthic: number; // 0-100: Training intensity and dedication
}

export interface BoxingDecisionContext {
  type: 'fight_offer' | 'contract_negotiation' | 'training_decision' | 'media_interview' | 'crisis_response' | 'career_choice';
  description: string;
  options: string[];
  stakes: 'low' | 'medium' | 'high' | 'career_defining';
  timePressure: 'none' | 'moderate' | 'urgent';
  publicVisibility: 'private' | 'industry' | 'public' | 'global';
  financialImpact: number;
  reputationImpact: number;
  context: Record<string, any>;
}

export interface FighterAIDecision {
  decision: string;
  reasoning: string;
  confidence: number;
  emotionalState: string;
  publicStatement?: string;
  privateThoughts: string;
  futureConsiderations: string[];
  impactPrediction: {
    reputation: number;
    financial: number;
    career: number;
    health: number;
  };
}

export interface FighterAIProfile {
  personality: FighterPersonalityTraits;
  memorySystem: {
    recentFights: string[];
    relationships: Record<string, number>; // Other fighters, managers, etc.
    preferences: Record<string, any>;
    learningPatterns: string[];
  };
  behaviorPatterns: {
    decisionMaking: string;
    fightStyle: string;
    communicationStyle: string;
    trainingPreferences: string[];
  };
  conversationHistory: Array<{
    timestamp: Date;
    context: string;
    response: string;
    outcome?: string;
  }>;
}

export interface FightOfferEvaluation {
  acceptanceProbability: number; // 0-100
  negotiationPoints: string[];
  counterOfferSuggestions: {
    purse: number;
    fightTerms?: string;
    scheduleAdjustments?: string;
    contractTerms?: string[];
  };
  concernsAndRisks: string[];
  opportunityScore: number; // 0-100
  reasoning: string;
}

export interface BoxingCrisis {
  id: string;
  fighterId: string;
  title: string;
  description: string;
  type: 'injury' | 'doping' | 'behavior' | 'contract_dispute' | 'media_scandal' | 'training_issue';
  severity: 'Low' | 'Medium' | 'High' | 'Critical';
  status: 'active' | 'resolved' | 'escalating';
  mediaAttention: number; // 0-100
  reputationImpact: number; // -100 to 100
  financialImpact: number;
  healthImpact: number; // 0-100
}

export class BoxingAIService {
  
  /**
   * Generate or retrieve AI personality for a fighter
   */
  async getOrCreateFighterPersonality(fighterId: string): Promise<FighterAIProfile> {
    try {
      // In a real implementation, you'd check database for existing AI profile
      // For now, generate based on fighter stats
      const fighter = await this.getFighter(fighterId);
      if (!fighter) {
        throw new Error('Fighter not found');
      }

      const personality = this.generatePersonalityFromStats(fighter);
      
      const aiProfile: FighterAIProfile = {
        personality,
        memorySystem: {
          recentFights: [],
          relationships: {},
          preferences: {},
          learningPatterns: []
        },
        behaviorPatterns: {
          decisionMaking: this.determineDecisionMakingStyle(personality),
          fightStyle: this.determineFightStyle(personality),
          communicationStyle: this.determineCommunicationStyle(personality),
          trainingPreferences: this.determineTrainingPreferences(personality, fighter)
        },
        conversationHistory: []
      };

      return aiProfile;
    } catch (error) {
      console.error('Error creating fighter AI personality:', error);
      throw error;
    }
  }

  /**
   * Make an AI-driven decision for a fighter
   */
  async makeFighterDecision(
    fighterId: string,
    context: BoxingDecisionContext
  ): Promise<FighterAIDecision> {
    try {
      const fighter = await this.getFighter(fighterId);
      if (!fighter) throw new Error('Fighter not found');

      const aiProfile = await this.getOrCreateFighterPersonality(fighterId);
      
      const decision = this.makeDecisionBasedOnPersonality(
        fighter,
        aiProfile.personality,
        context
      );

      // Predict impact
      const impactPrediction = this.calculateImpactPrediction(decision, context);

      return {
        ...decision,
        impactPrediction
      };
    } catch (error) {
      console.error('Error making fighter decision:', error);
      throw error;
    }
  }

  /**
   * Evaluate a fight offer using AI
   */
  async evaluateFightOffer(
    fighterId: string,
    offer: {
      opponent: string;
      purse: number;
      venue: string;
      date: Date;
      title?: boolean;
      rounds: number;
      weightClass: string;
    }
  ): Promise<FightOfferEvaluation> {
    try {
      const fighter = await this.getFighter(fighterId);
      if (!fighter) throw new Error('Fighter not found');

      const aiProfile = await this.getOrCreateFighterPersonality(fighterId);
      
      const evaluation = this.evaluateFightOfferBasedOnPersonality(
        fighter,
        aiProfile.personality,
        offer
      );

      return evaluation;
    } catch (error) {
      console.error('Error evaluating fight offer:', error);
      throw error;
    }
  }

  /**
   * Generate AI-driven crisis response for fighters
   */
  async generateCrisisResponse(
    fighterId: string,
    crisis: BoxingCrisis
  ): Promise<{
    strategy: string;
    publicStatement: string;
    privateActions: string[];
    emotionalImpact: number;
    confidenceLevel: number;
    aiRecommendations: string[];
  }> {
    try {
      const fighter = await this.getFighter(fighterId);
      if (!fighter) throw new Error('Fighter not found');

      const aiProfile = await this.getOrCreateFighterPersonality(fighterId);
      
      const response = this.generateCrisisResponseBasedOnPersonality(
        fighter,
        aiProfile.personality,
        crisis
      );

      return response;
    } catch (error) {
      console.error('Error generating crisis response:', error);
      throw error;
    }
  }

  /**
   * Generate personality from fighter stats
   */
  private generatePersonalityFromStats(fighter: Fighter): FighterPersonalityTraits {
    return {
      aggression: Math.max(0, Math.min(100, (fighter.power || 50) + (fighter.speed || 50) / 2)),
      confidence: Math.max(0, Math.min(100, (fighter.mental || 50) + (fighter.experience || 0) * 2)),
      discipline: Math.max(0, Math.min(100, (fighter.technique || 50) + (fighter.stamina || 50) / 2)),
      adaptability: Math.max(0, Math.min(100, (fighter.technique || 50) + (fighter.mental || 50) / 2)),
      pressureHandling: Math.max(0, Math.min(100, (fighter.mental || 50) + (fighter.experience || 0) * 1.5)),
      riskTolerance: Math.max(0, Math.min(100, (fighter.power || 50) + (fighter.aggression || 50) / 2)),
      mediaComfort: Math.max(0, Math.min(100, (fighter.charisma || 50) + (fighter.experience || 0))),
      teamLoyalty: Math.max(0, Math.min(100, (fighter.mental || 50) + (fighter.experience || 0) / 2)),
      egoLevel: Math.max(0, Math.min(100, (fighter.charisma || 50) + (fighter.power || 50) / 2)),
      workEthic: Math.max(0, Math.min(100, (fighter.stamina || 50) + (fighter.technique || 50) / 2))
    };
  }

  /**
   * Make decision based on fighter personality
   */
  private makeDecisionBasedOnPersonality(
    fighter: Fighter,
    personality: FighterPersonalityTraits,
    context: BoxingDecisionContext
  ): {
    decision: string;
    reasoning: string;
    confidence: number;
    emotionalState: string;
    publicStatement?: string;
    privateThoughts: string;
    futureConsiderations: string[];
  } {
    // Simple personality-driven decision logic
    let decision = context.options[0];
    let reasoning = "Standard decision based on current circumstances.";
    let confidence = 50;
    let emotionalState = "neutral";

    if (context.type === 'fight_offer') {
      if (personality.aggression > 70 && personality.confidence > 70) {
        decision = context.options.find(opt => opt.includes('accept') || opt.includes('fight')) || decision;
        reasoning = "High aggression and confidence lead to accepting challenging fights.";
        confidence = 80;
        emotionalState = "excited";
      } else if (personality.discipline > 70) {
        decision = context.options.find(opt => opt.includes('negotiate') || opt.includes('consider')) || decision;
        reasoning = "Disciplined approach leads to careful consideration of terms.";
        confidence = 70;
        emotionalState = "thoughtful";
      }
    } else if (context.type === 'contract_negotiation') {
      if (personality.egoLevel > 70) {
        decision = context.options.find(opt => opt.includes('demand') || opt.includes('higher')) || decision;
        reasoning = "High ego leads to demanding better terms.";
        confidence = 75;
        emotionalState = "assertive";
      } else if (personality.teamLoyalty > 70) {
        decision = context.options.find(opt => opt.includes('fair') || opt.includes('reasonable')) || decision;
        reasoning = "Team loyalty leads to reasonable negotiation.";
        confidence = 65;
        emotionalState = "cooperative";
      }
    }

    return {
      decision,
      reasoning,
      confidence,
      emotionalState,
      publicStatement: `"${decision}"`,
      privateThoughts: reasoning,
      futureConsiderations: ["Career trajectory", "Financial security", "Reputation impact"]
    };
  }

  /**
   * Evaluate fight offer based on personality
   */
  private evaluateFightOfferBasedOnPersonality(
    fighter: Fighter,
    personality: FighterPersonalityTraits,
    offer: any
  ): FightOfferEvaluation {
    let acceptanceProbability = 50;
    let opportunityScore = 50;

    // Adjust based on personality traits
    if (personality.aggression > 70) acceptanceProbability += 15;
    if (personality.confidence > 70) acceptanceProbability += 10;
    if (personality.riskTolerance > 70) acceptanceProbability += 10;
    if (personality.discipline < 30) acceptanceProbability -= 10;

    // Adjust based on offer details
    if (offer.title) acceptanceProbability += 20;
    if (offer.purse > fighter.monthly_earnings * 3) acceptanceProbability += 15;

    acceptanceProbability = Math.max(0, Math.min(100, acceptanceProbability));

    return {
      acceptanceProbability,
      negotiationPoints: ['Purse amount', 'Fight date', 'Venue selection'],
      counterOfferSuggestions: {
        purse: offer.purse * 1.2,
        fightTerms: 'Request specific fight terms',
        scheduleAdjustments: 'Flexible training schedule',
        contractTerms: ['PPV percentage', 'Approval rights']
      },
      concernsAndRisks: ['Opponent strength', 'Injury risk', 'Preparation time'],
      opportunityScore: opportunityScore,
      reasoning: `Personality analysis suggests ${acceptanceProbability}% acceptance probability based on fighter traits.`
    };
  }

  /**
   * Generate crisis response based on personality
   */
  private generateCrisisResponseBasedOnPersonality(
    fighter: Fighter,
    personality: FighterPersonalityTraits,
    crisis: BoxingCrisis
  ): {
    strategy: string;
    publicStatement: string;
    privateActions: string[];
    emotionalImpact: number;
    confidenceLevel: number;
    aiRecommendations: string[];
  } {
    let strategy = 'wait_and_see';
    let emotionalImpact = 50;
    let confidenceLevel = 50;

    if (personality.mediaComfort > 70) {
      strategy = 'proactive_communication';
      confidenceLevel = 75;
    } else if (personality.discipline > 70) {
      strategy = 'methodical_response';
      confidenceLevel = 65;
    } else if (personality.aggression > 70) {
      strategy = 'defensive_aggressive';
      emotionalImpact = 70;
    }

    return {
      strategy,
      publicStatement: "I'm taking this situation seriously and working with my team to address it properly.",
      privateActions: ['Consult legal team', 'Review medical reports', 'Prepare statement'],
      emotionalImpact,
      confidenceLevel,
      aiRecommendations: [
        'Timeline: Immediate response within 24 hours',
        'Communication approach: Professional and measured',
        'Risk mitigation: Legal consultation and medical review'
      ]
    };
  }

  /**
   * Determine decision-making style based on personality
   */
  private determineDecisionMakingStyle(personality: FighterPersonalityTraits): string {
    if (personality.discipline > 70) return 'methodical';
    if (personality.aggression > 70) return 'aggressive';
    if (personality.confidence < 30) return 'cautious';
    if (personality.egoLevel > 70) return 'assertive';
    return 'balanced';
  }

  /**
   * Determine fight style based on personality
   */
  private determineFightStyle(personality: FighterPersonalityTraits): string {
    if (personality.aggression > 70) return 'aggressive_pressure';
    if (personality.technique > 70) return 'technical_counter';
    if (personality.discipline > 70) return 'disciplined_boxing';
    if (personality.adaptability > 70) return 'adaptive_versatile';
    return 'balanced_approach';
  }

  /**
   * Determine communication style based on personality
   */
  private determineCommunicationStyle(personality: FighterPersonalityTraits): string {
    if (personality.mediaComfort > 80) return 'media_savvy';
    if (personality.egoLevel > 70) return 'confident';
    if (personality.teamLoyalty > 70) return 'team_oriented';
    if (personality.mediaComfort < 30) return 'reserved';
    return 'professional';
  }

  /**
   * Determine training preferences based on personality
   */
  private determineTrainingPreferences(personality: FighterPersonalityTraits, fighter: Fighter): string[] {
    const preferences: string[] = [];
    
    if (personality.workEthic > 70) preferences.push('intensive_training');
    if (personality.discipline > 70) preferences.push('structured_camps');
    if (personality.aggression > 70) preferences.push('sparring_focus');
    if (personality.technique > 70) preferences.push('technical_drills');
    if (personality.stamina > 70) preferences.push('conditioning_focus');
    
    return preferences;
  }

  /**
   * Calculate impact prediction for decisions
   */
  private calculateImpactPrediction(decision: any, context: BoxingDecisionContext) {
    return {
      reputation: context.reputationImpact || 0,
      financial: context.financialImpact || 0,
      career: Math.floor((context.reputationImpact || 0) / 2),
      health: Math.max(0, Math.min(100, 50 + (context.financialImpact || 0) / 10000))
    };
  }

  /**
   * Mock fighter retrieval (replace with actual database call)
   */
  private async getFighter(fighterId: string): Promise<Fighter | null> {
    // This would be replaced with actual database query
    return {
      id: fighterId,
      name: 'Mock Fighter',
      age: 28,
      weight_class: 'heavyweight',
      nationality: 'British',
      power: 75,
      speed: 70,
      technique: 80,
      stamina: 85,
      mental: 75,
      experience: 15,
      aggression: 70,
      charisma: 60,
      monthly_earnings: 50000,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    } as Fighter;
  }
}

export const boxingAIService = new BoxingAIService(); 