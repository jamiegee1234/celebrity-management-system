import { useState, useEffect } from 'react';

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

export function useBoxingDeadlines() {
  const [deadlines, setDeadlines] = useState<BoxingDeadline[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Generate mock deadlines for demonstration
    const mockDeadlines: BoxingDeadline[] = [
      {
        id: '1',
        title: 'Joshua vs Fury Contract Signing',
        type: 'fight_contract',
        priority: 'critical',
        dueDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000), // 2 days
        fighterName: 'Anthony Joshua',
        revenue: 5000000,
        status: 'pending'
      },
      {
        id: '2',
        title: 'Heavyweight Title Defense',
        type: 'title_defense',
        priority: 'high',
        dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days
        fighterName: 'Tyson Fury',
        revenue: 3000000,
        status: 'pending'
      },
      {
        id: '3',
        title: 'Medical Check - Joshua',
        type: 'medical_check',
        priority: 'high',
        dueDate: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000), // 1 day
        fighterName: 'Anthony Joshua',
        status: 'pending'
      },
      {
        id: '4',
        title: 'Weigh-in Ceremony',
        type: 'weigh_in',
        priority: 'medium',
        dueDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000), // 3 days
        fighterName: 'Tyson Fury',
        status: 'pending'
      },
      {
        id: '5',
        title: 'Press Conference - Main Event',
        type: 'press_conference',
        priority: 'medium',
        dueDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000), // 5 days
        status: 'pending'
      },
      {
        id: '6',
        title: 'Sponsorship Deal - Nike',
        type: 'sponsorship_deal',
        priority: 'low',
        dueDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000), // 14 days
        revenue: 1000000,
        status: 'pending'
      },
      {
        id: '7',
        title: 'Venue Booking - Wembley',
        type: 'venue_booking',
        priority: 'high',
        dueDate: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000), // 4 days
        status: 'pending'
      },
      {
        id: '8',
        title: 'Training Camp Start',
        type: 'training_camp',
        priority: 'medium',
        dueDate: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000), // 10 days
        fighterName: 'Anthony Joshua',
        status: 'pending'
      }
    ];

    setDeadlines(mockDeadlines);
    setIsLoading(false);
  }, []);

  const addDeadline = (deadline: Omit<BoxingDeadline, 'id'>) => {
    const newDeadline: BoxingDeadline = {
      ...deadline,
      id: Date.now().toString()
    };
    setDeadlines(prev => [...prev, newDeadline]);
  };

  const updateDeadline = (id: string, updates: Partial<BoxingDeadline>) => {
    setDeadlines(prev => prev.map(d => d.id === id ? { ...d, ...updates } : d));
  };

  const deleteDeadline = (id: string) => {
    setDeadlines(prev => prev.filter(d => d.id !== id));
  };

  const getOverdueDeadlines = () => {
    const now = new Date();
    return deadlines.filter(d => new Date(d.dueDate) < now);
  };

  const getUpcomingDeadlines = () => {
    const now = new Date();
    return deadlines.filter(d => new Date(d.dueDate) >= now);
  };

  return {
    deadlines,
    isLoading,
    addDeadline,
    updateDeadline,
    deleteDeadline,
    getOverdueDeadlines,
    getUpcomingDeadlines
  };
} 