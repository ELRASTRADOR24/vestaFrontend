"use client";

import * as React from "react";
import Image from "next/image";
import {
    BarChart3, TrendingUp, Users, Trophy, Timer, AlertCircle, Info, Sparkles, Activity, Search
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { PlayerStats, StandingTeam } from "@/app/context/types";
import { useLang } from "@/app/context/language";
import { API_URL } from "@/app/config";
import { LeagueSearch } from "./_components/LeagueSearch";

// ─── LEAGUES CONFIG ──────────────────────────────────────────────────────────

const LEAGUES = [
    { id: "PL", name: "Premier League", country: "England" },
    { id: "FL1", name: "Ligue 1", country: "France" },
    { id: "PD", name: "La Liga", country: "Spain" },
    { id: "BL1", name: "Bundesliga", country: "Germany" },
    { id: "SA", name: "Serie A", country: "Italy" },
];

function DataUnavailable({ label }: { label: string }) {
    return (
        <div className="flex items-center gap-2 rounded-2xl border border-dashed border-border bg-muted/40 px-5 py-3 text-xs font-bold text-muted-foreground/60">
            <Info className="h-3.5 w-3.5 flex-shrink-0" />
            <span className="uppercase tracking-widest">{label} · Indisponible</span>
        </div>
    );
}

const BAR_COLORS = [
    "hsl(213, 94%, 68%)", "hsl(213, 94%, 75%)", "hsl(213, 94%, 60%)",
    "hsl(213, 94%, 80%)", "hsl(213, 94%, 55%)",
];

export default function StatsPage() {
    const [playerStats, setPlayerStats] = React.useState<PlayerStats[]>([]);
    const [standings, setStandings] = React.useState<StandingTeam[]>([]);
    const [dataSource, setDataSource] = React.useState<string>("local");
    const [selectedLeague, setSelectedLeague] = React.useState("PL");
    const [selectedSeason, setSelectedSeason] = React.useState("2024");
    const [loading, setLoading] = React.useState(true);
    const [standingsLoading, setStandingsLoading] = React.useState(false);
    const [error, setError] = React.useState<string | null>(null);
    const { t } = useLang();

    const SEASONS = ["2024", "2023", "2022"];

    // Loading state for initial load
    React.useEffect(() => {
        if (standings.length > 0 || playerStats.length > 0) {
            setLoading(false);
        }
    }, [standings, playerStats]);

    // Fetch data when league or season changes
    React.useEffect(() => {
        const fetchData = async () => {
            try {
                setStandingsLoading(true);
                // Parallel fetch for better performance
                const [standingsRes, scorersRes] = await Promise.all([
                    fetch(`${API_URL}/standings/${selectedLeague}?season=${selectedSeason}`),
                    fetch(`${API_URL}/scorers/${selectedLeague}`)
                ]);

                if (!standingsRes.ok || !scorersRes.ok) throw new Error("Erreur de récupération des données");

                const standingsData = await standingsRes.json();
                const scorersData = await scorersRes.json();

                setStandings(standingsData.standings || []);
                setDataSource(standingsData.source || "local");
                setPlayerStats(scorersData.players || []);
            } catch (err) {
                console.warn(err);
                setError(err instanceof Error ? err.message : "Erreur de chargement des données");
            } finally {
                setStandingsLoading(false);
                setLoading(false); // Ensure main loading screen is cleared
            }
        };
        fetchData();
    }, [selectedLeague]);

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center py-48 gap-6">
                <div className="relative h-20 w-20 flex items-center justify-center">
                    <Activity className="h-full w-full animate-spin text-primary opacity-20" />
                    <Sparkles className="absolute h-8 w-8 text-primary animate-pulse" />
                </div>
                <h2 className="text-3xl font-black animate-pulse uppercase tracking-tighter italic">
                    {t("stats.loading")}
                </h2>
            </div>
        );
    }

    return (
        <div className="py-12 md:py-20 max-w-7xl mx-auto px-4">
            {/* Header */}
            <header className="mb-16 relative">
                <div className="absolute -top-20 -left-20 w-64 h-64 bg-primary/5 rounded-full blur-3xl -z-10" />

                <div className="flex items-center gap-4 mb-4">
                    <div className="p-3 rounded-2xl bg-primary/10 border border-primary/20 shadow-clay-small">
                        <BarChart3 className="h-7 w-7 text-primary" />
                    </div>
                    <h1 className="text-5xl md:text-7xl font-black tracking-tighter uppercase italic">Analytics</h1>
                </div>
                <p className="text-muted-foreground text-lg font-bold">{t("stats.subtitle")}</p>

                {/* Search / Discovery */}
                <div className="mt-10 max-w-md">
                    <LeagueSearch onSelect={(id) => setSelectedLeague(id.toString())} />
                </div>

                {/* League Selector Tabs */}
                <div className="mt-6 flex flex-wrap gap-2">
                    {LEAGUES.map((league) => (
                        <button
                            key={league.id}
                            onClick={() => setSelectedLeague(league.id)}
                            className={`px-6 py-2.5 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all active:scale-95 shadow-clay-small border ${selectedLeague === league.id
                                ? "bg-primary text-white border-primary"
                                : "bg-card text-muted-foreground border-border hover:bg-muted"
                                }`}
                        >
                            {league.name}
                        </button>
                    ))}
                    {!LEAGUES.find(l => l.id === selectedLeague) && (
                        <button
                            className="px-6 py-2.5 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all shadow-clay-small border bg-secondary text-white border-secondary"
                        >
                            Compétition Spécifique
                        </button>
                    )}
                </div>

                {/* Season Selector Tabs */}
                <div className="mt-4 flex flex-wrap gap-2">
                    {SEASONS.map((season) => (
                        <button
                            key={season}
                            onClick={() => setSelectedSeason(season)}
                            className={`px-4 py-1.5 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all active:scale-95 shadow-clay-small border ${selectedSeason === season
                                ? "bg-secondary text-white border-secondary"
                                : "bg-card text-muted-foreground border-border hover:bg-muted"
                                }`}
                        >
                            {season}
                        </button>
                    ))}
                </div>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
                {/* Players Column (Keep Mock for now) */}
                <section className="space-y-8">
                    <div className="flex items-center justify-between mb-2">
                        <h2 className="text-3xl font-black uppercase tracking-tighter italic flex items-center gap-3">
                            <Users className="h-6 w-6 text-primary" /> {t("stats.scorers")}
                        </h2>
                    </div>

                    <div className="space-y-6">
                        {playerStats.map((player) => (
                            <div
                                key={player.id}
                                className="bg-card border border-border rounded-[2.5rem] p-8 transition-all hover:-translate-y-1 hover:shadow-2xl hover:border-primary/20 group relative overflow-hidden"
                            >
                                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl -mr-16 -mt-16 transition-colors group-hover:bg-primary/10" />

                                <div className="flex justify-between items-start mb-6 relative z-10">
                                    <div className="space-y-1">
                                        <h3 className="font-black text-2xl uppercase tracking-tight group-hover:text-primary transition-colors">{player.name}</h3>
                                        <div className="flex items-center gap-2">
                                            <span className="w-2 h-2 rounded-full bg-primary/30" />
                                            <p className="text-xs text-muted-foreground font-black uppercase tracking-widest">{player.club}</p>
                                        </div>
                                    </div>
                                    <div className="text-right bg-primary/10 px-5 py-3 rounded-2xl border border-primary/20 shadow-clay-small">
                                        <span className="text-3xl font-black text-primary leading-none">{player.goals}</span>
                                        <p className="text-[9px] uppercase font-black tracking-[0.2em] text-primary/60 mt-1">{t("stats.goals")}</p>
                                    </div>
                                </div>

                                <div className="grid grid-cols-3 gap-4 mb-4 text-center relative z-10">
                                    {[
                                        { label: t("stats.assists"), val: player.assists },
                                        { label: t("stats.matches"), val: player.matchesPlayed },
                                        { label: "Ratio", val: (player.goals / player.matchesPlayed).toFixed(2) }
                                    ].map((stat) => (
                                        <div key={stat.label} className="bg-muted/30 rounded-2xl p-4 border border-border/50">
                                            <p className="text-[9px] uppercase text-muted-foreground font-black tracking-widest mb-1">{stat.label}</p>
                                            <p className="font-black text-xl">{stat.val}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
                        <DataUnavailable label="Photos Joueurs" />
                        <DataUnavailable label="Standings Complets" />
                    </div>
                </section>

                {/* Real Standings Column */}
                <section className="space-y-8">
                    <h2 className="text-3xl font-black uppercase tracking-tighter italic flex items-center gap-3">
                        <Trophy className="h-6 w-6 text-primary" />
                        {LEAGUES.find(l => l.id === selectedLeague)?.name} {t("stats.standings")}
                    </h2>

                    <div className="bg-card border border-border rounded-[2.5rem] overflow-hidden shadow-2xl relative">
                        {standingsLoading && (
                            <div className="absolute inset-0 bg-background/50 backdrop-blur-sm z-50 flex items-center justify-center">
                                <Timer className="h-10 w-10 animate-spin text-primary" />
                            </div>
                        )}

                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse min-w-[500px]">
                                <thead>
                                    <tr className="bg-primary/5">
                                        <th className="px-6 py-5 text-[10px] uppercase font-black tracking-[0.2em] text-muted-foreground">Pos</th>
                                        <th className="px-6 py-5 text-[10px] uppercase font-black tracking-[0.2em] text-muted-foreground">{t("stats.team")}</th>
                                        <th className="px-4 py-5 text-[10px] uppercase font-black tracking-[0.2em] text-muted-foreground text-center">{t("stats.played")}</th>
                                        <th className="px-4 py-5 text-[10px] uppercase font-black tracking-[0.2em] text-muted-foreground text-center">{t("stats.gd")}</th>
                                        <th className="px-6 py-5 text-[10px] uppercase font-black tracking-[0.2em] text-muted-foreground text-center">{t("stats.points")}</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {standings.length > 0 ? (
                                        standings.map((team) => (
                                            <tr
                                                key={team.id}
                                                className="border-t border-border/50 hover:bg-primary/5 transition-colors group cursor-pointer"
                                                onClick={() => window.location.href = `/teams/${team.id}`}
                                            >
                                                <td className="px-6 py-6 font-black text-xl text-primary/20 group-hover:text-primary transition-colors italic tabular-nums w-16">
                                                    {team.rank}
                                                </td>
                                                <td className="px-6 py-6">
                                                    <div className="flex items-center gap-4">
                                                        <div className="relative h-8 w-8 flex-shrink-0">
                                                            <Image src={team.logo} alt={team.name} fill className="object-contain" sizes="32px" />
                                                        </div>
                                                        <span className="font-black text-sm uppercase tracking-tight truncate max-w-[150px] group-hover:text-primary transition-colors">{team.name}</span>
                                                    </div>
                                                </td>
                                                <td className="px-4 py-6 text-center tabular-nums font-bold text-muted-foreground">
                                                    {team.played}
                                                </td>
                                                <td className="px-4 py-6 text-center tabular-nums font-bold text-muted-foreground">
                                                    {team.goalDifference > 0 ? `+${team.goalDifference}` : team.goalDifference}
                                                </td>
                                                <td className="px-6 py-6 text-center">
                                                    <span className="inline-flex items-center justify-center h-10 w-10 rounded-xl bg-primary/10 text-primary font-black text-lg border border-primary/20 shadow-clay-small">
                                                        {team.points}
                                                    </span>
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan={5} className="px-8 py-20 text-center">
                                                <div className="flex flex-col items-center gap-4">
                                                    <div className="p-4 rounded-3xl bg-muted shadow-clay-small">
                                                        <AlertCircle className="h-8 w-8 text-orange-500" />
                                                    </div>
                                                    <p className="text-muted-foreground font-black uppercase text-xs tracking-widest max-w-[200px]">
                                                        {error ? error : "Pas de données disponibles"}
                                                    </p>
                                                </div>
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* Data Source Indicator */}
                    <div className="flex items-center justify-end gap-3 px-4">
                        {standings.length > 0 && (
                            <div className={`flex items-center gap-2 px-4 py-2 rounded-full border text-[10px] font-black uppercase tracking-widest ${dataSource === 'api'
                                ? "bg-green-500/10 text-green-500 border-green-500/20"
                                : "bg-orange-500/10 text-orange-500 border-orange-500/20"
                                }`}>
                                <div className={`h-1.5 w-1.5 rounded-full animate-pulse ${dataSource === 'api' ? "bg-green-500" : "bg-orange-500"}`} />
                                {dataSource === 'api' ? "Live API Data" : "Local Fallback Data"}
                            </div>
                        )}
                    </div>


                    {/* Daily Insight Section */}
                    <div className="bg-primary border border-primary/20 rounded-[2.5rem] p-10 shadow-clay relative overflow-hidden group">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -mr-32 -mt-32" />

                        <div className="relative z-10 flex flex-col gap-6">
                            <div className="flex items-center gap-3">
                                <Search className="h-6 w-6 text-white" />
                                <h3 className="font-black uppercase text-xl text-white tracking-tighter italic">Insight Vision</h3>
                            </div>
                            <p className="text-primary-foreground font-bold leading-relaxed text-lg italic opacity-90">
                                &quot;La lutte pour le top 4 s&apos;intensifie cette semaine. Nos algorithmes prévoient une remontée fulgurante des challengers.&quot;
                            </p>
                        </div>
                    </div>
                </section>
            </div>
        </div>
    );
}
