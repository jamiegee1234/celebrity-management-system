import { useQuery } from "@tanstack/react-query";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  Calendar, 
  Clock, 
  AlertTriangle,
  CheckCircle,
  Award,
  Film,
  Music,
  Star
} from "lucide-react";
import type { Deadline } from "@shared/schema";

export default function UpcomingDeadlines() {
  const { data: deadlines = [], isLoading } = useQuery<Deadline[]>({
    queryKey: ["/api/deadlines"],
    queryFn: async () => {
      // Mock data for now - replace with actual API call
      return [
        {
          id: "1",
          celebrityId: "1",
          projectId: null,
          title: "Contract Renewal - Charli D'Amelio",
          description: "TikTok star's management contract expires",
          type: "contract_decision",
          priority: "High",
          dueDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000), // 3 days from now
          isCompleted: false,
          completedAt: null,
          createdAt: new Date()
        },
        {
          id: "2",
          celebrityId: "2",
          projectId: "1",
          title: "Award Submission Deadline",
          description: "Submit Erling Haaland for Sports Personality of the Year",
          type: "award_submission",
          priority: "Medium",
          dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days from now
          isCompleted: false,
          completedAt: null,
          createdAt: new Date()
        },
        {
          id: "3",
          celebrityId: "3",
          projectId: "2",
          title: "Press Tour - MrBeast Documentary",
          description: "Begin promotional tour for upcoming documentary release",
          type: "press_tour",
          priority: "Normal",
          dueDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000), // 14 days from now
          isCompleted: false,
          completedAt: null,
          createdAt: new Date()
        }
      ];
    }
  });

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'Critical':
        return 'bg-red-500/20 text-red-400 border-red-500/30';
      case 'High':
        return 'bg-orange-500/20 text-orange-400 border-orange-500/30';
      case 'Medium':
        return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
      case 'Low':
        return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
      default:
        return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'contract_decision':
        return Award;
      case 'award_submission':
        return Star;
      case 'press_tour':
        return Film;
      case 'production_start':
        return Music;
      default:
        return Calendar;
    }
  };

  const getDaysUntil = (dueDate: Date) => {
    const now = new Date();
    const diffTime = dueDate.getTime() - now.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays < 0) return 'Overdue';
    if (diffDays === 0) return 'Today';
    if (diffDays === 1) return 'Tomorrow';
    return `${diffDays} days`;
  };

  const getUrgencyColor = (dueDate: Date) => {
    const now = new Date();
    const diffTime = dueDate.getTime() - now.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays < 0) return 'text-red-400';
    if (diffDays <= 1) return 'text-orange-400';
    if (diffDays <= 3) return 'text-yellow-400';
    return 'text-gray-400';
  };

  if (isLoading) {
    return (
      <div className="bg-dark-100 rounded-lg border border-gray-700 p-6">
        <div className="animate-pulse">
          <div className="h-6 bg-gray-700 rounded mb-4"></div>
          <div className="space-y-3">
            <div className="h-4 bg-gray-700 rounded"></div>
            <div className="h-4 bg-gray-700 rounded w-3/4"></div>
            <div className="h-4 bg-gray-700 rounded w-1/2"></div>
          </div>
        </div>
      </div>
    );
  }

  const upcomingDeadlines = deadlines
    .filter(d => !d.isCompleted)
    .sort((a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime())
    .slice(0, 5);

  return (
    <div className="bg-dark-100 rounded-lg border border-gray-700 p-6">
      <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
        <Calendar className="w-5 h-5 mr-2 text-warning" />
        Upcoming Deadlines
      </h3>
      
      {upcomingDeadlines.length > 0 ? (
        <div className="space-y-3">
          {upcomingDeadlines.map((deadline) => {
            const TypeIcon = getTypeIcon(deadline.type);
            const daysUntil = getDaysUntil(new Date(deadline.dueDate));
            const urgencyColor = getUrgencyColor(new Date(deadline.dueDate));
            
            return (
              <div key={deadline.id} className="border border-gray-600 rounded-lg p-3 hover:border-gray-500 transition-colors">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center space-x-2">
                    <TypeIcon className="w-4 h-4 text-gray-400" />
                    <Badge className={`text-xs ${getPriorityColor(deadline.priority)}`}>
                      {deadline.priority}
                    </Badge>
                  </div>
                  <span className={`text-xs font-medium ${urgencyColor}`}>
                    {daysUntil}
                  </span>
                </div>
                
                <h4 className="font-medium text-white mb-1 line-clamp-1">
                  {deadline.title}
                </h4>
                
                {deadline.description && (
                  <p className="text-sm text-gray-400 line-clamp-2 mb-2">
                    {deadline.description}
                  </p>
                )}
                
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-500 capitalize">
                    {deadline.type.replace('_', ' ')}
                  </span>
                  <Button 
                    size="sm" 
                    variant="ghost" 
                    className="h-6 px-2 text-xs"
                  >
                    <CheckCircle className="w-3 h-3 mr-1" />
                    Complete
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="text-center py-8">
          <Calendar className="w-12 h-12 text-gray-500 mx-auto mb-3" />
          <p className="text-gray-400 text-sm">No upcoming deadlines</p>
          <p className="text-gray-500 text-xs">All tasks are up to date</p>
        </div>
      )}
      
      {deadlines.length > 5 && (
        <div className="mt-4 pt-4 border-t border-gray-600">
          <button className="text-sm text-primary hover:text-primary/80 transition-colors">
            View All Deadlines ({deadlines.length})
          </button>
        </div>
      )}
    </div>
  );
} 