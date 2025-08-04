import React from 'react';
import { Clock, AlertCircle, Trophy, Users, Calendar, Target, DollarSign } from 'lucide-react';

export interface BoxingDeadline {
  id: string;
  title: string;
  type: 'fight_contract' | 'title_defense' | 'training_camp' | 'medical_check' | 'weigh_in' | 'press_conference' | 'sponsorship_deal' | 'contract_negotiation' | 'ranking_deadline' | 'venue_booking';
  priority: 'critical' | 'high' | 'medium' | 'low';
  dueDate: Date;
  fighterId?: string;
  fighterName?: string;
  description?: string;
  revenue?: number;
  status?: 'pending' | 'completed' | 'overdue' | 'cancelled';
}

interface BoxingDeadlinesProps {
  deadlines?: BoxingDeadline[];
  isLoading?: boolean;
  onDeadlineClick?: (deadline: BoxingDeadline) => void;
}

export default function BoxingDeadlines({ 
  deadlines = [], 
  isLoading = false, 
  onDeadlineClick 
}: BoxingDeadlinesProps) {
  const getPriorityColor = (priority: string) => {
    switch (priority.toLowerCase()) {
      case 'critical':
        return 'bg-red-500';
      case 'high':
        return 'bg-orange-500';
      case 'medium':
        return 'bg-blue-500';
      default:
        return 'bg-gray-500';
    }
  };

  const getPriorityBgColor = (priority: string) => {
    switch (priority.toLowerCase()) {
      case 'critical':
        return 'bg-red-500/5';
      case 'high':
        return 'bg-orange-500/5';
      case 'medium':
        return 'bg-blue-500/5';
      default:
        return 'bg-gray-600/5';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'fight_contract':
        return <Target className="w-4 h-4" />;
      case 'title_defense':
        return <Trophy className="w-4 h-4" />;
      case 'training_camp':
        return <Users className="w-4 h-4" />;
      case 'medical_check':
        return <AlertCircle className="w-4 h-4" />;
      case 'weigh_in':
        return <Target className="w-4 h-4" />;
      case 'press_conference':
        return <Calendar className="w-4 h-4" />;
      case 'sponsorship_deal':
        return <DollarSign className="w-4 h-4" />;
      default:
        return <Clock className="w-4 h-4" />;
    }
  };

  const formatTimeLeft = (dueDate: Date) => {
    const now = new Date();
    const due = new Date(dueDate);
    const diffInDays = Math.ceil((due.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
    
    if (diffInDays < 0) return 'Overdue';
    if (diffInDays === 0) return 'Today';
    if (diffInDays === 1) return '1 day';
    if (diffInDays < 7) return `${diffInDays} days`;
    if (diffInDays < 30) return `${Math.floor(diffInDays / 7)} week${Math.floor(diffInDays / 7) > 1 ? 's' : ''}`;
    return `${Math.floor(diffInDays / 30)} month${Math.floor(diffInDays / 30) > 1 ? 's' : ''}`;
  };

  const getTimeLeftColor = (dueDate: Date) => {
    const now = new Date();
    const due = new Date(dueDate);
    const diffInDays = Math.ceil((due.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
    
    if (diffInDays < 0) return 'text-red-500';
    if (diffInDays <= 3) return 'text-red-500';
    if (diffInDays <= 7) return 'text-orange-500';
    return 'text-blue-500';
  };

  if (isLoading) {
    return (
      <div className="bg-gray-800 rounded-xl border border-gray-700">
        <div className="p-4 border-b border-gray-700">
          <h3 className="text-lg font-bold text-white flex items-center">
            <Clock className="mr-2 text-orange-500" />
            Boxing Deadlines
          </h3>
        </div>
        <div className="p-4">
          <div className="text-center text-gray-400">Loading deadlines...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-800 rounded-xl border border-gray-700">
      <div className="p-4 border-b border-gray-700">
        <h3 className="text-lg font-bold text-white flex items-center">
          <Clock className="mr-2 text-orange-500" />
          Boxing Deadlines
        </h3>
      </div>
      <div className="p-4 space-y-3">
        {deadlines.length === 0 ? (
          <div className="text-center py-8">
            <Clock className="w-12 h-12 text-gray-500 mx-auto mb-3" />
            <p className="text-gray-400">No upcoming deadlines</p>
            <p className="text-sm text-gray-500">All fights scheduled!</p>
          </div>
        ) : (
          <div className="space-y-3">
            {deadlines.map((deadline) => (
              <div
                key={deadline.id}
                onClick={() => onDeadlineClick?.(deadline)}
                className={`flex items-center justify-between p-3 ${getPriorityBgColor(deadline.priority)} border border-gray-600 rounded-lg cursor-pointer hover:bg-gray-700/50 transition-colors`}
              >
                <div className="flex items-center space-x-3">
                  <div className={`w-3 h-3 ${getPriorityColor(deadline.priority)} rounded-full`} />
                  <div className="flex items-center space-x-2">
                    {getTypeIcon(deadline.type)}
                    <div>
                      <div className="text-sm font-medium text-white">{deadline.title}</div>
                      <div className="text-xs text-gray-400">
                        {deadline.type.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                        {deadline.fighterName && ` • ${deadline.fighterName}`}
                      </div>
                      {deadline.revenue && (
                        <div className="text-xs text-green-400">
                          £{deadline.revenue.toLocaleString()}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className={`text-xs font-medium ${getTimeLeftColor(deadline.dueDate)}`}>
                    {formatTimeLeft(deadline.dueDate)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
} 