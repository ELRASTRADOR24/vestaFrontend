"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { useParams } from "next/navigation";
import {
    ArrowLeft, Calendar, Clock, Trophy, Timer, AlertCircle,
    Activity, Users, List, Check, Plus, Share2
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useFavorites } from "@/app/context/FavoritesContext";
import { Match, MatchDetails } from "@/app/context/types";
import { MatchTimeline } from "./_components/MatchTimeline";
import { MatchLineups } from "./_components/MatchLineups";
import { MatchPredictions } from "./_components/MatchPredictions";
import { API_URL } from "@/app/config";
import { cn } from "@/lib/utils";

// ─── Types ────────────────────────────────────────────────────────────────────

interface StatEntry {
    statName: string;
    homeValue: string;
    awayValue: string;
    statId: string;
}

interface StatPeriod {
    period: string;
    stats: StatEntry[];
}

type Tab = "stats" | "timeline" | "lineups";

// ─── Stat Bar ─────────────────────────────────────────────────────────────────

function StatBar({ stat }: { stat: StatEntry }) {
    const home = parseFloat(stat.homeValue) || 0;
    const away = parseFloat(stat.awayValue) || 0;
    const total = home + away;
    const homePct = total > 0 ? (home / total) * 100 : 50;
    const awayPct = total > 0 ? (away / total) * 100 : 50;

    return (
        <div className="py-3 group relative">
            <div className="flex justify-between items-end mb-2 text-sm font-black">
                <span className="text-white tabular-nums text-base">{stat.homeValue}</span>
                <span className="text-[10px] uppercase text-white/40 tracking-[0.2em] font-bold absolute left-1/2 -translate-x-1/2 bottom-2">{stat.statName}</span>
                <span className="text-white tabular-nums text-base">{stat.awayValue}</span>
            </div>

            <div className="flex h-2 rounded-full overflow-hidden bg-black/40 backdrop-blur-sm border border-white/5">
                {/* Home Bar */}
                <div
                    className={cn(
                        "h-full relative transition-all duration-1000 ease-out",
                        home > away ? "bg-gradient-to-r from-blue-600 to-blue-400 shadow-[0_0_10px_rgba(59,130,246,0.3)]" : "bg-zinc-700/50"
                    )}
                    style={{ width: `${homePct}%` }}
                />

                {/* Divider */}
                <div className="w-0.5 bg-black/50" />

                {/* Away Bar */}
                <div
                    className={cn(
                        "h-full relative transition-all duration-1000 ease-out",
                        away > home ? "bg-gradient-to-l from-red-600 to-red-400 shadow-[0_0_10px_rgba(239,68,68,0.3)]" : "bg-zinc-700/50"
                    )}
                    style={{ width: `${awayPct}%` }}
                />
            </div>
        </div>
    );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

export default function MatchDetailPage() {
    const { id } = useParams<{ id: string }>();
    const { addToFavorites, removeFromFavorites, isFavorite } = useFavorites();

    const [match, setMatch] = React.useState<Match | null>(null);
    const [details, setDetails] = React.useState<MatchDetails | null>(null);
    const [stats, setStats] = React.useState<StatPeriod[]>([]);

    const [activeTab, setActiveTab] = React.useState<Tab>("stats");
    const [activePeriod, setActivePeriod] = React.useState<string>("Match");

    const [loading, setLoading] = React.useState(true);
    const [error, setError] = React.useState<string | null>(null);

    const favorited = match ? isFavorite(match.id) : false;

    React.useEffect(() => {
        if (!id) return;
        const load = async () => {
            setLoading(true);
            setError(null);
            try {
                // Fetch match basic info + stats + details
                const [todayRes, yesterdayRes, statsRes, detailsRes] = await Promise.all([
                    fetch(`${API_URL}/live?offset=0`),
                    fetch(`${API_URL}/live?offset=-1`),
                    fetch(`${API_URL}/match/${id}/stats`),
                    fetch(`${API_URL}/match/${id}/details`),
                ]);

                const [todayData, yesterdayData] = await Promise.all([
                    todayRes.ok ? todayRes.json() : [],
                    yesterdayRes.ok ? yesterdayRes.json() : [],
                ]);

                const all: Match[] = [...todayData, ...yesterdayData];
                const found = all.find((m) => m.id === id) ?? null;
                setMatch(found);

                if (statsRes.ok) {
                    const statsData: StatPeriod[] = await statsRes.json();
                    if (Array.isArray(statsData) && statsData.length > 0 && statsData[0] !== null) {
                        setStats(statsData);
                        setActivePeriod(statsData[0]?.period ?? "Match");
                    }
                }

                if (detailsRes.ok) {
                    setDetails(await detailsRes.json());
                }

            } catch (e) {
                setError(e instanceof Error ? e.message : "Erreur");
            } finally {
                setLoading(false);
            }
        };
        load();
    }, [id]);

    const handleToggleFavorite = () => {
        if (!match) return;
        favorited ? removeFromFavorites(match.id) : addToFavorites(match);
    };

    const isLive = match?.status === "LIVE";
    const isFT = match?.status === "FT";

    const currentPeriodStats = stats.find((p) => p.period === activePeriod)?.stats ?? [];

    // ── Loading ──
    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center min-h-screen pb-32 gap-6 bg-gradient-to-b from-[#0f1115] to-black">
                <div className="relative">
                    <div className="absolute inset-0 bg-primary/20 blur-xl rounded-full animate-pulse" />
                    <Timer className="h-16 w-16 animate-spin text-primary relative z-10" />
                </div>
                <p className="font-bold text-white/50 animate-pulse tracking-widest text-sm uppercase">Loading Match Data...</p>
            </div>
        );
    }

    // ── Error ──
    if (error || !match) {
        return (
            <div className="flex flex-col items-center justify-center min-h-screen bg-black gap-6">
                <div className="p-6 rounded-full bg-red-500/10 border border-red-500/20">
                    <AlertCircle className="h-12 w-12 text-red-500" />
                </div>
                <p className="font-bold text-white/80">{error ?? "Match not found"}</p>
                <Button asChild variant="outline" className="rounded-full border-white/10 hover:bg-white/5 text-white">
                    <Link href="/shop">← Back to Matches</Link>
                </Button>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#0f1115] bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-900/20 via-black to-black">
            <div className="max-w-4xl mx-auto px-4 py-8 md:py-12">

                {/* Header Nav */}
                <div className="flex items-center justify-between mb-8">
                    <Link
                        href="/shop"
                        className="inline-flex items-center gap-2 text-xs font-bold text-white/50 hover:text-white transition-colors uppercase tracking-wider group"
                    >
                        <div className="p-2 rounded-full bg-white/5 group-hover:bg-white/10 transition-colors border border-white/5">
                            <ArrowLeft className="h-4 w-4" />
                        </div>
                        Back
                    </Link>

                    <button className="p-2 rounded-full bg-white/5 hover:bg-white/10 transition-colors border border-white/5 text-white/50 hover:text-white">
                        <Share2 className="h-4 w-4" />
                    </button>
                </div>

                {/* Score Card */}
                <div className="glass-panel rounded-[2.5rem] overflow-hidden mb-8 border border-white/10 relative group">
                    {/* Background Glow */}
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-1/2 bg-gradient-to-b from-blue-500/10 to-transparent blur-3xl opacity-50" />

                    {/* League Badge */}
                    <div className="absolute top-6 left-0 right-0 flex justify-center">
                        <div className="flex items-center gap-2 rounded-full bg-black/40 backdrop-blur-md px-4 py-1.5 text-[10px] font-black uppercase text-white/60 tracking-widest border border-white/5 shadow-lg">
                            <Trophy className="h-3 w-3" /> {match.league}
                        </div>
                    </div>

                    <div className="flex items-center justify-between px-6 pt-20 pb-12 gap-4 relative z-10">
                        {/* Home */}
                        <div className="flex flex-col items-center gap-4 flex-1">
                            <div className="relative h-24 w-24 md:h-32 md:w-32 drop-shadow-[0_0_25px_rgba(0,0,0,0.5)] transition-transform duration-500 hover:scale-105">
                                {match.homeLogo ? (
                                    <Image src={match.homeLogo} alt={match.homeTeam} fill className="object-contain" unoptimized />
                                ) : (
                                    <div className="h-full w-full rounded-full bg-gradient-to-br from-blue-500/20 to-blue-500/5 border border-blue-500/20 flex items-center justify-center text-4xl font-black text-blue-400">
                                        {match.homeTeam.charAt(0)}
                                    </div>
                                )}
                            </div>
                            <h2 className="text-center font-black text-lg md:text-xl uppercase tracking-tighter leading-tight text-white glow-text">
                                {match.homeTeam}
                            </h2>
                        </div>

                        {/* Score Display */}
                        <div className="flex flex-col items-center gap-2 flex-shrink-0 z-20">
                            <div className="flex items-center gap-4">
                                <span className="text-6xl md:text-7xl font-black text-white tracking-tighter tabular-nums drop-shadow-2xl">
                                    {match.score.split('-')[0] ?? '0'}
                                </span>
                                <span className="text-xl font-black text-white/20">-</span>
                                <span className="text-6xl md:text-7xl font-black text-white tracking-tighter tabular-nums drop-shadow-2xl">
                                    {match.score.split('-')[1] ?? '0'}
                                </span>
                            </div>

                            <div className="mt-2">
                                {isLive ? (
                                    <div className="flex items-center gap-2 rounded-full bg-red-500/20 border border-red-500/30 px-3 py-1 text-[10px] font-black text-red-500 shadow-[0_0_15px_rgba(239,68,68,0.3)] animate-pulse">
                                        <div className="h-1.5 w-1.5 rounded-full bg-red-500" />
                                        LIVE {match.time}
                                    </div>
                                ) : isFT ? (
                                    <div className="rounded-full bg-white/5 border border-white/10 px-4 py-1 text-[10px] font-black text-white/60 uppercase tracking-widest">
                                        Full Time
                                    </div>
                                ) : (
                                    <div className="rounded-full bg-blue-500/10 border border-blue-500/20 px-4 py-1 text-[10px] font-black text-blue-400 uppercase tracking-widest">
                                        {match.time ?? "Coming Soon"}
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Away */}
                        <div className="flex flex-col items-center gap-4 flex-1">
                            <div className="relative h-24 w-24 md:h-32 md:w-32 drop-shadow-[0_0_25px_rgba(0,0,0,0.5)] transition-transform duration-500 hover:scale-105">
                                {match.awayLogo ? (
                                    <Image src={match.awayLogo} alt={match.awayTeam} fill className="object-contain" unoptimized />
                                ) : (
                                    <div className="h-full w-full rounded-full bg-gradient-to-br from-red-500/20 to-red-500/5 border border-red-500/20 flex items-center justify-center text-4xl font-black text-red-400">
                                        {match.awayTeam.charAt(0)}
                                    </div>
                                )}
                            </div>
                            <h2 className="text-center font-black text-lg md:text-xl uppercase tracking-tighter leading-tight text-white glow-text">
                                {match.awayTeam}
                            </h2>
                        </div>
                    </div>

                    {/* Date / Info Footer */}
                    <div className="flex items-center justify-center gap-8 border-t border-white/5 bg-black/20 px-6 py-4 backdrop-blur-md">
                        <div className="flex items-center gap-2 text-xs font-bold text-white/40 uppercase tracking-wider">
                            <Calendar className="h-3.5 w-3.5 opacity-50" /> {match.date ?? "Today"}
                        </div>
                        <div className="flex items-center gap-2 text-xs font-bold text-white/40 uppercase tracking-wider">
                            <Clock className="h-3.5 w-3.5 opacity-50" /> {match.time ?? "--:--"}
                        </div>
                    </div>
                </div>

                {/* Predictions Widget */}
                <MatchPredictions fixtureId={match.id} />

                {/* Actions Bar (Favorite) */}
                <Button
                    size="lg"
                    onClick={handleToggleFavorite}
                    className={cn(
                        "w-full mb-8 py-7 text-sm font-black uppercase tracking-wider transition-all rounded-2xl border backdrop-blur-md shadow-xl",
                        favorited
                            ? "border-yellow-500/30 bg-yellow-500/10 text-yellow-500 hover:bg-yellow-500/20"
                            : "border-white/10 bg-white/5 text-white hover:bg-white/10 hover:border-white/20"
                    )}
                >
                    {favorited ? (
                        <><Check className="mr-2 h-4 w-4" /> Following Match</>
                    ) : (
                        <><Plus className="mr-2 h-4 w-4" /> Follow Match</>
                    )}
                </Button>

                {/* Tab Navigation */}
                <div className="flex p-1.5 bg-black/40 backdrop-blur-md rounded-2xl border border-white/5 mb-8 sticky top-4 z-40 shadow-2xl">
                    <button
                        onClick={() => setActiveTab("stats")}
                        className={cn(
                            "flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-[10px] md:text-xs font-black uppercase tracking-wider transition-all duration-300",
                            activeTab === "stats"
                                ? "bg-white text-black shadow-lg scale-100"
                                : "text-white/40 hover:bg-white/5 hover:text-white"
                        )}
                    >
                        <Activity className="h-3.5 w-3.5" /> Stats
                    </button>
                    <button
                        onClick={() => setActiveTab("timeline")}
                        className={cn(
                            "flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-[10px] md:text-xs font-black uppercase tracking-wider transition-all duration-300",
                            activeTab === "timeline"
                                ? "bg-white text-black shadow-lg scale-100"
                                : "text-white/40 hover:bg-white/5 hover:text-white"
                        )}
                    >
                        <List className="h-3.5 w-3.5" /> Timeline
                    </button>
                    <button
                        onClick={() => setActiveTab("lineups")}
                        className={cn(
                            "flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-[10px] md:text-xs font-black uppercase tracking-wider transition-all duration-300",
                            activeTab === "lineups"
                                ? "bg-white text-black shadow-lg scale-100"
                                : "text-white/40 hover:bg-white/5 hover:text-white"
                        )}
                    >
                        <Users className="h-3.5 w-3.5" /> Lineups
                    </button>
                </div>

                {/* Tab Content */}
                <div className="glass-panel rounded-3xl overflow-hidden min-h-[400px] border border-white/5 bg-black/20 shadow-2xl">

                    {/* 1. STATS TAB */}
                    {activeTab === "stats" && (
                        <div>
                            {stats.length > 0 ? (
                                <>
                                    <div className="flex border-b border-white/5 p-2 gap-2 overflow-x-auto">
                                        {stats.map((p) => (
                                            <button
                                                key={p.period}
                                                onClick={() => setActivePeriod(p.period)}
                                                className={cn(
                                                    "flex-1 py-2 px-4 rounded-lg text-[10px] font-black uppercase tracking-wider transition-all whitespace-nowrap",
                                                    activePeriod === p.period
                                                        ? "bg-white/10 text-white border border-white/10"
                                                        : "text-white/30 hover:bg-white/5 hover:text-white/70"
                                                )}
                                            >
                                                {p.period}
                                            </button>
                                        ))}
                                    </div>

                                    <div className="p-6 space-y-2">
                                        {currentPeriodStats.length > 0 ? (
                                            currentPeriodStats.map((stat, i) => (
                                                <StatBar key={i} stat={stat} />
                                            ))
                                        ) : (
                                            <div className="flex flex-col items-center justify-center py-20 text-white/30">
                                                <Activity className="h-12 w-12 mb-4 opacity-20" />
                                                <p className="text-xs font-bold uppercase tracking-widest">No stats available</p>
                                            </div>
                                        )}
                                    </div>
                                </>
                            ) : (
                                <div className="flex flex-col items-center justify-center py-32 text-white/30">
                                    <Activity className="h-16 w-16 mb-4 opacity-20" />
                                    <p className="text-xs font-bold uppercase tracking-widest">Stats Unavailable</p>
                                </div>
                            )}
                        </div>
                    )}

                    {/* 2. TIMELINE TAB */}
                    {activeTab === "timeline" && details && (
                        <MatchTimeline
                            events={details.events}
                            homeTeamId={details.homeTeam.id}
                            awayTeamId={details.awayTeam.id}
                        />
                    )}
                    {activeTab === "timeline" && !details && (
                        <div className="flex flex-col items-center justify-center py-32 text-white/30">
                            <Timer className="h-12 w-12 mb-4 opacity-20 animate-pulse" />
                            <p className="text-xs font-bold uppercase tracking-widest animate-pulse">Loading timeline...</p>
                        </div>
                    )}

                    {/* 3. LINEUPS TAB */}
                    {activeTab === "lineups" && details && (
                        <div className="p-6">
                            <MatchLineups
                                homeTeam={details.homeTeam}
                                awayTeam={details.awayTeam}
                            />
                        </div>
                    )}
                    {activeTab === "lineups" && !details && (
                        <div className="flex flex-col items-center justify-center py-32 text-white/30">
                            <Users className="h-12 w-12 mb-4 opacity-20 animate-pulse" />
                            <p className="text-xs font-bold uppercase tracking-widest animate-pulse">Loading lineups...</p>
                        </div>
                    )}

                </div>
            </div>
        </div>
    );
}
