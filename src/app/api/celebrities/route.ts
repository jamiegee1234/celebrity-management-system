import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { celebrities, celebrityProfiles, awards, careerMilestones, businessVentures } from "@shared/schema";

export async function GET(request: NextRequest) {
  try {
    // Get all celebrities with their related data
    const allCelebrities = await db.select().from(celebrities);
    
    // For now, return mock data until database is properly set up
    const mockCelebrities = [
      {
        id: "1",
        name: "Charli D'Amelio",
        industry: "tiktok",
        tier: "A-List",
        profileImageUrl: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400&h=400&fit=crop&crop=face",
        acting: 45,
        charisma: 88,
        socialMediaSavvy: 98,
        professionalism: 82,
        controversyResistance: 75,
        musicality: 85,
        athleticism: 90,
        businessAcumen: 78,
        creativity: 92,
        marketability: 95,
        publicReputation: 85,
        industryReputation: 88,
        mediaRelations: 86,
        monthlyEarnings: "2500000",
        totalNetWorth: "20000000",
        currentStatus: "Busy",
        isActive: true,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: "2",
        name: "Erling Haaland",
        industry: "sports",
        tier: "A-List",
        profileImageUrl: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=400&fit=crop&crop=face",
        acting: 35,
        charisma: 78,
        socialMediaSavvy: 85,
        professionalism: 95,
        controversyResistance: 88,
        musicality: 40,
        athleticism: 98,
        businessAcumen: 82,
        creativity: 75,
        marketability: 92,
        publicReputation: 90,
        industryReputation: 96,
        mediaRelations: 83,
        monthlyEarnings: "15000000",
        totalNetWorth: "80000000",
        currentStatus: "Busy",
        isActive: true,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: "3",
        name: "MrBeast",
        industry: "youtube",
        tier: "A-List",
        profileImageUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face",
        acting: 55,
        charisma: 90,
        socialMediaSavvy: 98,
        professionalism: 92,
        controversyResistance: 85,
        musicality: 45,
        athleticism: 60,
        businessAcumen: 95,
        creativity: 98,
        marketability: 96,
        publicReputation: 88,
        industryReputation: 94,
        mediaRelations: 89,
        monthlyEarnings: "12000000",
        totalNetWorth: "100000000",
        currentStatus: "Busy",
        isActive: true,
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ];

    return NextResponse.json(mockCelebrities);
  } catch (error) {
    console.error("Error fetching celebrities:", error);
    return NextResponse.json(
      { error: "Failed to fetch celebrities" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    const celebrity = await celebrityStorage.createCelebrity(body);
    
    return NextResponse.json({
      success: true,
      data: celebrity
    });
  } catch (error) {
    console.error('Error creating celebrity:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to create celebrity' },
      { status: 500 }
    );
  }
} 