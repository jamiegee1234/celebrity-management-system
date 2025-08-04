import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { 
  User, 
  TrendingUp, 
  DollarSign, 
  Star, 
  Award,
  Film,
  Music,
  Zap,
  Building,
  Eye,
  Video,
  Smartphone,
  Gamepad2,
  Users
} from "lucide-react";
import type { Celebrity } from "@shared/schema";

interface CelebrityCardProps {
  celebrity: Celebrity;
  onViewProfile: (celebrityId: string) => void;
}

export default function CelebrityCard({ celebrity, onViewProfile }: CelebrityCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  const getIndustryIcon = (industry: string) => {
    switch (industry) {
      case 'acting': return Film;
      case 'music': return Music;
      case 'sports': return Zap;
      case 'business': return Building;
      case 'youtube': return Video;
      case 'tiktok': return Smartphone;
      case 'gaming': return Gamepad2;
      case 'influencer': return Users;
      case 'content_creator': return Video;
      case 'streamer': return Eye;
      case 'social_media': return Users;
      default: return User;
    }
  };

  const IndustryIcon = getIndustryIcon(celebrity.industry);

  const getAttributeColor = (value: number) => {
    if (value >= 90) return "text-yellow-400";
    if (value >= 80) return "text-green-400";
    if (value >= 70) return "text-blue-400";
    if (value >= 60) return "text-orange-400";
    return "text-gray-400";
  };

  const getTierColor = (tier: string) => {
    switch (tier) {
      case 'A-List': return 'bg-yellow-400/20 text-yellow-400 border-yellow-400/30';
      case 'B-List': return 'bg-green-400/20 text-green-400 border-green-400/30';
      case 'C-List': return 'bg-blue-400/20 text-blue-400 border-blue-400/30';
      case 'Rising Star': return 'bg-purple-400/20 text-purple-400 border-purple-400/30';
      default: return 'bg-gray-400/20 text-gray-400 border-gray-400/30';
    }
  };

  const formatCurrency = (amount: string | number) => {
    const num = typeof amount === 'string' ? parseFloat(amount) : amount;
    if (num >= 1000000) return `£${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `£${(num / 1000).toFixed(0)}K`;
    return `£${num.toFixed(0)}`;
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Busy': return 'text-red-400';
      case 'Available': return 'text-green-400';
      case 'In Negotiation': return 'text-yellow-400';
      default: return 'text-gray-400';
    }
  };

  return (
    <div 
      className={`
        bg-dark-100 border border-gray-700 rounded-lg p-6 transition-all duration-300 cursor-pointer
        ${isHovered ? 'border-primary/50 shadow-lg shadow-primary/10 bg-dark-100/80' : ''}
      `}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => onViewProfile(celebrity.id)}
    >
      {/* Header with photo and basic info */}
      <div className="flex items-start space-x-4 mb-4">
        {/* Profile Photo */}
        <div className="w-20 h-20 rounded-lg border border-primary/30 overflow-hidden bg-gradient-to-br from-primary to-secondary flex-shrink-0">
          {celebrity.profileImageUrl ? (
            <img 
              src={celebrity.profileImageUrl} 
              alt={celebrity.name}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <User className="w-8 h-8 text-white" />
            </div>
          )}
        </div>

        {/* Basic Info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-lg font-bold text-white truncate">{celebrity.name}</h3>
            <div className="flex items-center space-x-1">
              <IndustryIcon className="w-4 h-4 text-primary" />
            </div>
          </div>
          
          <div className="flex items-center space-x-2 mb-3">
            <Badge className={`text-xs ${getTierColor(celebrity.tier || 'Rising Star')}`}>
              {celebrity.tier || 'Rising Star'}
            </Badge>
            <span className={`text-sm font-medium ${getStatusColor(celebrity.currentStatus || 'Available')}`}>
              {celebrity.currentStatus || 'Available'}
            </span>
          </div>

          {/* Financial Info */}
          <div className="grid grid-cols-2 gap-3 text-sm">
            <div>
              <div className="text-gray-400 text-xs">Monthly Earnings</div>
              <div className="text-green-400 font-semibold">
                {formatCurrency(celebrity.monthlyEarnings || 0)}
              </div>
            </div>
            <div>
              <div className="text-gray-400 text-xs">Net Worth</div>
              <div className="text-white font-semibold">
                {formatCurrency(celebrity.totalNetWorth || 0)}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Key Attributes */}
      <div className="space-y-3 mb-4">
        <div className="grid grid-cols-2 gap-4 text-sm">
          {/* Left column */}
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-gray-300">Acting</span>
              <span className={`font-medium ${getAttributeColor(celebrity.acting || 0)}`}>
                {celebrity.acting || 0}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-300">Charisma</span>
              <span className={`font-medium ${getAttributeColor(celebrity.charisma || 0)}`}>
                {celebrity.charisma || 0}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-300">Professionalism</span>
              <span className={`font-medium ${getAttributeColor(celebrity.professionalism || 0)}`}>
                {celebrity.professionalism || 0}
              </span>
            </div>
          </div>
          
          {/* Right column */}
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-gray-300">Marketability</span>
              <span className={`font-medium ${getAttributeColor(celebrity.marketability || 0)}`}>
                {celebrity.marketability || 0}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-300">Social Media</span>
              <span className={`font-medium ${getAttributeColor(celebrity.socialMediaSavvy || 0)}`}>
                {celebrity.socialMediaSavvy || 0}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-300">Business Acumen</span>
              <span className={`font-medium ${getAttributeColor(celebrity.businessAcumen || 0)}`}>
                {celebrity.businessAcumen || 0}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Reputation bars */}
      <div className="space-y-2 mb-4">
        <div className="flex items-center justify-between text-xs">
          <span className="text-gray-400">Public Reputation</span>
          <span className="text-green-400 font-medium">{celebrity.publicReputation || 0}</span>
        </div>
        <Progress value={celebrity.publicReputation || 0} className="h-1.5" />
        
        <div className="flex items-center justify-between text-xs">
          <span className="text-gray-400">Industry Standing</span>
          <span className="text-blue-400 font-medium">{celebrity.industryReputation || 0}</span>
        </div>
        <Progress value={celebrity.industryReputation || 0} className="h-1.5" />
      </div>

      {/* Action Buttons */}
      <div className="flex space-x-2">
        <Button 
          variant="outline" 
          size="sm" 
          className="flex-1 bg-transparent border-primary/30 text-primary hover:bg-primary/10"
          onClick={(e) => {
            e.stopPropagation();
            onViewProfile(celebrity.id);
          }}
        >
          <Eye className="w-4 h-4 mr-2" />
          View Profile
        </Button>
        <Button 
          variant="outline" 
          size="sm" 
          className="bg-transparent border-gray-600 text-gray-300 hover:bg-gray-700"
          onClick={(e) => {
            e.stopPropagation();
            // Handle manage action
          }}
        >
          <TrendingUp className="w-4 h-4 mr-2" />
          Manage
        </Button>
      </div>

      {/* Hover overlay effect */}
      {isHovered && (
        <div className="absolute inset-0 bg-primary/5 rounded-lg pointer-events-none" />
      )}
    </div>
  );
} 