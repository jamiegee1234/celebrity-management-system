import React from 'react';
import { DollarSign, TrendingUp, Calendar } from 'lucide-react';
import { GameState } from '@/lib/supabase';

interface GameHeaderProps {
  gameState?: GameState | null;
}

export default function GameHeader({ gameState }: GameHeaderProps) {
  return (
    <header className="bg-gray-800 border-b border-gray-700 px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center">
          <h1 className="text-xl font-bold text-white">Glory Boxing Manager</h1>
        </div>
        {gameState && (
          <div className="flex items-center space-x-6 text-white">
            <div className="flex items-center space-x-2">
              <DollarSign className="w-5 h-5 text-green-400" />
              <span className="font-semibold">£{gameState.total_money.toLocaleString()}</span>
            </div>
            <div className="flex items-center space-x-2">
              <TrendingUp className="w-5 h-5 text-blue-400" />
              <span className="font-semibold">Rep: {gameState.reputation}</span>
            </div>
            <div className="flex items-center space-x-2">
              <Calendar className="w-5 h-5 text-purple-400" />
              <span className="font-semibold">Week {gameState.game_week}</span>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
