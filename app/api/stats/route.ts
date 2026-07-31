import { NextResponse } from "next/server";
import { mockPlayerStats, mockTeamStats } from "@/app/context/types";

export async function GET() {
    try {
        return NextResponse.json({
            players: mockPlayerStats,
            teams: mockTeamStats
        });
    } catch (error) {
        console.error("Stats API Error:", error);
        return NextResponse.json({ players: mockPlayerStats, teams: mockTeamStats });
    }
}
