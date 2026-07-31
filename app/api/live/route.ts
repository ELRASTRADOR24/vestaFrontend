import { NextRequest, NextResponse } from "next/server";
import { mockMatches, Match } from "@/app/context/types";

function getLeagueImage(tournamentName: string): string {
    if (!tournamentName) return "https://images.unsplash.com/photo-1579952363873-27f3bade9f55?q=80&w=800&auto=format&fit=crop";
    const name = tournamentName.toLowerCase();
    if (name.includes("premier")) return "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?q=80&w=800&auto=format&fit=crop";
    if (name.includes("liga") || name.includes("spain")) return "https://images.unsplash.com/photo-1522778119026-d647f0596c20?q=80&w=800&auto=format&fit=crop";
    if (name.includes("bundesliga")) return "https://images.unsplash.com/photo-1574629810360-7efbbe195018?q=80&w=800&auto=format&fit=crop";
    if (name.includes("ligue")) return "https://images.unsplash.com/photo-1504450758481-7338eba7524a?q=80&w=800&auto=format&fit=crop";
    if (name.includes("serie")) return "https://images.unsplash.com/photo-1518091043644-c1d445bccb0a?q=80&w=800&auto=format&fit=crop";
    if (name.includes("champions")) return "https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?q=80&w=800&auto=format&fit=crop";
    return "https://images.unsplash.com/photo-1579952363873-27f3bade9f55?q=80&w=800&auto=format&fit=crop";
}

function mapFDStatus(status: string): Match["status"] {
    if (["IN_PLAY", "PAUSED", "HALFTIME"].includes(status)) return "LIVE";
    if (["FINISHED", "AWARDED"].includes(status)) return "FT";
    return "Upcoming";
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function mapFDMatch(m: Record<string, any>): Match {
    const home = m.score?.fullTime?.home;
    const away = m.score?.fullTime?.away;
    const halfHome = m.score?.halfTime?.home;
    const halfAway = m.score?.halfTime?.away;
    const scoreHome = home ?? halfHome ?? null;
    const scoreAway = away ?? halfAway ?? null;
    const score = scoreHome !== null && scoreAway !== null ? `${scoreHome} - ${scoreAway}` : "- : -";
    const status = mapFDStatus(m.status);
    const startDate = m.utcDate ? new Date(m.utcDate) : null;
    const dateStr = startDate
        ? startDate.toLocaleDateString("fr-FR", { day: "2-digit", month: "2-digit", year: "numeric" })
        : undefined;
    const timeStr = startDate
        ? startDate.toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit", timeZone: "Europe/Paris" })
        : undefined;
    const minute = m.minute ? `${m.minute}'` : undefined;

    return {
        id: `fd-${m.id}`,
        homeTeam: m.homeTeam?.shortName || m.homeTeam?.name || "TBD",
        awayTeam: m.awayTeam?.shortName || m.awayTeam?.name || "TBD",
        score,
        matchSummary: m.competition?.name ?? "",
        league: m.competition?.name ?? "Unknown",
        status,
        date: dateStr,
        time: status === "LIVE" ? (minute ?? "LIVE") : timeStr,
        image: m.homeTeam?.crest || getLeagueImage(m.competition?.name ?? ""),
        homeLogo: m.homeTeam?.crest,
        awayLogo: m.awayTeam?.crest,
    } as Match;
}

function sortByStatus(matches: Match[]): Match[] {
    const order: Record<string, number> = { LIVE: 0, Upcoming: 1, FT: 2 };
    return matches.sort((a, b) => (order[a.status ?? "Upcoming"] ?? 1) - (order[b.status ?? "Upcoming"] ?? 1));
}

export async function GET(req: NextRequest) {
    const { searchParams } = new URL(req.url);
    const fdKey = process.env.FOOTBALL_DATA_API_KEY || "140dd97b23f04d4b88eb003fe26ca58d";

    try {
        if (fdKey) {
            const res = await fetch("https://api.football-data.org/v4/matches", {
                headers: { "X-Auth-Token": fdKey },
                next: { revalidate: 60 }
            });

            if (res.ok) {
                const data = await res.json();
                const rawMatches = data.matches ?? [];
                if (rawMatches.length > 0) {
                    const mapped = rawMatches.map(mapFDMatch);
                    return NextResponse.json(sortByStatus(mapped));
                }
            } else {
                console.warn("Football Data API returned status:", res.status);
            }
        }
    } catch (err) {
        console.error("Error fetching live matches from Football Data API:", err);
    }

    // Fallback to mock matches if API returns no data or fails
    return NextResponse.json(mockMatches);
}
