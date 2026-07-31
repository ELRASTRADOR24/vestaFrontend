import { NextResponse } from "next/server";

export async function GET(
    request: Request,
    { params }: { params: Promise<{ league: string }> }
) {
    const { league } = await params;
    const apiKey = process.env.FOOTBALL_DATA_API_KEY || "140dd97b23f04d4b88eb003fe26ca58d";

    try {
        const response = await fetch(
            `https://api.football-data.org/v4/competitions/${league}/standings`,
            {
                headers: {
                    "X-Auth-Token": apiKey,
                },
                next: { revalidate: 3600 },
            }
        );

        if (!response.ok) {
            const errorData = await response.json().catch(() => ({}));
            return NextResponse.json(
                { error: errorData.message || `Failed to fetch standings for ${league}` },
                { status: response.status }
            );
        }

        const data = await response.json();

        // Format data for Stats page
        const standings = data.standings?.[0]?.table?.map((item: any) => ({
            id: item.team.id,
            rank: item.position,
            name: item.team.shortName || item.team.name,
            logo: item.team.crest,
            played: item.playedGames,
            won: item.won,
            draw: item.draw,
            lost: item.lost,
            points: item.points,
            goalsFor: item.goalsFor,
            goalsAgainst: item.goalsAgainst,
            goalDifference: item.goalDifference,
        })) || [];

        return NextResponse.json({
            competition: data.competition?.name || league,
            season: data.season?.startDate || "",
            standings
        });
    } catch (error) {
        console.error("Standings API Error:", error);
        return NextResponse.json(
            { error: "Internal Server Error" },
            { status: 500 }
        );
    }
}
