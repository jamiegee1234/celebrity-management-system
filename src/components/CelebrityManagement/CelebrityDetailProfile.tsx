import { useQuery } from "@tanstack/react-query";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Trophy, 
  Star, 
  Calendar, 
  MapPin, 
  User, 
  TrendingUp, 
  DollarSign,
  Film,
  Music,
  Zap,
  Award,
  Building,
  Quote
} from "lucide-react";
import type { EnhancedCelebrityWithDetails } from "@shared/schema";

interface CelebrityDetailProfileProps {
  celebrityId: string;
  onClose: () => void;
}

export default function CelebrityDetailProfile({ celebrityId, onClose }: CelebrityDetailProfileProps) {
  const { data: celebrity, isLoading } = useQuery<EnhancedCelebrityWithDetails>({
    queryKey: ["/api/celebrities", celebrityId],
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-dark-300 flex items-center justify-center">
        <div className="text-white text-xl">Loading profile...</div>
      </div>
    );
  }

  if (!celebrity) {
    return (
      <div className="min-h-screen bg-dark-300 flex items-center justify-center">
        <div className="text-white text-xl">Celebrity not found</div>
      </div>
    );
  }

  const getIndustryIcon = (industry: string) => {
    switch (industry) {
      case 'acting': return Film;
      case 'music': return Music;
      case 'sports': return Zap;
      case 'business': return Building;
      default: return User;
    }
  };

  const IndustryIcon = getIndustryIcon(celebrity.industry);

  const formatCurrency = (amount: string | number) => {
    const num = typeof amount === 'string' ? parseFloat(amount) : amount;
    if (num >= 1000000) return `£${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `£${(num / 1000).toFixed(0)}K`;
    return `£${num.toFixed(0)}`;
  };

  const getAttributeColor = (value: number) => {
    if (value >= 90) return "text-yellow-400";
    if (value >= 80) return "text-green-400";
    if (value >= 70) return "text-blue-400";
    if (value >= 60) return "text-orange-400";
    return "text-gray-400";
  };

  const getProgressColor = (value: number) => {
    if (value >= 90) return "bg-yellow-400";
    if (value >= 80) return "bg-green-400";
    if (value >= 70) return "bg-blue-400";
    if (value >= 60) return "bg-orange-400";
    return "bg-gray-400";
  };

  return (
    <div className="min-h-screen bg-dark-300 text-gray-100">
      {/* Header Navigation */}
      <div className="bg-dark-100 border-b border-gray-700 px-6 py-4">
        <div className="flex items-center space-x-4">
          <Button variant="outline" onClick={onClose} className="text-gray-300">
            ← Back to Dashboard
          </Button>
          <div className="flex items-center space-x-2">
            <IndustryIcon className="w-5 h-5 text-primary" />
            <span className="text-primary font-medium">Celebrity Profile</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-6">
        {/* Profile Header */}
        <div className="bg-dark-100 rounded-xl border border-gray-700 p-8 mb-6">
          <div className="flex items-start space-x-8">
            {/* Profile Photo */}
            <div className="flex-shrink-0">
              <div className="w-48 h-48 rounded-lg border-2 border-primary/30 overflow-hidden bg-gradient-to-br from-primary to-secondary">
                {celebrity.profile?.realPhotoUrl ? (
                  <img 
                    src={celebrity.profile.realPhotoUrl} 
                    alt={celebrity.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <User className="w-24 h-24 text-white" />
                  </div>
                )}
              </div>
            </div>

            {/* Basic Info */}
            <div className="flex-1">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h1 className="text-4xl font-bold text-white mb-2">{celebrity.name}</h1>
                  <div className="flex items-center space-x-4 text-gray-300">
                    <Badge className="bg-primary/20 text-primary">{celebrity.tier}</Badge>
                    <span className="capitalize">{celebrity.industry.replace('_', ' ')}</span>
                    {celebrity.profile?.nationality && (
                      <div className="flex items-center space-x-1">
                        <MapPin className="w-4 h-4" />
                        <span>{celebrity.profile.nationality}</span>
                      </div>
                    )}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-3xl font-bold text-success">
                    {formatCurrency(celebrity.monthlyEarnings)}
                  </div>
                  <div className="text-sm text-gray-400">Monthly Earnings</div>
                  <div className="text-xl font-semibold text-gray-300 mt-2">
                    {formatCurrency(celebrity.totalNetWorth)}
                  </div>
                  <div className="text-sm text-gray-400">Net Worth</div>
                </div>
              </div>

              {/* Key Stats */}
              <div className="grid grid-cols-4 gap-6 mb-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-yellow-400">{celebrity.awards?.length || 0}</div>
                  <div className="text-xs text-gray-400">Awards Won</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-400">{celebrity.milestones?.length || 0}</div>
                  <div className="text-xs text-gray-400">Career Milestones</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-400">{celebrity.businessVentures?.length || 0}</div>
                  <div className="text-xs text-gray-400">Business Ventures</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-purple-400">
                    {celebrity.profile?.careerStartDate 
                      ? new Date().getFullYear() - new Date(celebrity.profile.careerStartDate).getFullYear()
                      : 0}
                  </div>
                  <div className="text-xs text-gray-400">Years Active</div>
                </div>
              </div>

              {/* Personal Info */}
              {celebrity.profile && (
                <div className="grid grid-cols-2 gap-6 text-sm">
                  <div>
                    {celebrity.profile.birthDate && (
                      <div className="flex items-center space-x-2 mb-2">
                        <Calendar className="w-4 h-4 text-gray-400" />
                        <span className="text-gray-400">Born:</span>
                        <span className="text-white">
                          {new Date(celebrity.profile.birthDate).toLocaleDateString()}
                        </span>
                      </div>
                    )}
                    {celebrity.profile.birthPlace && (
                      <div className="flex items-center space-x-2 mb-2">
                        <MapPin className="w-4 h-4 text-gray-400" />
                        <span className="text-gray-400">Birthplace:</span>
                        <span className="text-white">{celebrity.profile.birthPlace}</span>
                      </div>
                    )}
                  </div>
                  <div>
                    {celebrity.profile.height && (
                      <div className="flex items-center space-x-2 mb-2">
                        <User className="w-4 h-4 text-gray-400" />
                        <span className="text-gray-400">Height:</span>
                        <span className="text-white">{celebrity.profile.height}</span>
                      </div>
                    )}
                    {celebrity.profile.signature && (
                      <div className="flex items-center space-x-2 mb-2">
                        <Star className="w-4 h-4 text-gray-400" />
                        <span className="text-gray-400">Known for:</span>
                        <span className="text-white">{celebrity.profile.signature}</span>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Detailed Content Tabs */}
        <Tabs defaultValue="attributes" className="space-y-6">
          <TabsList className="bg-dark-100 border border-gray-700">
            <TabsTrigger value="attributes" className="data-[state=active]:bg-primary">
              Attributes & Skills
            </TabsTrigger>
            <TabsTrigger value="awards" className="data-[state=active]:bg-primary">
              Awards & Achievements
            </TabsTrigger>
            <TabsTrigger value="projects" className="data-[state=active]:bg-primary">
              Projects & Career
            </TabsTrigger>
            <TabsTrigger value="business" className="data-[state=active]:bg-primary">
              Business Ventures
            </TabsTrigger>
            <TabsTrigger value="personal" className="data-[state=active]:bg-primary">
              Personal & Bio
            </TabsTrigger>
          </TabsList>

          {/* Attributes Tab */}
          <TabsContent value="attributes">
            <div className="bg-dark-100 rounded-xl border border-gray-700 p-6">
              <h3 className="text-xl font-bold text-white mb-6 flex items-center">
                <TrendingUp className="w-6 h-6 mr-2 text-primary" />
                Professional Attributes
              </h3>
              
              <div className="grid grid-cols-2 gap-8">
                {/* Core Skills */}
                <div className="space-y-4">
                  <h4 className="text-lg font-semibold text-gray-300 mb-4">Core Skills</h4>
                  
                  {[
                    { label: 'Acting', value: celebrity.acting, key: 'acting' },
                    { label: 'Charisma', value: celebrity.charisma, key: 'charisma' },
                    { label: 'Musicality', value: celebrity.musicality, key: 'musicality' },
                    { label: 'Athleticism', value: celebrity.athleticism, key: 'athleticism' },
                    { label: 'Creativity', value: celebrity.creativity, key: 'creativity' },
                  ].map((attr) => (
                    <div key={attr.key} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-gray-300 font-medium">{attr.label}</span>
                        <span className={`font-bold ${getAttributeColor(attr.value)}`}>
                          {attr.value}
                        </span>
                      </div>
                      <div className="w-full bg-gray-700 rounded-full h-2">
                        <div 
                          className={`h-2 rounded-full ${getProgressColor(attr.value)}`}
                          style={{ width: `${attr.value}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                {/* Professional Skills */}
                <div className="space-y-4">
                  <h4 className="text-lg font-semibold text-gray-300 mb-4">Professional Skills</h4>
                  
                  {[
                    { label: 'Professionalism', value: celebrity.professionalism, key: 'professionalism' },
                    { label: 'Social Media Savvy', value: celebrity.socialMediaSavvy, key: 'socialMediaSavvy' },
                    { label: 'Business Acumen', value: celebrity.businessAcumen, key: 'businessAcumen' },
                    { label: 'Marketability', value: celebrity.marketability, key: 'marketability' },
                    { label: 'Controversy Resistance', value: celebrity.controversyResistance, key: 'controversyResistance' },
                  ].map((attr) => (
                    <div key={attr.key} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-gray-300 font-medium">{attr.label}</span>
                        <span className={`font-bold ${getAttributeColor(attr.value)}`}>
                          {attr.value}
                        </span>
                      </div>
                      <div className="w-full bg-gray-700 rounded-full h-2">
                        <div 
                          className={`h-2 rounded-full ${getProgressColor(attr.value)}`}
                          style={{ width: `${attr.value}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Reputation Section */}
              <Separator className="my-6 bg-gray-700" />
              
              <div className="grid grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-green-400 mb-2">{celebrity.publicReputation}</div>
                  <div className="text-sm text-gray-400">Public Reputation</div>
                  <Progress value={celebrity.publicReputation} className="mt-2 h-2" />
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-400 mb-2">{celebrity.industryReputation}</div>
                  <div className="text-sm text-gray-400">Industry Standing</div>
                  <Progress value={celebrity.industryReputation} className="mt-2 h-2" />
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-purple-400 mb-2">{celebrity.mediaRelations}</div>
                  <div className="text-sm text-gray-400">Media Relations</div>
                  <Progress value={celebrity.mediaRelations} className="mt-2 h-2" />
                </div>
              </div>
            </div>
          </TabsContent>

          {/* Awards Tab */}
          <TabsContent value="awards">
            <div className="bg-dark-100 rounded-xl border border-gray-700 p-6">
              <h3 className="text-xl font-bold text-white mb-6 flex items-center">
                <Trophy className="w-6 h-6 mr-2 text-yellow-400" />
                Awards & Recognition
              </h3>
              
              {celebrity.awards && celebrity.awards.length > 0 ? (
                <div className="space-y-4">
                  {celebrity.awards.map((award) => (
                    <div key={award.id} className="flex items-center justify-between p-4 bg-dark-200 rounded-lg border border-gray-600">
                      <div className="flex items-center space-x-4">
                        <div className={`p-3 rounded-lg ${
                          award.result === 'Won' ? 'bg-yellow-400/20' : 
                          award.result === 'Nominated' ? 'bg-gray-600/20' : 'bg-blue-400/20'
                        }`}>
                          <Trophy className={`w-6 h-6 ${
                            award.result === 'Won' ? 'text-yellow-400' : 
                            award.result === 'Nominated' ? 'text-gray-400' : 'text-blue-400'
                          }`} />
                        </div>
                        <div>
                          <h4 className="font-semibold text-white">{award.awardName}</h4>
                          <p className="text-sm text-gray-400">{award.category}</p>
                          <p className="text-xs text-gray-500">{award.year}</p>
                        </div>
                      </div>
                      <Badge className={
                        award.result === 'Won' ? 'bg-yellow-400/20 text-yellow-400' : 
                        award.result === 'Nominated' ? 'bg-gray-600/20 text-gray-400' : 'bg-blue-400/20 text-blue-400'
                      }>
                        {award.result}
                      </Badge>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <Trophy className="w-16 h-16 text-gray-500 mx-auto mb-4" />
                  <p className="text-gray-400">No awards yet</p>
                  <p className="text-sm text-gray-500">Keep working on projects to earn recognition</p>
                </div>
              )}
            </div>
          </TabsContent>

          {/* Projects Tab */}
          <TabsContent value="projects">
            <div className="bg-dark-100 rounded-xl border border-gray-700 p-6">
              <h3 className="text-xl font-bold text-white mb-6 flex items-center">
                <Film className="w-6 h-6 mr-2 text-primary" />
                Career Projects
              </h3>
              
              {celebrity.currentProject ? (
                <div className="mb-6 p-4 bg-primary/10 border border-primary/30 rounded-lg">
                  <h4 className="font-semibold text-white mb-2">Current Project</h4>
                  <p className="text-primary font-medium">{celebrity.currentProject.title}</p>
                  <p className="text-sm text-gray-400 capitalize">{celebrity.currentProject.type} • {celebrity.currentProject.status}</p>
                </div>
              ) : (
                <div className="text-center py-8 border border-gray-600 rounded-lg mb-6">
                  <p className="text-gray-400">No active projects</p>
                  <p className="text-sm text-gray-500">Available for new opportunities</p>
                </div>
              )}

              {/* Project History would go here */}
              <div className="text-center py-8">
                <p className="text-gray-400">Project history coming soon</p>
              </div>
            </div>
          </TabsContent>

          {/* Business Tab */}
          <TabsContent value="business">
            <div className="bg-dark-100 rounded-xl border border-gray-700 p-6">
              <h3 className="text-xl font-bold text-white mb-6 flex items-center">
                <Building className="w-6 h-6 mr-2 text-green-400" />
                Business Ventures
              </h3>
              
              {celebrity.businessVentures && celebrity.businessVentures.length > 0 ? (
                <div className="space-y-4">
                  {celebrity.businessVentures.map((venture) => (
                    <div key={venture.id} className="p-4 bg-dark-200 rounded-lg border border-gray-600">
                      <div className="flex items-center justify-between mb-3">
                        <h4 className="font-semibold text-white">{venture.name}</h4>
                        <Badge className={
                          venture.status === 'Active' ? 'bg-green-400/20 text-green-400' :
                          venture.status === 'Sold' ? 'bg-blue-400/20 text-blue-400' :
                          venture.status === 'Failed' ? 'bg-red-400/20 text-red-400' :
                          'bg-gray-600/20 text-gray-400'
                        }>
                          {venture.status}
                        </Badge>
                      </div>
                      <p className="text-sm text-gray-400 mb-3 capitalize">{venture.ventureType.replace('_', ' ')}</p>
                      <div className="grid grid-cols-3 gap-4 text-sm">
                        <div>
                          <span className="text-gray-400">Investment:</span>
                          <span className="text-white ml-2">{formatCurrency(venture.investmentAmount)}</span>
                        </div>
                        <div>
                          <span className="text-gray-400">Valuation:</span>
                          <span className="text-green-400 ml-2">{formatCurrency(venture.currentValuation)}</span>
                        </div>
                        <div>
                          <span className="text-gray-400">Equity:</span>
                          <span className="text-blue-400 ml-2">{venture.equityPercentage}%</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <Building className="w-16 h-16 text-gray-500 mx-auto mb-4" />
                  <p className="text-gray-400">No business ventures</p>
                  <p className="text-sm text-gray-500">Consider diversifying income streams</p>
                </div>
              )}
            </div>
          </TabsContent>

          {/* Personal Tab */}
          <TabsContent value="personal">
            <div className="bg-dark-100 rounded-xl border border-gray-700 p-6">
              <h3 className="text-xl font-bold text-white mb-6 flex items-center">
                <User className="w-6 h-6 mr-2 text-secondary" />
                Personal Information
              </h3>
              
              {celebrity.profile && (
                <div className="space-y-6">
                  {/* Biography */}
                  {celebrity.profile.familyBackground && (
                    <div>
                      <h4 className="font-semibold text-gray-300 mb-3">Background</h4>
                      <p className="text-gray-400 leading-relaxed">{celebrity.profile.familyBackground}</p>
                    </div>
                  )}

                  {/* Education */}
                  {celebrity.profile.education && (
                    <div>
                      <h4 className="font-semibold text-gray-300 mb-3">Education</h4>
                      <p className="text-gray-400">{celebrity.profile.education}</p>
                    </div>
                  )}

                  {/* Breakthrough */}
                  {celebrity.profile.breakthrough && (
                    <div>
                      <h4 className="font-semibold text-gray-300 mb-3">Career Breakthrough</h4>
                      <p className="text-gray-400 leading-relaxed">{celebrity.profile.breakthrough}</p>
                    </div>
                  )}

                  {/* Personal Quotes */}
                  {celebrity.profile.personalQuotes && celebrity.profile.personalQuotes.length > 0 && (
                    <div>
                      <h4 className="font-semibold text-gray-300 mb-3">Notable Quotes</h4>
                      <div className="space-y-3">
                        {celebrity.profile.personalQuotes.map((quote, index) => (
                          <div key={index} className="flex items-start space-x-3 p-3 bg-dark-200 rounded-lg">
                            <Quote className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                            <p className="text-gray-300 italic">"{quote}"</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Social Media */}
                  {celebrity.profile.socialMediaFollowers && (
                    <div>
                      <h4 className="font-semibold text-gray-300 mb-3">Social Media Presence</h4>
                      <div className="grid grid-cols-2 gap-4">
                        {Object.entries(celebrity.profile.socialMediaFollowers).map(([platform, followers]) => (
                          <div key={platform} className="flex items-center justify-between p-3 bg-dark-200 rounded-lg">
                            <span className="text-gray-400 capitalize">{platform}</span>
                            <span className="text-white font-medium">
                              {typeof followers === 'number' ? followers.toLocaleString() : followers}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
} 