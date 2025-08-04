import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Brain, Target, Users, AlertTriangle, MessageSquare, TrendingUp } from 'lucide-react';
import { boxingAIService, type FighterAIProfile, type BoxingDecisionContext, type FighterAIDecision } from '@/lib/boxing-ai-service';
import { Fighter } from '@/lib/supabase';

interface FighterAIPanelProps {
  fighter: Fighter;
  onDecisionMade?: (decision: FighterAIDecision) => void;
}

export default function FighterAIPanel({ fighter, onDecisionMade }: FighterAIPanelProps) {
  const [aiProfile, setAiProfile] = useState<FighterAIProfile | null>(null);
  const [decisionResult, setDecisionResult] = useState<FighterAIDecision | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedScenario, setSelectedScenario] = useState<string>('');

  const scenarios = [
    {
      id: 'fight_offer',
      title: 'Fight Offer',
      description: 'Major title fight offer with high stakes',
      type: 'fight_offer' as const,
      options: ['Accept immediately', 'Negotiate terms', 'Request more time', 'Decline politely'],
      stakes: 'career_defining' as const,
      timePressure: 'moderate' as const,
      publicVisibility: 'global' as const,
      financialImpact: 2000000,
      reputationImpact: 15
    },
    {
      id: 'contract_negotiation',
      title: 'Contract Negotiation',
      description: 'Renewal talks with current promoter',
      type: 'contract_negotiation' as const,
      options: ['Accept current terms', 'Demand higher purse', 'Request better benefits', 'Consider other offers'],
      stakes: 'high' as const,
      timePressure: 'moderate' as const,
      publicVisibility: 'industry' as const,
      financialImpact: 500000,
      reputationImpact: 5
    },
    {
      id: 'media_interview',
      title: 'Media Interview',
      description: 'Post-fight interview after controversial decision',
      type: 'media_interview' as const,
      options: ['Gracious in defeat', 'Dispute the decision', 'Focus on future', 'Avoid controversy'],
      stakes: 'medium' as const,
      timePressure: 'urgent' as const,
      publicVisibility: 'global' as const,
      financialImpact: 0,
      reputationImpact: 10
    },
    {
      id: 'crisis_response',
      title: 'Crisis Response',
      description: 'Injury concerns before major fight',
      type: 'crisis_response' as const,
      options: ['Continue training', 'Seek medical advice', 'Postpone fight', 'Switch opponents'],
      stakes: 'high' as const,
      timePressure: 'urgent' as const,
      publicVisibility: 'public' as const,
      financialImpact: -500000,
      reputationImpact: -10
    }
  ];

  const generatePersonality = async () => {
    setIsLoading(true);
    try {
      const profile = await boxingAIService.getOrCreateFighterPersonality(fighter.id);
      setAiProfile(profile);
    } catch (error) {
      console.error('Error generating personality:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const testDecision = async () => {
    if (!selectedScenario) return;
    
    setIsLoading(true);
    try {
      const scenario = scenarios.find(s => s.id === selectedScenario);
      if (!scenario) return;

      const context: BoxingDecisionContext = {
        type: scenario.type,
        description: scenario.description,
        options: scenario.options,
        stakes: scenario.stakes,
        timePressure: scenario.timePressure,
        publicVisibility: scenario.publicVisibility,
        financialImpact: scenario.financialImpact,
        reputationImpact: scenario.reputationImpact,
        context: {}
      };

      const decision = await boxingAIService.makeFighterDecision(fighter.id, context);
      setDecisionResult(decision);
      onDecisionMade?.(decision);
    } catch (error) {
      console.error('Error making decision:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const renderPersonalityTraits = (personality: FighterAIProfile['personality']) => {
    const traits = [
      { name: 'Aggression', value: personality.aggression, color: 'red', description: 'Fighting style intensity' },
      { name: 'Confidence', value: personality.confidence, color: 'yellow', description: 'Mental strength' },
      { name: 'Discipline', value: personality.discipline, color: 'green', description: 'Training focus' },
      { name: 'Adaptability', value: personality.adaptability, color: 'blue', description: 'Strategy adjustment' },
      { name: 'Pressure Handling', value: personality.pressureHandling, color: 'purple', description: 'Performance under stress' },
      { name: 'Risk Tolerance', value: personality.riskTolerance, color: 'orange', description: 'Willingness to take risks' },
      { name: 'Media Comfort', value: personality.mediaComfort, color: 'cyan', description: 'Public speaking comfort' },
      { name: 'Team Loyalty', value: personality.teamLoyalty, color: 'emerald', description: 'Loyalty to management' },
      { name: 'Ego Level', value: personality.egoLevel, color: 'pink', description: 'Self-importance' },
      { name: 'Work Ethic', value: personality.workEthic, color: 'indigo', description: 'Training dedication' }
    ];

    return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {traits.map((trait) => (
          <div key={trait.name} className="space-y-2">
            <div className="flex justify-between items-center">
              <div>
                <span className="text-sm font-medium">{trait.name}</span>
                <p className="text-xs text-gray-500">{trait.description}</p>
              </div>
              <span className="text-sm text-gray-400">{trait.value}/100</span>
            </div>
            <Progress value={trait.value} className="h-2" />
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2">
        <Brain className="h-6 w-6 text-purple-500" />
        <h2 className="text-xl font-bold">Fighter AI Personality</h2>
        <Badge variant="secondary">{fighter.name}</Badge>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Personality Generation */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Brain className="h-5 w-5" />
              AI Personality
            </CardTitle>
            <CardDescription>
              Generate AI personality profile based on fighter stats and behavior patterns
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button 
              onClick={generatePersonality}
              disabled={isLoading}
              className="w-full"
            >
              {isLoading ? 'Generating...' : 'Generate AI Personality'}
            </Button>

            {aiProfile && (
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold mb-3">Personality Traits</h4>
                  {renderPersonalityTraits(aiProfile.personality)}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-semibold mb-2">Behavior Patterns</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-500">Decision Making:</span>
                        <span className="font-medium">{aiProfile.behaviorPatterns.decisionMaking}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-500">Fight Style:</span>
                        <span className="font-medium">{aiProfile.behaviorPatterns.fightStyle}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-500">Communication:</span>
                        <span className="font-medium">{aiProfile.behaviorPatterns.communicationStyle}</span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-2">Training Preferences</h4>
                    <div className="flex flex-wrap gap-1">
                      {aiProfile.behaviorPatterns.trainingPreferences.map((pref, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {pref.replace('_', ' ')}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Decision Testing */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="h-5 w-5" />
              Decision Testing
            </CardTitle>
            <CardDescription>
              Test how the AI fighter would respond to different scenarios
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Select value={selectedScenario} onValueChange={setSelectedScenario}>
              <SelectTrigger>
                <SelectValue placeholder="Select a scenario" />
              </SelectTrigger>
              <SelectContent>
                {scenarios.map((scenario) => (
                  <SelectItem key={scenario.id} value={scenario.id}>
                    {scenario.title}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Button 
              onClick={testDecision}
              disabled={!selectedScenario || !aiProfile || isLoading}
              className="w-full"
            >
              {isLoading ? 'Processing...' : 'Test Decision'}
            </Button>

            {decisionResult && (
              <div className="space-y-4 p-4 bg-gray-50 dark:bg-gray-900 rounded-lg">
                <div>
                  <h4 className="font-semibold mb-2">AI Decision</h4>
                  <p className="text-lg font-medium text-blue-600 dark:text-blue-400">
                    {decisionResult.decision}
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold mb-2">Reasoning</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-300">
                    {decisionResult.reasoning}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <span className="text-sm text-gray-500">Confidence:</span>
                    <div className="flex items-center gap-2">
                      <Progress value={decisionResult.confidence} className="flex-1 h-2" />
                      <span className="text-sm font-medium">{decisionResult.confidence}%</span>
                    </div>
                  </div>
                  <div>
                    <span className="text-sm text-gray-500">Emotional State:</span>
                    <p className="text-sm font-medium">{decisionResult.emotionalState}</p>
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold mb-2">Impact Prediction</h4>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div className="flex justify-between">
                      <span>Reputation:</span>
                      <span className={decisionResult.impactPrediction.reputation > 0 ? 'text-green-600' : 'text-red-600'}>
                        {decisionResult.impactPrediction.reputation > 0 ? '+' : ''}{decisionResult.impactPrediction.reputation}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>Financial:</span>
                      <span className={decisionResult.impactPrediction.financial > 0 ? 'text-green-600' : 'text-red-600'}>
                        {decisionResult.impactPrediction.financial > 0 ? '+' : ''}${decisionResult.impactPrediction.financial.toLocaleString()}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>Career:</span>
                      <span className={decisionResult.impactPrediction.career > 0 ? 'text-green-600' : 'text-red-600'}>
                        {decisionResult.impactPrediction.career > 0 ? '+' : ''}{decisionResult.impactPrediction.career}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>Health:</span>
                      <span className={decisionResult.impactPrediction.health > 50 ? 'text-green-600' : 'text-red-600'}>
                        {decisionResult.impactPrediction.health}%
                      </span>
                    </div>
                  </div>
                </div>

                {decisionResult.publicStatement && (
                  <div>
                    <h4 className="font-semibold mb-2">Public Statement</h4>
                    <p className="text-sm italic text-gray-600 dark:text-gray-300">
                      "{decisionResult.publicStatement}"
                    </p>
                  </div>
                )}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
} 