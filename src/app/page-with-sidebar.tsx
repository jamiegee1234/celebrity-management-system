'use client'

import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { supabase, Fighter, GameState, Fight } from '@/lib/supabase'
import GameLayout from '@/components/Layout/GameLayout'
import { GameStats } from '@/types/game'
import FighterPsychologyPanel from '@/components/FighterManagement/FighterPsychologyPanel'
import TrainingCampManager from '@/components/FighterManagement/TrainingCampManager'
import InteractiveCutScene from '@/components/CutScenes/InteractiveCutScene'
import ContractNegotiation from '@/components/BusinessManagement/ContractNegotiation'
import { FightScheduler } from '@/components/FightScheduling/FightScheduler'
import { FightManager } from '@/components/FightManagement/FightManager'
import RankingsSystem from '@/components/Rankings/RankingsSystem'
import TitlesManager from '@/components/Titles/TitlesManager'
import PressSystem from '@/components/Press/PressSystem'
import SettingsSystem from '@/components/Settings/SettingsSystem'
import { FighterCreationSystem } from '@/components/FighterManagement/FighterCreationSystem'
import { FighterRoster } from '@/components/FighterManagement/FighterRoster'
import { TrainingSystem } from '@/components/FighterManagement/TrainingSystem'
import AdvancedAnalyticsDashboard from '@/components/AdvancedAnalyticsDashboard'
import EnhancedFightSimulator from '@/components/EnhancedFightSimulator'
import InternationalRankingsPanel from '@/components/InternationalRankingsPanel'
import HealthMonitoringPanel from '@/components/HealthMonitoringPanel'
import PortraitGenerator from '@/components/AI/PortraitGenerator'
import CommentaryPanel from '@/components/AICommentary/CommentaryPanel'
import AdvancedFightEngine from '@/components/FightSimulation/AdvancedFightEngine'
import PremiumFeaturesDashboard from '@/components/PremiumFeatures/PremiumFeaturesDashboard'
import { AnalyticsDashboard } from '@/components/Analytics/AnalyticsDashboard'
import { TournamentSystem } from '@/components/Tournament/TournamentSystem'
import BoxingDeadlines from '@/components/Dashboard/BoxingDeadlines'
import { useBoxingDeadlines } from '@/hooks/useBoxingDeadlines'
import FighterAIPanel from '@/components/AI/FighterAIPanel'

