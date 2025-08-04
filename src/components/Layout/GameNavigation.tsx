import Link from "next/link";
import { Button } from "@/components/ui/button";
import { 
  Home, 
  Users, 
  Trophy, 
  Calendar, 
  Settings,
  Star,
  TrendingUp,
  Building
} from "lucide-react";

export default function GameNavigation() {
  const navigationItems = [
    {
      href: "/",
      label: "Boxing Manager",
      icon: Home,
      description: "Main boxing management interface"
    },
    {
      href: "/celebrity-dashboard",
      label: "Celebrity Agency",
      icon: Star,
      description: "Celebrity management and entertainment"
    },
    {
      href: "/entertainment-database",
      label: "Entertainment DB",
      icon: Building,
      description: "Entertainment industry database"
    },
    {
      href: "/ai-testing",
      label: "AI Testing",
      icon: TrendingUp,
      description: "AI integration testing"
    }
  ];

  return (
    <nav className="bg-dark-100 border-b border-gray-700 px-6 py-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-8">
            {navigationItems.map((item) => {
              const Icon = item.icon;
              return (
                <Link key={item.href} href={item.href}>
                  <Button 
                    variant="ghost" 
                    className="flex items-center space-x-2 text-gray-300 hover:text-white hover:bg-gray-700"
                  >
                    <Icon className="w-4 h-4" />
                    <span>{item.label}</span>
                  </Button>
                </Link>
              );
            })}
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="text-right">
              <div className="text-sm text-gray-400">Game Mode</div>
              <div className="text-lg font-bold text-primary">Glory Boxing + Entertainment</div>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
