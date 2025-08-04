'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Progress } from '@/components/ui/progress';
import { 
  Users, 
  TrendingUp, 
  AlertTriangle, 
  Calendar,
  DollarSign,
  Star
} from 'lucide-react';

interface Celebrity {
  id: string;
  name: string;
  industry: string;
  tier: string;
  profileImageUrl?: string;
  acting: number;
  charisma: number;
  socialMediaSavvy: number;
  professionalism: number;
  controversyResistance: number;
  musicality: number;
  athleticism: number;
  businessAcumen: number;
  creativity: number;
  marketability: number;
  publicReputation: number;
  industryReputation: number;
  mediaRelations: number;
  monthlyEarnings: string;
  totalNetWorth: string;
  currentStatus: string;
  isActive: boolean;
}

interface DashboardStats {
  totalRevenue: string;
  activeCelebrities: number;
  activeProjects: number;
  activeCrises: number;
  averageRating: number;
  agencyLevel: number;
  agencyReputation: string;
  agencyXP: number;
  agencyProgress: number;
}

export default function CelebrityDashboard() {
  const [celebrities, setCelebrities] = useState<Celebrity[]>([]);
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCelebrities();
    fetchStats();
  }, []);

  const fetchCelebrities = async () => {
    try {
      const response = await fetch('/api/celebrities?limit=10');
      const data = await response.json();
      if (data.success) {
        setCelebrities(data.data);
      }
    } catch (error) {
      console.error('Error fetching celebrities:', error);
    }
  };

  const fetchStats = async () => {
    try {
      const response = await fetch('/api/celebrities/stats');
      const data = await response.json();
      if (data.success) {
        setStats(data.data);
      }
    } catch (error) {
      console.error('Error fetching stats:', error);
    } finally {
      setLoading(false);
    }
  };

  const getIndustryColor = (industry: string) => {
    const colors: Record<string, string> = {
      acting: 'bg-blue-100 text-blue-800',
      music: 'bg-purple-100 text-purple-800',
      sports: 'bg-green-100 text-green-800',
      social_media: 'bg-pink-100 text-pink-800',
      business: 'bg-gray-100 text-gray-800'
    };
    return colors[industry] || 'bg-gray-100 text-gray-800';
  };

  const getTierColor = (tier: string) => {
    const colors: Record<string, string> = {
      'A-List': 'bg-yellow-100 text-yellow-800',
      'B-List': 'bg-orange-100 text-orange-800',
      'C-List': 'bg-blue-100 text-blue-800',
      'D-List': 'bg-gray-100 text-gray-800'
    };
    return colors[tier] || 'bg-gray-100 text-gray-800';
  };

  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      'Available': 'bg-green-100 text-green-800',
      'Busy': 'bg-yellow-100 text-yellow-800',
      'Crisis': 'bg-red-100 text-red-800',
      'Negotiating': 'bg-blue-100 text-blue-800'
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-gray-900"></div>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Celebrity Management Dashboard</h1>
          <p className="text-gray-600">Manage your celebrity roster and track performance</p>
        </div>
        <Button>Add New Celebrity</Button>
      </div>

      {/* Stats Cards */}
      {stats && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">${stats.totalRevenue}</div>
              <p className="text-xs text-muted-foreground">+20.1% from last month</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Celebrities</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.activeCelebrities}</div>
              <p className="text-xs text-muted-foreground">+2 new this month</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Projects</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.activeProjects}</div>
              <p className="text-xs text-muted-foreground">+5% from last month</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Crises</CardTitle>
              <AlertTriangle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.activeCrises}</div>
              <p className="text-xs text-muted-foreground">-2 from last week</p>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Celebrities Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {celebrities.map((celebrity) => (
          <Card key={celebrity.id} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-center space-x-4">
                <Avatar className="h-12 w-12">
                  <AvatarImage src={celebrity.profileImageUrl} />
                  <AvatarFallback>{celebrity.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <CardTitle className="text-lg">{celebrity.name}</CardTitle>
                  <div className="flex space-x-2 mt-2">
                    <Badge className={getIndustryColor(celebrity.industry)}>
                      {celebrity.industry}
                    </Badge>
                    <Badge className={getTierColor(celebrity.tier)}>
                      {celebrity.tier}
                    </Badge>
                    <Badge className={getStatusColor(celebrity.currentStatus)}>
                      {celebrity.currentStatus}
                    </Badge>
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {/* Key Stats */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-600">Monthly Earnings</p>
                    <p className="font-semibold">${celebrity.monthlyEarnings}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Net Worth</p>
                    <p className="font-semibold">${celebrity.totalNetWorth}</p>
                  </div>
                </div>

                {/* Key Attributes */}
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Charisma</span>
                    <span>{celebrity.charisma}/100</span>
                  </div>
                  <Progress value={celebrity.charisma} className="h-2" />
                  
                  <div className="flex justify-between text-sm">
                    <span>Marketability</span>
                    <span>{celebrity.marketability}/100</span>
                  </div>
                  <Progress value={celebrity.marketability} className="h-2" />
                  
                  <div className="flex justify-between text-sm">
                    <span>Public Reputation</span>
                    <span>{celebrity.publicReputation}/100</span>
                  </div>
                  <Progress value={celebrity.publicReputation} className="h-2" />
                </div>

                {/* Action Buttons */}
                <div className="flex space-x-2 pt-2">
                  <Button size="sm" variant="outline">View Details</Button>
                  <Button size="sm" variant="outline">Manage</Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Empty State */}
      {celebrities.length === 0 && (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <Users className="h-12 w-12 text-gray-400 mb-4" />
            <h3 className="text-lg font-semibold mb-2">No Celebrities Found</h3>
            <p className="text-gray-600 mb-4">Start by adding your first celebrity to the roster</p>
            <Button>Add First Celebrity</Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
} 