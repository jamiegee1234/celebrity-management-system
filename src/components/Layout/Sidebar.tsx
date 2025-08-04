import { 
  BarChart3, 
  DollarSign, 
  Trophy, 
  Newspaper, 
  Star, 
  TriangleAlert, 
  TrendingUp, 
  Users,
  Target,
  Zap,
  Crown,
  Calendar,
  Settings
} from "lucide-react";
import { GameStats } from "@/types/game";

interface SidebarProps {
  gameStats?: GameStats;
  activeTab?: string;
  onTabChange?: (tab: string) => void;
}

export default function Sidebar({ gameStats, activeTab = "dashboard", onTabChange }: SidebarProps) {
  const navItems = [
    { id: "dashboard", icon: BarChart3, label: "Dashboard", active: activeTab === "dashboard" },
    { id: "fighters", icon: Users, label: "Fighters", active: activeTab === "fighters" },
    { id: "business", icon: DollarSign, label: "Business", active: activeTab === "business" },
    { id: "events", icon: Calendar, label: "Events", active: activeTab === "events" },
    { id: "rankings", icon: TrendingUp, label: "Rankings", active: activeTab === "rankings" },
    { id: "titles", icon: Crown, label: "Titles", active: activeTab === "titles" },
    { id: "press", icon: Newspaper, label: "Press & Media", active: activeTab === "press" },
    { id: "analytics", icon: Target, label: "Analytics", active: activeTab === "analytics" },
    { id: "health", icon: Zap, label: "Health Monitor", active: activeTab === "health" },
    { id: "tournament", icon: Trophy, label: "Tournaments", active: activeTab === "tournament" },
    { id: "settings", icon: Settings, label: "Settings", active: activeTab === "settings" },
  ];

  const handleTabClick = (tabId: string) => {
    if (onTabChange) {
      onTabChange(tabId);
    }
  };

  return (
    <div className="w-64 bg-gray-900 border-r border-gray-700 flex flex-col h-screen">
      {/* Logo Section */}
      <div className="p-6 border-b border-gray-700">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-r from-red-600 to-red-800 rounded-lg flex items-center justify-center">
            <Star className="text-white text-lg" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-white">Glory</h1>
            <p className="text-sm text-gray-400">Boxing Manager</p>
          </div>
        </div>
      </div>

      {/* Navigation Menu */}
      <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => handleTabClick(item.id)}
            className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors ${
              item.active
                ? "bg-red-600/10 text-red-400 border border-red-600/20"
                : "text-gray-300 hover:bg-gray-800 hover:text-white"
            }`}
          >
            <item.icon className="w-5 h-5" />
            <span className="font-medium">{item.label}</span>
          </button>
        ))}
      </nav>

      {/* Game Stats */}
      <div className="p-4 border-t border-gray-700">
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-400">Total Revenue</span>
            <span className="text-green-400 font-semibold">
              £{gameStats?.totalRevenue?.toLocaleString() || 0}
            </span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-400">Fighters</span>
            <span className="text-blue-400 font-semibold">{gameStats?.totalFighters || 0}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-400">Champions</span>
            <span className="text-yellow-400 font-semibold">{gameStats?.champions || 0}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-400">Available</span>
            <span className="text-green-400 font-semibold">{gameStats?.availableFighters || 0}</span>
          </div>
        </div>
      </div>
    </div>
  );
} 