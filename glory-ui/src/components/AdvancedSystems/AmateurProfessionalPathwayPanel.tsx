import React, { useState, useEffect } from 'react';
import { 
  GraduationCap, 
  Trophy, 
  MapPin, 
  Calendar, 
  TrendingUp, 
  AlertTriangle,
  CheckCircle,
  Clock,
  Users,
  Award,
  Flag,
  Target,
  BarChart3,
  BookOpen,
  Star,
  Plus
} from 'lucide-react';
import { 
  amateurProfessionalPathway,
  AmateurStage,
  TournamentType,
  MedalType,
  FightingStyleOrigin,
  DecisionPoint,
  type AmateurCareer,
  type Tournament,
  type Achievement,
  type DevelopmentStage,
  type CountryStyle,
  type TransitionTiming,
  type TransitionFactor
} from '../../lib/amateur-professional-pathway';

interface AmateurProfessionalPathwayPanelProps {
  currentUserId?: string;
}

const AmateurProfessionalPathwayPanel: React.FC<AmateurProfessionalPathwayPanelProps> = ({ currentUserId }) => {
  const [amateurCareers, setAmateurCareers] = useState<AmateurCareer[]>([]);
  const [selectedCareer, setSelectedCareer] = useState<AmateurCareer | null>(null);
  const [countryStyles, setCountryStyles] = useState<CountryStyle[]>([]);
  const [transitionTiming, setTransitionTiming] = useState<TransitionTiming | null>(null);
  const [showCreateCareer, setShowCreateCareer] = useState(false);
  const [showAddTournament, setShowAddTournament] = useState(false);
  const [showAddAchievement, setShowAddAchievement] = useState(false);
  const [showAddDevelopment, setShowAddDevelopment] = useState(false);

  // Form states
  const [newCareerData, setNewCareerData] = useState({
    fighterId: '',
    startAge: 16,
    countryStyle: FightingStyleOrigin.USA
  });

  const [newTournamentData, setNewTournamentData] = useState({
    name: '',
    type: TournamentType.NATIONAL,
    location: '',
    result: 'participant' as const,
    performance: 5,
    significance: 5
  });

  const [newAchievementData, setNewAchievementData] = useState({
    title: '',
    description: '',
    type: 'medal' as const,
    significance: 5
  });

  const [newDevelopmentData, setNewDevelopmentData] = useState({
    stage: AmateurStage.YOUTH,
    focus: [''],
    improvements: [''],
    challenges: [''],
    coachNotes: ''
  });

  useEffect(() => {
    // Load existing data
    setAmateurCareers(amateurProfessionalPathway.getAmateurCareers());
    setCountryStyles(amateurProfessionalPathway.getCountryStyles());

    // Set up event listeners
    amateurProfessionalPathway.on('amateurCareerCreated', (career: AmateurCareer) => {
      setAmateurCareers(prev => [...prev, career]);
    });

    amateurProfessionalPathway.on('tournamentAdded', ({ careerId, tournament }) => {
      setAmateurCareers(prev => prev.map(career => 
        career.id === careerId 
          ? { ...career, tournaments: [...career.tournaments, tournament] }
          : career
      ));
    });

    amateurProfessionalPathway.on('achievementAdded', ({ careerId, achievement }) => {
      setAmateurCareers(prev => prev.map(career => 
        career.id === careerId 
          ? { ...career, achievements: [...career.achievements, achievement] }
          : career
      ));
    });

    amateurProfessionalPathway.on('developmentStageAdded', ({ careerId, stage }) => {
      setAmateurCareers(prev => prev.map(career => 
        career.id === careerId 
          ? { ...career, development: [...career.development, stage] }
          : career
      ));
    });

    amateurProfessionalPathway.on('countryStyleDeveloped', (style: CountryStyle) => {
      setCountryStyles(prev => [...prev, style]);
    });

    return () => {
      amateurProfessionalPathway.removeAllListeners();
    };
  }, []);

  const createAmateurCareer = () => {
    const career = amateurProfessionalPathway.createAmateurCareer({
      fighterId: newCareerData.fighterId,
      startAge: newCareerData.startAge,
      totalFights: 0,
      wins: 0,
      losses: 0,
      draws: 0,
      tournaments: [],
      achievements: [],
      development: [],
      countryStyle: amateurProfessionalPathway.developCountryStyle(newCareerData.countryStyle),
      transitionFactors: []
    });

    setShowCreateCareer(false);
    setNewCareerData({ fighterId: '', startAge: 16, countryStyle: FightingStyleOrigin.USA });
  };

  const addTournament = () => {
    if (!selectedCareer) return;

    amateurProfessionalPathway.addTournament(selectedCareer.id, {
      ...newTournamentData,
      date: new Date(),
      opponents: []
    });

    setShowAddTournament(false);
    setNewTournamentData({
      name: '',
      type: TournamentType.NATIONAL,
      location: '',
      result: 'participant',
      performance: 5,
      significance: 5
    });
  };

  const addAchievement = () => {
    if (!selectedCareer) return;

    amateurProfessionalPathway.addAchievement(selectedCareer.id, {
      ...newAchievementData,
      date: new Date(),
      impact: 'Positive impact on career development'
    });

    setShowAddAchievement(false);
    setNewAchievementData({
      title: '',
      description: '',
      type: 'medal',
      significance: 5
    });
  };

  const addDevelopmentStage = () => {
    if (!selectedCareer) return;

    amateurProfessionalPathway.addDevelopmentStage(selectedCareer.id, {
      ...newDevelopmentData,
      startDate: new Date()
    });

    setShowAddDevelopment(false);
    setNewDevelopmentData({
      stage: AmateurStage.YOUTH,
      focus: [''],
      improvements: [''],
      challenges: [''],
      coachNotes: ''
    });
  };

  const evaluateTransition = () => {
    if (!selectedCareer) return;

    const currentAge = selectedCareer.endAge || selectedCareer.startAge + 5;
    const timing = amateurProfessionalPathway.evaluateTransitionTiming(currentAge, selectedCareer.totalFights);
    setTransitionTiming(timing);
  };

  const getMedalIcon = (result: string) => {
    switch (result) {
      case 'gold': return <Trophy className="w-4 h-4 text-yellow-400" />;
      case 'silver': return <Award className="w-4 h-4 text-gray-400" />;
      case 'bronze': return <Award className="w-4 h-4 text-orange-600" />;
      default: return <Calendar className="w-4 h-4 text-gray-400" />;
    }
  };

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 8) return 'text-green-400';
    if (confidence >= 6) return 'text-yellow-400';
    return 'text-red-400';
  };

  const getRiskColor = (risk: number) => {
    if (risk <= 3) return 'text-green-400';
    if (risk <= 6) return 'text-yellow-400';
    return 'text-red-400';
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg p-6">
        <div className="flex items-center space-x-3">
          <GraduationCap className="w-8 h-8 text-white" />
          <div>
            <h2 className="text-2xl font-bold text-white">Amateur-to-Professional Pathway</h2>
            <p className="text-blue-100">Manage fighter development from amateur to professional careers</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Career List */}
        <div className="lg:col-span-1">
          <div className="bg-gray-800 rounded-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-white">Amateur Careers</h3>
              <button
                onClick={() => setShowCreateCareer(true)}
                className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded-md text-sm flex items-center space-x-1"
              >
                <Plus className="w-4 h-4" />
                <span>Add Career</span>
              </button>
            </div>

            <div className="space-y-3">
              {amateurCareers.map((career) => (
                <div
                  key={career.id}
                  onClick={() => setSelectedCareer(career)}
                  className={`p-3 rounded-lg cursor-pointer transition-colors ${
                    selectedCareer?.id === career.id
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-700 hover:bg-gray-600 text-gray-300'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Fighter {career.fighterId}</p>
                      <p className="text-sm opacity-75">
                        {career.wins}-{career.losses}-{career.draws} ({career.totalFights} fights)
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm">Age: {career.endAge || career.startAge + 5}</p>
                      <p className="text-xs opacity-75">{career.countryStyle.origin}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column - Career Details */}
        <div className="lg:col-span-2">
          {selectedCareer ? (
            <div className="space-y-6">
              {/* Career Overview */}
              <div className="bg-gray-800 rounded-lg p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-white">Career Overview</h3>
                  <button
                    onClick={evaluateTransition}
                    className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-md text-sm"
                  >
                    Evaluate Transition
                  </button>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="bg-gray-700 rounded-lg p-3">
                    <p className="text-gray-400 text-sm">Total Fights</p>
                    <p className="text-white font-semibold">{selectedCareer.totalFights}</p>
                  </div>
                  <div className="bg-gray-700 rounded-lg p-3">
                    <p className="text-gray-400 text-sm">Win Rate</p>
                    <p className="text-white font-semibold">
                      {selectedCareer.totalFights > 0 
                        ? ((selectedCareer.wins / selectedCareer.totalFights) * 100).toFixed(1)
                        : 0}%
                    </p>
                  </div>
                  <div className="bg-gray-700 rounded-lg p-3">
                    <p className="text-gray-400 text-sm">Current Age</p>
                    <p className="text-white font-semibold">{selectedCareer.endAge || selectedCareer.startAge + 5}</p>
                  </div>
                  <div className="bg-gray-700 rounded-lg p-3">
                    <p className="text-gray-400 text-sm">Style Origin</p>
                    <p className="text-white font-semibold">{selectedCareer.countryStyle.origin}</p>
                  </div>
                </div>

                {/* Country Style Characteristics */}
                <div className="mt-6">
                  <h4 className="text-md font-semibold text-white mb-3">Fighting Style</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <p className="text-gray-400 text-sm mb-2">Strengths</p>
                      <div className="space-y-1">
                        {selectedCareer.countryStyle.strengths.map((strength, index) => (
                          <div key={index} className="flex items-center space-x-2">
                            <CheckCircle className="w-4 h-4 text-green-400" />
                            <span className="text-white text-sm">{strength}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div>
                      <p className="text-gray-400 text-sm mb-2">Weaknesses</p>
                      <div className="space-y-1">
                        {selectedCareer.countryStyle.weaknesses.map((weakness, index) => (
                          <div key={index} className="flex items-center space-x-2">
                            <AlertTriangle className="w-4 h-4 text-yellow-400" />
                            <span className="text-white text-sm">{weakness}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Tournaments */}
              <div className="bg-gray-800 rounded-lg p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-white">Tournaments</h3>
                  <button
                    onClick={() => setShowAddTournament(true)}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded-md text-sm"
                  >
                    Add Tournament
                  </button>
                </div>

                <div className="space-y-3">
                  {selectedCareer.tournaments.map((tournament) => (
                    <div key={tournament.id} className="bg-gray-700 rounded-lg p-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          {getMedalIcon(tournament.result)}
                          <div>
                            <p className="font-medium text-white">{tournament.name}</p>
                            <p className="text-sm text-gray-400">{tournament.location} • {tournament.type}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-sm text-white">Performance: {tournament.performance}/10</p>
                          <p className="text-xs text-gray-400">Significance: {tournament.significance}/10</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Achievements */}
              <div className="bg-gray-800 rounded-lg p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-white">Achievements</h3>
                  <button
                    onClick={() => setShowAddAchievement(true)}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded-md text-sm"
                  >
                    Add Achievement
                  </button>
                </div>

                <div className="space-y-3">
                  {selectedCareer.achievements.map((achievement) => (
                    <div key={achievement.id} className="bg-gray-700 rounded-lg p-3">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium text-white">{achievement.title}</p>
                          <p className="text-sm text-gray-400">{achievement.description}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm text-white">Significance: {achievement.significance}/10</p>
                          <p className="text-xs text-gray-400">{achievement.type}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Development Stages */}
              <div className="bg-gray-800 rounded-lg p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-white">Development Stages</h3>
                  <button
                    onClick={() => setShowAddDevelopment(true)}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded-md text-sm"
                  >
                    Add Stage
                  </button>
                </div>

                <div className="space-y-3">
                  {selectedCareer.development.map((stage) => (
                    <div key={stage.id} className="bg-gray-700 rounded-lg p-3">
                      <div className="flex items-center justify-between mb-2">
                        <p className="font-medium text-white">{stage.stage}</p>
                        <p className="text-sm text-gray-400">
                          {stage.startDate.toLocaleDateString()}
                        </p>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-2 text-sm">
                        <div>
                          <p className="text-gray-400">Focus:</p>
                          <p className="text-white">{stage.focus.join(', ')}</p>
                        </div>
                        <div>
                          <p className="text-gray-400">Improvements:</p>
                          <p className="text-white">{stage.improvements.join(', ')}</p>
                        </div>
                        <div>
                          <p className="text-gray-400">Challenges:</p>
                          <p className="text-white">{stage.challenges.join(', ')}</p>
                        </div>
                      </div>
                      {stage.coachNotes && (
                        <div className="mt-2 p-2 bg-gray-600 rounded">
                          <p className="text-sm text-gray-300">{stage.coachNotes}</p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Transition Analysis */}
              {transitionTiming && (
                <div className="bg-gray-800 rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-white mb-4">Transition Analysis</h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <p className="text-gray-400">Recommended Age</p>
                        <p className="text-white font-semibold">{transitionTiming.recommendedAge}</p>
                      </div>
                      <div className="flex items-center justify-between mb-2">
                        <p className="text-gray-400">Confidence Level</p>
                        <p className={`font-semibold ${getConfidenceColor(transitionTiming.confidence)}`}>
                          {transitionTiming.confidence}/10
                        </p>
                      </div>
                      <div className="flex items-center justify-between mb-4">
                        <p className="text-gray-400">Risk Assessment</p>
                        <p className={`font-semibold ${getRiskColor(amateurProfessionalPathway.assessTransitionRisk(selectedCareer))}`}>
                          {amateurProfessionalPathway.assessTransitionRisk(selectedCareer)}/10
                        </p>
                      </div>
                    </div>

                    <div>
                      <p className="text-gray-400 mb-2">Key Factors:</p>
                      <div className="space-y-1">
                        {transitionTiming.factors.map((factor, index) => (
                          <div key={index} className="flex items-center space-x-2">
                            <div className={`w-2 h-2 rounded-full ${
                              factor.impact === 'positive' ? 'bg-green-400' : 
                              factor.impact === 'negative' ? 'bg-red-400' : 'bg-gray-400'
                            }`} />
                            <span className="text-white text-sm">{factor.description}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <p className="text-gray-400 mb-2">Benefits:</p>
                      <div className="space-y-1">
                        {transitionTiming.benefits.map((benefit, index) => (
                          <div key={index} className="flex items-center space-x-2">
                            <CheckCircle className="w-4 h-4 text-green-400" />
                            <span className="text-white text-sm">{benefit}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div>
                      <p className="text-gray-400 mb-2">Risks:</p>
                      <div className="space-y-1">
                        {transitionTiming.risks.map((risk, index) => (
                          <div key={index} className="flex items-center space-x-2">
                            <AlertTriangle className="w-4 h-4 text-yellow-400" />
                            <span className="text-white text-sm">{risk}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="mt-4">
                    <p className="text-gray-400 mb-2">Alternative Paths:</p>
                    <div className="space-y-1">
                      {transitionTiming.alternativePaths.map((path, index) => (
                        <div key={index} className="flex items-center space-x-2">
                          <BookOpen className="w-4 h-4 text-blue-400" />
                          <span className="text-white text-sm">{path}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="bg-gray-800 rounded-lg p-6">
              <div className="text-center text-gray-400">
                <GraduationCap className="w-12 h-12 mx-auto mb-4" />
                <p>Select an amateur career to view details</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Modals */}
      {showCreateCareer && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-gray-800 rounded-lg p-6 w-full max-w-md">
            <h3 className="text-lg font-semibold text-white mb-4">Create Amateur Career</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-gray-400 text-sm mb-1">Fighter ID</label>
                <input
                  type="text"
                  value={newCareerData.fighterId}
                  onChange={(e) => setNewCareerData({...newCareerData, fighterId: e.target.value})}
                  className="w-full bg-gray-700 text-white px-3 py-2 rounded-md"
                />
              </div>
              <div>
                <label className="block text-gray-400 text-sm mb-1">Start Age</label>
                <input
                  type="number"
                  value={newCareerData.startAge}
                  onChange={(e) => setNewCareerData({...newCareerData, startAge: parseInt(e.target.value)})}
                  className="w-full bg-gray-700 text-white px-3 py-2 rounded-md"
                />
              </div>
              <div>
                <label className="block text-gray-400 text-sm mb-1">Country Style</label>
                <select
                  value={newCareerData.countryStyle}
                  onChange={(e) => setNewCareerData({...newCareerData, countryStyle: e.target.value as any})}
                  className="w-full bg-gray-700 text-white px-3 py-2 rounded-md"
                >
                  {Object.entries(FightingStyleOrigin).map(([key, value]) => (
                    <option key={value} value={value}>{key}</option>
                  ))}
                </select>
              </div>
            </div>
            <div className="flex space-x-3 mt-6">
              <button
                onClick={createAmateurCareer}
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md"
              >
                Create Career
              </button>
              <button
                onClick={() => setShowCreateCareer(false)}
                className="bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded-md"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {showAddTournament && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-gray-800 rounded-lg p-6 w-full max-w-md">
            <h3 className="text-lg font-semibold text-white mb-4">Add Tournament</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-gray-400 text-sm mb-1">Tournament Name</label>
                <input
                  type="text"
                  value={newTournamentData.name}
                  onChange={(e) => setNewTournamentData({...newTournamentData, name: e.target.value})}
                  className="w-full bg-gray-700 text-white px-3 py-2 rounded-md"
                />
              </div>
              <div>
                <label className="block text-gray-400 text-sm mb-1">Type</label>
                <select
                  value={newTournamentData.type}
                  onChange={(e) => setNewTournamentData({...newTournamentData, type: e.target.value as any})}
                  className="w-full bg-gray-700 text-white px-3 py-2 rounded-md"
                >
                  {Object.entries(TournamentType).map(([key, value]) => (
                    <option key={value} value={value}>{key}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-gray-400 text-sm mb-1">Location</label>
                <input
                  type="text"
                  value={newTournamentData.location}
                  onChange={(e) => setNewTournamentData({...newTournamentData, location: e.target.value})}
                  className="w-full bg-gray-700 text-white px-3 py-2 rounded-md"
                />
              </div>
              <div>
                <label className="block text-gray-400 text-sm mb-1">Result</label>
                <select
                  value={newTournamentData.result}
                  onChange={(e) => setNewTournamentData({...newTournamentData, result: e.target.value as any})}
                  className="w-full bg-gray-700 text-white px-3 py-2 rounded-md"
                >
                  <option value="participant">Participant</option>
                  <option value="bronze">Bronze</option>
                  <option value="silver">Silver</option>
                  <option value="gold">Gold</option>
                </select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-400 text-sm mb-1">Performance (1-10)</label>
                  <input
                    type="number"
                    min="1"
                    max="10"
                    value={newTournamentData.performance}
                    onChange={(e) => setNewTournamentData({...newTournamentData, performance: parseInt(e.target.value)})}
                    className="w-full bg-gray-700 text-white px-3 py-2 rounded-md"
                  />
                </div>
                <div>
                  <label className="block text-gray-400 text-sm mb-1">Significance (1-10)</label>
                  <input
                    type="number"
                    min="1"
                    max="10"
                    value={newTournamentData.significance}
                    onChange={(e) => setNewTournamentData({...newTournamentData, significance: parseInt(e.target.value)})}
                    className="w-full bg-gray-700 text-white px-3 py-2 rounded-md"
                  />
                </div>
              </div>
            </div>
            <div className="flex space-x-3 mt-6">
              <button
                onClick={addTournament}
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md"
              >
                Add Tournament
              </button>
              <button
                onClick={() => setShowAddTournament(false)}
                className="bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded-md"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {showAddAchievement && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-gray-800 rounded-lg p-6 w-full max-w-md">
            <h3 className="text-lg font-semibold text-white mb-4">Add Achievement</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-gray-400 text-sm mb-1">Title</label>
                <input
                  type="text"
                  value={newAchievementData.title}
                  onChange={(e) => setNewAchievementData({...newAchievementData, title: e.target.value})}
                  className="w-full bg-gray-700 text-white px-3 py-2 rounded-md"
                />
              </div>
              <div>
                <label className="block text-gray-400 text-sm mb-1">Description</label>
                <textarea
                  value={newAchievementData.description}
                  onChange={(e) => setNewAchievementData({...newAchievementData, description: e.target.value})}
                  className="w-full bg-gray-700 text-white px-3 py-2 rounded-md"
                  rows={3}
                />
              </div>
              <div>
                <label className="block text-gray-400 text-sm mb-1">Type</label>
                <select
                  value={newAchievementData.type}
                  onChange={(e) => setNewAchievementData({...newAchievementData, type: e.target.value as any})}
                  className="w-full bg-gray-700 text-white px-3 py-2 rounded-md"
                >
                  <option value="medal">Medal</option>
                  <option value="title">Title</option>
                  <option value="record">Record</option>
                  <option value="recognition">Recognition</option>
                </select>
              </div>
              <div>
                <label className="block text-gray-400 text-sm mb-1">Significance (1-10)</label>
                <input
                  type="number"
                  min="1"
                  max="10"
                  value={newAchievementData.significance}
                  onChange={(e) => setNewAchievementData({...newAchievementData, significance: parseInt(e.target.value)})}
                  className="w-full bg-gray-700 text-white px-3 py-2 rounded-md"
                />
              </div>
            </div>
            <div className="flex space-x-3 mt-6">
              <button
                onClick={addAchievement}
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md"
              >
                Add Achievement
              </button>
              <button
                onClick={() => setShowAddAchievement(false)}
                className="bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded-md"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {showAddDevelopment && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-gray-800 rounded-lg p-6 w-full max-w-md">
            <h3 className="text-lg font-semibold text-white mb-4">Add Development Stage</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-gray-400 text-sm mb-1">Stage</label>
                <select
                  value={newDevelopmentData.stage}
                  onChange={(e) => setNewDevelopmentData({...newDevelopmentData, stage: e.target.value as any})}
                  className="w-full bg-gray-700 text-white px-3 py-2 rounded-md"
                >
                  {Object.entries(AmateurStage).map(([key, value]) => (
                    <option key={value} value={value}>{key}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-gray-400 text-sm mb-1">Focus Areas</label>
                <input
                  type="text"
                  value={newDevelopmentData.focus.join(', ')}
                  onChange={(e) => setNewDevelopmentData({...newDevelopmentData, focus: e.target.value.split(', ')})}
                  className="w-full bg-gray-700 text-white px-3 py-2 rounded-md"
                  placeholder="Enter focus areas separated by commas"
                />
              </div>
              <div>
                <label className="block text-gray-400 text-sm mb-1">Improvements</label>
                <input
                  type="text"
                  value={newDevelopmentData.improvements.join(', ')}
                  onChange={(e) => setNewDevelopmentData({...newDevelopmentData, improvements: e.target.value.split(', ')})}
                  className="w-full bg-gray-700 text-white px-3 py-2 rounded-md"
                  placeholder="Enter improvements separated by commas"
                />
              </div>
              <div>
                <label className="block text-gray-400 text-sm mb-1">Challenges</label>
                <input
                  type="text"
                  value={newDevelopmentData.challenges.join(', ')}
                  onChange={(e) => setNewDevelopmentData({...newDevelopmentData, challenges: e.target.value.split(', ')})}
                  className="w-full bg-gray-700 text-white px-3 py-2 rounded-md"
                  placeholder="Enter challenges separated by commas"
                />
              </div>
              <div>
                <label className="block text-gray-400 text-sm mb-1">Coach Notes</label>
                <textarea
                  value={newDevelopmentData.coachNotes}
                  onChange={(e) => setNewDevelopmentData({...newDevelopmentData, coachNotes: e.target.value})}
                  className="w-full bg-gray-700 text-white px-3 py-2 rounded-md"
                  rows={3}
                />
              </div>
            </div>
            <div className="flex space-x-3 mt-6">
              <button
                onClick={addDevelopmentStage}
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md"
              >
                Add Stage
              </button>
              <button
                onClick={() => setShowAddDevelopment(false)}
                className="bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded-md"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AmateurProfessionalPathwayPanel; 