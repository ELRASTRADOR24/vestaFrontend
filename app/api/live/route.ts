import { NextRequest, NextResponse } from "next/server";
import { mockMatches, Match } from "@/app/context/types";

// ─── sportdb.dev helpers ───────────────────────────────────────────────────

const STAGE_MAP: Record<string, Match["status"]> = {
    "1": "Upcoming",
    "2": "LIVE",
    "3": "FT",
    "10": "FT",
    "11": "FT",
    "12": "LIVE",
    "13": "LIVE",
    "6": "LIVE",
    "7": "LIVE",
};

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

function computeGameTime(m: Record<string, string>): string | undefined {
    const stageId = m.eventStageId;
    const stageStart = m.stageStartUtime ? parseInt(m.stageStartUtime) : null;
    if (!stageStart) return undefined;
    const now = Math.floor(Date.now() / 1000);
    const elapsed = Math.floor((now - stageStart) / 60);
    if (stageId === "12") return `${Math.min(elapsed, 45)}'`;
    if (stageId === "13") return `${Math.min(45 + elapsed, 90)}'`;
    if (stageId === "6") return `ET ${elapsed}'`;
    if (stageId === "7") return "PEN";
    return undefined;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function mapSportdbMatch(m: Record<string, any>): Match {
    const homeScore = m.homeScore ?? "";
    const awayScore = m.awayScore ?? "";
    const score = homeScore !== "" && awayScore !== "" ? `${homeScore} - ${awayScore}` : "- : -";
    const status = STAGE_MAP[m.eventStageId] ?? "Upcoming";
    const gameTime = status === "LIVE" ? computeGameTime(m) : undefined;
    const startDate = m.startDateTimeUtc ? new Date(m.startDateTimeUtc) : null;
    const dateStr = startDate
        ? startDate.toLocaleDateString("fr-FR", { day: "2-digit", month: "2-digit", year: "numeric" })
        : undefined;
    const timeStr = startDate
        ? startDate.toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit", timeZone: "Europe/Paris" })
        : undefined;
    return {
        id: m.eventId,
        homeTeam: m.homeName ?? "TBD",
        awayTeam: m.awayName ?? "TBD",
        score,
        matchSummary: m.tournamentName ?? "",
        league: m.tournamentName ?? "Unknown",
        status,
        date: dateStr,
        time: gameTime ?? timeStr,
        image: m.homeLogo || getLeagueImage(m.tournamentName ?? ""),
        homeLogo: m.homeLogo,
        awayLogo: m.awayLogo,
    } as Match;
}

async function fetchSportdbMatches(apiKey: string, sport: string, offset: string | null): Promise<Match[]> {
    try {
        const buildUrl = (off: string) => {
            const base = `https://api.sportdb.dev/api/flashscore/${sport}/live`;
            const params = new URLSearchParams();
            if (off !== "0") params.set("offset", off);
            const qs = params.toString();
            return qs ? `${base}?${qs}` : base;
        };

        const urls = offset !== null ? [buildUrl(offset)] : [buildUrl("0"), buildUrl("-1")];

        const responses = await Promise.all(
            urls.map((url) => fetch(url, { headers: { "X-API-Key": apiKey }, cache: "no-store" }))
        );
        const datasets = await Promise.all(responses.map((r) => (r.ok ? r.json() : [])));

        let combined: Record<string, string>[];
        if (offset !== null) {
            combined = datasets[0] ?? [];
        } else {
            const today = datasets[0] ?? [];
            const yesterday = (datasets[1] ?? []).filter(
                (m: Record<string, string>) => m.eventStageId === "3"
            );
            combined = [...today.slice(0, 50), ...yesterday.slice(0, 30)];
        }
        return combined.map(mapSportdbMatch);
    } catch {
        return [];
    }
}

// ─── football-data.org helpers ─────────────────────────────────────────────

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
        time: minute ?? timeStr,
        image: m.homeTeam?.crest || getLeagueImage(m.competition?.name ?? ""),
        homeLogo: m.homeTeam?.crest,
        awayLogo: m.awayTeam?.crest,
    } as Match;
}

async function fetchFootballDataMatches(apiKey: string): Promise<Match[]> {
    try {
        const today = new Date().toISOString().split("T")[0];
        const res = await fetch(
            `https://api.football-data.org/v4/matches?dateFrom=${today}&dateTo=${today}`,
            { headers: { "X-Auth-Token": apiKey }, cache: "no-store" }
        );
        if (!res.ok) return [];
        const data = await res.json();
        return (data.matches ?? []).map(mapFDMatch);
    } catch {
        return [];
    }
}

// ─── Sort helper ───────────────────────────────────────────────────────────

function sortByStatus(matches: Match[]): Match[] {
    const order: Record<string, number> = { LIVE: 0, Upcoming: 1, FT: 2 };
    return matches.sort((a, b) => (order[a.status ?? "Upcoming"] ?? 1) - (order[b.status ?? "Upcoming"] ?? 1));
}

// ─── Main handler ──────────────────────────────────────────────────────────

const BACKEND_URL = "http://localhost:5001/api";

export async function GET(req: NextRequest) {
    const { searchParams } = new URL(req.url);
    const sport = searchParams.get("sport") || "football";
    const offset = searchParams.get("offset") || "0";
    const page = searchParams.get("page") || "1";

    try {
        const query = new URLSearchParams({ sport, offset, page });
        const response = await fetch(`${BACKEND_URL}/live?${query.toString()}`, {
            cache: "no-store"
        });

        if (!response.ok) {
            return NextResponse.json(mockMatches);
        }

        const data = await response.json();
        return NextResponse.json(data);
    } catch (error) {
        console.error("Frontend Proxy Error:", error);
        return NextResponse.json(mockMatches);
    }
}
