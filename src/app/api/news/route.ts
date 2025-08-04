import { NextRequest, NextResponse } from "next/server";
import type { News } from "@shared/schema";

export async function GET(request: NextRequest) {
  try {
    // Mock news data - replace with actual database queries
    const news: News[] = [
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
      },
      {
        id: "4",
        title: "Digital Creators Revolutionize Traditional Media Landscape",
        content: "YouTube and TikTok stars are increasingly crossing over into traditional entertainment, reshaping industry dynamics.",
        source: "Forbes",
        category: "industry",
        priority: "High",
        publishedAt: new Date(),
        createdAt: new Date()
      }
    ];

    return NextResponse.json(news);
  } catch (error) {
    console.error("Error fetching news:", error);
    return NextResponse.json(
      { error: "Failed to fetch news" },
      { status: 500 }
    );
  }
} 