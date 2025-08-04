import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { CelebrityCard, CelebrityDetailProfile } from "@/components/CelebrityManagement";
import IndustryNews from "@/components/IndustryNews";
import UpcomingDeadlines from "@/components/UpcomingDeadlines";
import { 
  Users, 
  TrendingUp, 
  DollarSign, 
  AlertTriangle,
  Star,
  Building,
  Award,
  Calendar,
  Brain,
  Database
} from "lucide-react";
import type { Celebrity, DashboardStats } from "@shared/schema";

export default function CelebrityDashboard() {
  const [selectedCelebrityId, setSelectedCelebrityId] = useState<string | null>(null);

  const { data: celebrities = [], isLoading: celebritiesLoading } = useQuery<Celebrity[]>({
    queryKey: ["/api/celebrities"],
  });

  const { data: stats, isLoading: statsLoading } = useQuery<DashboardStats>({
    queryKey: ["/api/dashboard/stats"],
  });

  // Show celebrity profile when selected
  if (selectedCelebrityId) {
    return (
      <CelebrityDetailProfile 
        celebrityId={selectedCelebrityId}
        onClose={() => setSelectedCelebrityId(null)}
      />
    );
  }

  if (celebritiesLoading || statsLoading) {
    return (
      <div className="min-h-screen bg-dark-300 flex items-center justify-center">
        <div className="text-white text-xl">Loading dashboard...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-dark-300 text-white">
      {/* Professional Header */}
      <div className="bg-dark-100 border-b border-gray-700 px-6 py-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-white">Celebrity Management Agency</h1>
              <p className="text-gray-400 text-sm">Multi-Platform Talent Management • Film • Music • Sports • Digital Creators</p>
            </div>
            <div className="flex items-center space-x-4">
              <Link href="/entertainment-database">
                <Button variant="outline" size="sm" className="flex items-center gap-2">
                  <Database className="h-4 w-4" />
                  Entertainment Database
                </Button>
              </Link>
              <Link href="/ai-testing">
                <Button variant="outline" size="sm" className="flex items-center gap-2">
                  <Brain className="h-4 w-4" />
                  AI Testing
                </Button>
              </Link>
              <div className="text-right">
                <div className="text-sm text-gray-400">Agency Level</div>
                <div className="text-lg font-bold text-primary">{stats?.agencyLevel || 1}</div>
              </div>
              <div className="text-right">
                <div className="text-sm text-gray-400">Reputation</div>
                <div className="text-lg font-bold text-warning">{stats?.agencyReputation || 'Professional'}</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-6">
        {/* Stats Overview - Football Manager Style */}
        {stats && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <div className="bg-dark-100 p-4 rounded-lg border border-gray-700">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-success/20 rounded-lg">
                  <TrendingUp className="w-5 h-5 text-success" />
                </div>
                <div>
                  <div className="text-xs text-gray-400 uppercase tracking-wide">Revenue</div>
                  <div className="text-xl font-bold text-success">{stats.totalRevenue}</div>
                </div>
              </div>
            </div>

            <div className="bg-dark-100 p-4 rounded-lg border border-gray-700">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-primary/20 rounded-lg">
                  <Users className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <div className="text-xs text-gray-400 uppercase tracking-wide">Celebrities</div>
                  <div className="text-xl font-bold text-white">{stats.activeCelebrities}</div>
                </div>
              </div>
            </div>

            <div className="bg-dark-100 p-4 rounded-lg border border-gray-700">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-warning/20 rounded-lg">
                  <Star className="w-5 h-5 text-warning" />
                </div>
                <div>
                  <div className="text-xs text-gray-400 uppercase tracking-wide">Projects</div>
                  <div className="text-xl font-bold text-warning">{stats.activeProjects}</div>
                </div>
              </div>
            </div>

            <div className="bg-dark-100 p-4 rounded-lg border border-gray-700">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-destructive/20 rounded-lg">
                  <AlertTriangle className="w-5 h-5 text-destructive" />
                </div>
                <div>
                  <div className="text-xs text-gray-400 uppercase tracking-wide">Crises</div>
                  <div className="text-xl font-bold text-destructive">{stats.activeCrises}</div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Celebrity Roster - Main Content */}
          <div className="lg:col-span-2">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-white flex items-center">
                <Users className="w-6 h-6 mr-2 text-primary" />
                Celebrity Roster
              </h2>
              <Button 
                className="bg-primary text-primary-foreground hover:bg-primary/90"
                size="sm"
              >
                <Award className="w-4 h-4 mr-2" />
                Scout Talent
              </Button>
            </div>

            {celebrities.length > 0 ? (
              <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                {celebrities.map((celebrity) => (
                  <CelebrityCard 
                    key={celebrity.id} 
                    celebrity={celebrity}
                    onViewProfile={(id) => setSelectedCelebrityId(id)}
                  />
                ))}
              </div>
            ) : (
              <div className="bg-dark-100 p-12 rounded-lg border border-gray-700 text-center">
                <Users className="w-16 h-16 text-gray-500 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-white mb-2">No Celebrities Yet</h3>
                <p className="text-gray-400 mb-6">Start building your talent roster by scouting new celebrities</p>
                <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
                  <Award className="w-4 h-4 mr-2" />
                  Scout New Talent
                </Button>
              </div>
            )}
          </div>

          {/* Sidebar - Information Panels */}
          <div className="space-y-6">
            {/* Agency Overview */}
            <div className="bg-dark-100 rounded-lg border border-gray-700 p-6">
              <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
                <Building className="w-5 h-5 mr-2 text-secondary" />
                Agency Status
              </h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-400">Level</span>
                  <span className="text-white font-medium">{stats?.agencyLevel || 1}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Reputation</span>
                  <span className="text-warning font-medium">{stats?.agencyReputation || 'Professional'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Average Rating</span>
                  <span className="text-yellow-400 font-medium">{stats?.averageRating || 0}/10</span>
                </div>
              </div>
            </div>

            <IndustryNews />
            <UpcomingDeadlines />
          </div>
        </div>
      </div>
    </div>
  );
} 