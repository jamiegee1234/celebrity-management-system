import { NextRequest, NextResponse } from "next/server";
import type { DashboardStats } from "@shared/schema";

export async function GET(request: NextRequest) {
  try {
    // Mock dashboard stats - replace with actual database queries
    const stats: DashboardStats = {
      totalRevenue: "£45.2M",
      activeCelebrities: 3,
      activeProjects: 8,
      activeCrises: 1,
      averageRating: 8.7,
      agencyLevel: 3,
      agencyReputation: "Professional",
      agencyXP: 2450,
      agencyProgress: 75
    };

    return NextResponse.json(stats);
  } catch (error) {
    console.error("Error fetching dashboard stats:", error);
    return NextResponse.json(
      { error: "Failed to fetch dashboard stats" },
      { status: 500 }
    );
  }
} 