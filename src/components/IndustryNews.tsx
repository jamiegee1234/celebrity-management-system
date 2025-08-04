import { useQuery } from "@tanstack/react-query";
import { Badge } from "@/components/ui/badge";
import { 
  Newspaper, 
  TrendingUp, 
  AlertTriangle,
  Star,
  Calendar
} from "lucide-react";
import type { News } from "@shared/schema";

export default function IndustryNews() {
  const { data: news = [], isLoading } = useQuery<News[]>({
    queryKey: ["/api/news"],
    queryFn: async () => {
      // Mock data for now - replace with actual API call
      return [
        {
          id: "1",
          title: "Streaming Wars Heat Up as Platforms Compete for A-List Talent",
          content: "Major streaming platforms are offering unprecedented deals to secure top-tier celebrity content and exclusive partnerships.",
          source: "Entertainment Weekly",
          category: "industry",
          priority: "High",
          publishedAt: new Date(),
          createdAt: new Date()
        },
        {
          id: "2",
          title: "Social Media Influence Drives New Celebrity Endorsement Trends",
          content: "Brands are shifting marketing budgets toward celebrity social media partnerships as traditional advertising loses effectiveness.",
          source: "Hollywood Reporter",
          category: "industry",
          priority: "Normal",
          publishedAt: new Date(),
          createdAt: new Date()
        },
        {
          id: "3",
          title: "Award Season Campaigns Begin Early as Competition Intensifies",
          content: "Studios and distributors are launching Oscar and Emmy campaigns months earlier than usual to secure nominations.",
          source: "Variety",
          category: "industry",
          priority: "Normal",
          publishedAt: new Date(),
          createdAt: new Date()
        }
      ];
    }
  });

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'Breaking':
        return 'bg-red-500/20 text-red-400 border-red-500/30';
      case 'High':
        return 'bg-orange-500/20 text-orange-400 border-orange-500/30';
      case 'Normal':
        return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
      default:
        return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'industry':
        return TrendingUp;
      case 'celebrity':
        return Star;
      case 'crisis':
        return AlertTriangle;
      default:
        return Newspaper;
    }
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

  return (
    <div className="bg-dark-100 rounded-lg border border-gray-700 p-6">
      <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
        <Newspaper className="w-5 h-5 mr-2 text-primary" />
        Industry News
      </h3>
      
      <div className="space-y-4">
        {news.slice(0, 3).map((item) => {
          const CategoryIcon = getCategoryIcon(item.category);
          
          return (
            <div key={item.id} className="border border-gray-600 rounded-lg p-4 hover:border-gray-500 transition-colors">
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center space-x-2">
                  <CategoryIcon className="w-4 h-4 text-gray-400" />
                  <Badge className={`text-xs ${getPriorityColor(item.priority)}`}>
                    {item.priority}
                  </Badge>
                </div>
                <span className="text-xs text-gray-500">
                  {new Date(item.publishedAt).toLocaleDateString()}
                </span>
              </div>
              
              <h4 className="font-medium text-white mb-2 line-clamp-2">
                {item.title}
              </h4>
              
              <p className="text-sm text-gray-400 line-clamp-3 mb-3">
                {item.content}
              </p>
              
              <div className="flex items-center justify-between text-xs">
                <span className="text-gray-500">{item.source}</span>
                <span className="text-gray-400 capitalize">{item.category}</span>
              </div>
            </div>
          );
        })}
      </div>
      
      {news.length > 3 && (
        <div className="mt-4 pt-4 border-t border-gray-600">
          <button className="text-sm text-primary hover:text-primary/80 transition-colors">
            View All News ({news.length})
          </button>
        </div>
      )}
    </div>
  );
} 