export default function HomeWithSidebar() {
  const [fighters, setFighters] = useState<Fighter[]>([])
  const [gameState, setGameState] = useState<GameState | null>(null)
  const [selectedFighter, setSelectedFighter] = useState<Fighter | null>(null)
  const [activeTab, setActiveTab] = useState<string>('dashboard')
  const [showCutScene, setShowCutScene] = useState(false)
  const [showContract, setShowContract] = useState(false)
  const [currentCutScene, setCurrentCutScene] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [fights, setFights] = useState<Fight[]>([])
  const [showFightScheduler, setShowFightScheduler] = useState(false)
  const [showFighterCreation, setShowFighterCreation] = useState(false)
  const [showPortraitGenerator, setShowPortraitGenerator] = useState(false)
  const [showAdvancedFightEngine, setShowAdvancedFightEngine] = useState(false)
  const [selectedFight, setSelectedFight] = useState<Fight | null>(null)
  const [showCommentary, setShowCommentary] = useState(false)
  const [showEnhancedSimulator, setShowEnhancedSimulator] = useState(false)
  const { deadlines, isLoading: deadlinesLoading } = useBoxingDeadlines()

  useEffect(() => {
    loadGameData()
  }, [])

  const loadGameData = async () => {
    try {
      // Load fighters
      const { data: fightersData, error: fightersError } = await supabase
        .from('fighters')
        .select('*')
        .order('created_at', { ascending: false })

      if (fightersError) {
        console.warn('Could not load fighters from database, using mock data:', fightersError)
        // Load mock fighters for development
        const mockFighters: Fighter[] = [
          {
            id: '1',
            name: 'Anthony Joshua',
            nickname: 'AJ',
            age: 34,
            weight_class: 'heavyweight',
            nationality: 'British',
            country: 'United Kingdom',
            hometown: 'Watford',
            height_cm: 198,
            reach_cm: 208,
            record_wins: 26,
            record_losses: 3,
            record_draws: 0,
            career_stage: 'champion',
            is_available: true,
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString()
          },
          {
            id: '2',
            name: 'Tyson Fury',
            nickname: 'The Gypsy King',
            age: 35,
            weight_class: 'heavyweight',
            nationality: 'British',
            country: 'United Kingdom',
            hometown: 'Manchester',
            height_cm: 206,
            reach_cm: 216,
            record_wins: 33,
            record_losses: 0,
            record_draws: 1,
            career_stage: 'champion',
            is_available: true,
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString()
          }
        ]
        setFighters(mockFighters)
      } else {
        setFighters(fightersData || [])
      }

      // Load game state
      const { data: gameStateData, error: gameStateError } = await supabase
        .from('game_state')
        .select('*')
        .single()

      if (gameStateError) {
        console.warn('Could not load game state from database, using mock data:', gameStateError)
        // Create mock game state
        const mockGameState: GameState = {
          id: '1',
          total_money: 1000000,
          reputation: 50,
          game_week: 1,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        }
        setGameState(mockGameState)
      } else {
        setGameState(gameStateData)
      }

      // Load fights
      const { data: fightsData, error: fightsError } = await supabase
        .from('fights')
        .select('*')
        .order('created_at', { ascending: false })

      if (fightsError) {
        console.warn('Could not load fights from database:', fightsError)
        setFights([])
      } else {
        setFights(fightsData || [])
      }

    } catch (error) {
      console.error('Error loading game data:', error)
    } finally {
      setLoading(false)
    }
  }

  const gameStats: GameStats = {
    totalFighters: fighters.length,
    champions: fighters.filter(f => f.career_stage === 'champion').length,
    availableFighters: fighters.filter(f => f.is_available).length,
    totalRevenue: gameState?.total_money || 0
  }

  const renderTabContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-white mb-6">Game Dashboard</h2>
            
            {/* Stats Overview */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-400 text-sm">Total Fighters</p>
                    <p className="text-2xl font-bold text-white">{fighters.length}</p>
                  </div>
                </div>
              </div>
              
              <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-400 text-sm">Champions</p>
                    <p className="text-2xl font-bold text-white">
                      {fighters.filter(f => f.career_stage === 'champion').length}
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-400 text-sm">Available</p>
                    <p className="text-2xl font-bold text-white">
                      {fighters.filter(f => f.is_available).length}
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-400 text-sm">Total Revenue</p>
                    <p className="text-2xl font-bold text-white">
                      £{(gameState?.total_money || 0).toLocaleString()}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Deadlines Section */}
            <div className="mt-8">
              <BoxingDeadlines 
                deadlines={deadlines}
                isLoading={deadlinesLoading}
                onDeadlineClick={(deadline) => {
                  console.log('Deadline clicked:', deadline);
                  // Handle deadline click - could open a modal or navigate to relevant section
                }}
              />
            </div>
          </div>
        )

      case 'fighters':
        return (
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-white mb-6">Fighter Management</h2>
            <FighterRoster 
              fighters={fighters}
              onFighterSelect={setSelectedFighter}
              onCreateFighter={() => setShowFighterCreation(true)}
            />
          </div>
        )

      case 'business':
        return (
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-white mb-6">Business Management</h2>
            <ContractNegotiation />
          </div>
        )

      case 'events':
        return (
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-white mb-6">Event Management</h2>
            <FightScheduler onFightCreated={() => {}} />
          </div>
        )

      case 'rankings':
        return (
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-white mb-6">Rankings</h2>
            <RankingsSystem />
          </div>
        )

      case 'titles':
        return (
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-white mb-6">Title Management</h2>
            <TitlesManager />
          </div>
        )

      case 'press':
        return (
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-white mb-6">Press & Media</h2>
            <PressSystem />
          </div>
        )

      case 'analytics':
        return (
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-white mb-6">Analytics</h2>
            <AnalyticsDashboard />
          </div>
        )

      case 'health':
        return (
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-white mb-6">Health Monitoring</h2>
            <HealthMonitoringPanel />
          </div>
        )

      case 'tournament':
        return (
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-white mb-6">Tournaments</h2>
            <TournamentSystem />
          </div>
        )

      case 'settings':
        return (
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-white mb-6">Settings</h2>
            <SettingsSystem />
          </div>
        )

      case 'ai':
        return (
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-white mb-6">AI Fighter Management</h2>
            {selectedFighter ? (
              <FighterAIPanel 
                fighter={selectedFighter}
                onDecisionMade={(decision) => {
                  console.log('AI Decision made:', decision);
                  // Handle AI decision impact on game state
                }}
              />
            ) : (
              <div className="text-center py-12">
                <Brain className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-300 mb-2">Select a Fighter</h3>
                <p className="text-gray-400">Choose a fighter from the Fighters tab to analyze their AI personality and decision-making patterns.</p>
              </div>
            )}
          </div>
        )

      default:
        return (
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-white mb-6">Dashboard</h2>
            <p className="text-gray-400">Select a tab from the sidebar to get started.</p>
          </div>
        )
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 to-black flex items-center justify-center">
        <div className="text-white text-xl">Loading...</div>
      </div>
    )
  }

  return (
    <GameLayout
      gameStats={gameStats}
      activeTab={activeTab}
      onTabChange={setActiveTab}
      gameState={gameState}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.2 }}
        >
          {renderTabContent()}
        </motion.div>
      </AnimatePresence>

      {/* Modals and Overlays */}
      {showFighterCreation && (
        <FighterCreationSystem
          onClose={() => setShowFighterCreation(false)}
          onFighterCreated={(fighter) => {
            setFighters([...fighters, fighter])
            setShowFighterCreation(false)
          }}
        />
      )}

      {showCutScene && currentCutScene && (
        <InteractiveCutScene
          cutScene={currentCutScene}
          onClose={() => setShowCutScene(false)}
          onChoice={(choice, consequences) => {
            console.log('Cut scene choice:', choice, consequences)
            setShowCutScene(false)
          }}
        />
      )}

      {showContract && (
        <ContractNegotiation
          onClose={() => setShowContract(false)}
          onContractSigned={(contract) => {
            console.log('Contract signed:', contract)
            setShowContract(false)
          }}
        />
      )}
    </GameLayout>
  )
} 