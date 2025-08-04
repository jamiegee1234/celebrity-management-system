import { NextRequest, NextResponse } from 'next/server';
import { celebrityStorage } from '@/lib/celebrity-storage';

export async function GET(request: NextRequest) {
  try {
    const stats = await celebrityStorage.getDashboardStats();
    
    return NextResponse.json({
      success: true,
      data: stats
    });
  } catch (error) {
    console.error('Error fetching celebrity stats:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch celebrity stats' },
      { status: 500 }
    );
  }
} 