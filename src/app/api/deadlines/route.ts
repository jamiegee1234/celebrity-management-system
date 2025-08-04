import { NextRequest, NextResponse } from "next/server";
import type { Deadline } from "@shared/schema";

export async function GET(request: NextRequest) {
  try {
    // Mock deadline data - replace with actual database queries
    const deadlines: Deadline[] = [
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
      },
      {
        id: "4",
        celebrityId: "1",
        projectId: "3",
        title: "Brand Deal Negotiation",
        description: "Finalize endorsement deal with major fashion brand",
        type: "contract_decision",
        priority: "Critical",
        dueDate: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000), // 1 day from now
        isCompleted: false,
        completedAt: null,
        createdAt: new Date()
      }
    ];

    return NextResponse.json(deadlines);
  } catch (error) {
    console.error("Error fetching deadlines:", error);
    return NextResponse.json(
      { error: "Failed to fetch deadlines" },
      { status: 500 }
    );
  }
} 