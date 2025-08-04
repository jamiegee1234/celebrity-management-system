import React from 'react';
import { GameStats } from '@/types/game';
import Sidebar from './Sidebar';
import GameHeader from './GameHeader';

interface GameLayoutProps {
  children: React.ReactNode;
  gameStats?: GameStats;
  activeTab?: string;
  onTabChange?: (tab: string) => void;
  gameState?: any;
}

export default function GameLayout({ 
  children, 
  gameStats, 
  activeTab = "dashboard", 
  onTabChange,
  gameState 
}: GameLayoutProps) {
  return (
    <div className="flex h-screen bg-gradient-to-br from-gray-900 to-black">
      {/* Sidebar */}
      <Sidebar 
        gameStats={gameStats}
        activeTab={activeTab}
        onTabChange={onTabChange}
      />
      
      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <GameHeader gameState={gameState} />
        
        {/* Main Content */}
        <main className="flex-1 overflow-y-auto p-6">
          {children}
        </main>
      </div>
    </div>
  );
} 