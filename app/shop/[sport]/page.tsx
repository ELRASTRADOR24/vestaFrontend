"use client";

import * as React from "react";
import { useParams, useRouter } from "next/navigation";
import { Tv2, AlertCircle, Timer, ChevronLeft, ChevronRight, Activity, CircleDot, Wind, Trophy, Zap, RotateCcw } from "lucide-react";
import { Match } from "@/app/context/types";
import { MatchCard } from "../_components/MatchCard";
import { MatchCardSkeleton } from "../_components/MatchCardSkeleton";
import { API_URL } from "@/app/config";
import { SPORTS, PRIORITY_LEAGUES } from "@/lib/sports-config";

// Video IDs from Pexels
const sportVideos: Record<string, string[]> = {
    football: [
        "https://videos.pexels.com/video-files/6077718/6077718-uhd_2560_1440_25fps.mp4",
        "https://videos.pexels.com/video-files/31511489/13433791_2560_1440_30fps.mp4",
        "https://videos.pexels.com/video-files/34743669/14729234_2560_1440_60fps.mp4",
    ],
    basketball: [
        "https://videos.pexels.com/video-files/32000017/13637893_1536_1080_24fps.mp4",
        "https://videos.pexels.com/video-files/1585619/1585619-hd_1280_720_30fps.mp4",
        "https://videos.pexels.com/video-files/18884168/18884168-hd_1920_1080_60fps.mp4",
    ],
    tennis: [
        "https://videos.pexels.com/video-files/10340762/10340762-hd_2048_1080_25fps.mp4",
        "https://videos.pexels.com/video-files/35538977/15056130_1920_1080_30fps.mp4",
        "https://videos.pexels.com/video-files/10378830/10378830-hd_1920_1080_30fps.mp4",
    ],
    hockey: [
        "https://videos.pexels.com/video-files/6340282/6340282-hd_1920_1080_25fps.mp4",
        "https://videos.pexels.com/video-files/8960912/8960912-hd_2048_1080_25fps.mp4",
        "https://videos.pexels.com/video-files/8960555/8960555-hd_2048_1080_25fps.mp4",
    ],
    f1: [
        "https://videos.pexels.com/video-files/16605636/16605636-hd_1920_1080_60fps.mp4",
        "https://videos.pexels.com/video-files/16605635/16605635-hd_1920_1080_60fps.mp4",
        "https://videos.pexels.com/video-files/36062880/15293984_1920_1080_30fps.mp4",
    ],
    nfl: [
        "https://videos.pexels.com/video-files/26801995/12009989_3840_2160_24fps.mp4",
        "https://videos.pexels.com/video-files/32006306/13641313_3840_2160_30fps.mp4",
        "https://videos.pexels.com/video-files/34396408/14571476_1920_1080_24fps.mp4",
    ],
    mma: [
        "https://videos.pexels.com/video-files/6296453/6296453-hd_1920_1080_25fps.mp4",
        "https://videos.pexels.com/video-files/6296439/6296439-hd_1920_1080_25fps.mp4",
        "https://videos.pexels.com/video-files/6296441/6296441-hd_1920_1080_25fps.mp4",
    ],
    baseball: [
        "https://videos.pexels.com/video-files/2430839/2430839-uhd_3840_2160_24fps.mp4",
        "https://videos.pexels.com/video-files/5182924/5182924-uhd_3840_2160_25fps.mp4",
        "https://videos.pexels.com/video-files/5182782/5182782-uhd_3840_2160_25fps.mp4",
    ],
    rugby: [
        "https://videos.pexels.com/video-files/32469695/13847410_1920_1080_25fps.mp4",
        "https://videos.pexels.com/video-files/32469703/13847437_1920_1080_25fps.mp4",
        "https://videos.pexels.com/video-files/32469704/13847368_1920_1080_25fps.mp4",
    ],
    volleyball: [
        "https://videos.pexels.com/video-files/6216857/6216857-hd_1920_1080_30fps.mp4",
        "https://videos.pexels.com/video-files/10350522/10350522-hd_2048_1080_25fps.mp4",
        "https://videos.pexels.com/video-files/6216865/6216865-hd_1920_1080_30fps.mp4",
    ],
    handball: [
        "https://videos.pexels.com/video-files/855996/855996-hd_1920_1080_25fps.mp4",
        "https://videos.pexels.com/video-files/5376221/5376221-hd_1920_1080_25fps.mp4",
        "https://videos.pexels.com/video-files/9944861/9944861-hd_1920_1080_24fps.mp4",
    ]
};

function getDayLabel(offset: number): string {
    if (offset === 0) return "Aujourd'hui";
    if (offset === -1) return "Hier";
    if (offset === 1) return "Demain";
    const d = new Date();
    d.setDate(d.getDate() + offset);
    return d.toLocaleDateString("fr-FR", { weekday: "short", day: "2-digit", month: "2-digit" });
}

export default function SportPage() {
    const params = useParams();
    const router = useRouter();
    const sportId = params.sport as string;
    const currentSport = SPORTS.find((s) => s.id === sportId);

    const [dayOffset, setDayOffset] = React.useState(0);
    const [page, setPage] = React.useState(1);
    const [matches, setMatches] = React.useState<Match[]>([]);
    const [loading, setLoading] = React.useState(true);
    const [loadMoreLoading, setLoadMoreLoading] = React.useState(false);
    const [error, setError] = React.useState<string | null>(null);
    const [leagueFilter, setLeagueFilter] = React.useState("Tous");
    const [statusFilter, setStatusFilter] = React.useState("Tous");
    const [hasNextPage, setHasNextPage] = React.useState(false);
    const [scrollY, setScrollY] = React.useState(0);
    const [videoUrl, setVideoUrl] = React.useState<string | null>(null);

    // Parallax effect
    React.useEffect(() => {
        const handleScroll = () => setScrollY(window.scrollY);
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // Randomize video on mount/sport change
    React.useEffect(() => {
        if (currentSport && sportVideos[sportId]) {
            const videos = sportVideos[sportId];
            const randomUrl = videos[Math.floor(Math.random() * videos.length)];
            setVideoUrl(randomUrl);
        } else {
            setVideoUrl(null);
        }
    }, [sportId, currentSport]);

    // Reset filters and page when sport/day changes
    React.useEffect(() => {
        setLeagueFilter("Tous");
        setStatusFilter("Tous");
        setPage(1);
    }, [sportId, dayOffset]);

    const fetchMatches = async (quiet = false) => {
        if (!currentSport) return;
        if (!quiet) setLoading(true);
        setError(null);
        try {
            const query = new URLSearchParams({
                sport: sportId,
                offset: String(dayOffset),
                page: "1"
            });
            const res = await fetch(`${API_URL}/live?${query}`);
            if (!res.ok) throw new Error("Erreur de chargement");
            const data = await res.json();
            setMatches(data.matches || []);
            setHasNextPage(data.hasNextPage || false);
            setPage(1);
        } catch (e) {
            setError(e instanceof Error ? e.message : "Erreur");
        } finally {
            if (!quiet) setLoading(false);
        }
    };

    React.useEffect(() => {
        fetchMatches();
    }, [sportId, dayOffset, currentSport]);

    const handleLoadMore = async () => {
        if (loadMoreLoading) return;
        setLoadMoreLoading(true);
        try {
            const nextPage = page + 1;
            const query = new URLSearchParams({
                sport: sportId,
                offset: String(dayOffset),
                page: String(nextPage)
            });
            const res = await fetch(`${API_URL}/live?${query}`);
            if (!res.ok) throw new Error("Erreur de chargement");
            const data = await res.json();

            if (data.matches && data.matches.length > 0) {
                // Append unique matches
                setMatches(prev => {
                    const existingIds = new Set(prev.map(m => m.id));
                    const newMatches = data.matches.filter((m: Match) => !existingIds.has(m.id));
                    return [...prev, ...newMatches];
                });
                setPage(nextPage);
                setHasNextPage(data.hasNextPage || false);
            } else {
                setHasNextPage(false);
            }
        } catch (e) {
            console.error("Load more error:", e);
        } finally {
            setLoadMoreLoading(false);
        }
    };

    // Derived data: prioritize "best" leagues in the filter list
    const leagues = React.useMemo(() => {
        const set = new Set(matches.map((m) => m.league));
        const allLeagues = Array.from(set);
        const priorities = PRIORITY_LEAGUES[sportId] || [];

        const prioritized = allLeagues.filter(l => l && priorities.some(p => l.toLowerCase().includes(p)));
        const others = allLeagues.filter(l => l && !priorities.some(p => l.toLowerCase().includes(p)));

        return ["Tous", ...prioritized, ...others.slice(0, 15)];
    }, [matches, sportId]);

    const filtered = React.useMemo(() => {
        return matches.filter((m) => {
            const leagueOk = leagueFilter === "Tous" || m.league === leagueFilter;
            const statusOk = statusFilter === "Tous" || m.status === statusFilter;
            return leagueOk && statusOk;
        });
    }, [matches, leagueFilter, statusFilter]);

    if (!currentSport) {
        return (
            <div className="py-32 text-center">
                <h1 className="text-4xl font-black mb-4">Sport Introuvable</h1>
                <button onClick={() => router.push("/shop")} className="text-primary font-bold hover:underline">
                    Retour au shop
                </button>
            </div>
        );
    }

    const Icon = currentSport.icon;

    return (
        <div className="min-h-screen">

            {/* ─── VIDEO HEADER ─── */}
            <header className="relative h-[50vh] min-h-[400px] flex items-center justify-center overflow-hidden mb-12">
                {/* Video Background */}
                <div className="absolute inset-0 z-0 bg-zinc-950">
                    {videoUrl ? (
                        <video
                            autoPlay
                            loop
                            muted
                            playsInline
                            className="w-full h-full object-cover opacity-80 blur-[2px] will-change-transform"
                            style={{ transform: `translateY(${scrollY * 0.4}px)` }}
                            key={videoUrl} // Force reload on change
                        >
                            <source src={videoUrl} type="video/mp4" />
                        </video>
                    ) : (
                        <div className="w-full h-full bg-zinc-900" />
                    )}
                    {/* Subtle Gradient Overlays for Readability */}
                    <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/60" />
                    <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-background to-transparent" />
                </div>

                {/* Content */}
                <div className="relative z-10 text-center px-4 animate-fade-in-up">


                    <h1 className="text-6xl md:text-8xl font-black tracking-tighter uppercase italic text-white mb-2 text-shadow-sm">
                        {currentSport.label}
                    </h1>
                    <p className="text-white/60 font-bold tracking-widest uppercase text-sm">
                        Direct & Résultats
                    </p>
                </div>
            </header>

            <div className="container mx-auto px-4 pb-20 -mt-20 relative z-20">
                {/* Control Bar */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10 bg-card/80 backdrop-blur-xl p-4 rounded-[2rem] border border-white/10 shadow-clay">
                    {/* Day tabs */}
                    <div className="flex items-center gap-1 bg-muted/50 rounded-full p-1 w-fit">
                        <button
                            onClick={() => setDayOffset((d) => d - 1)}
                            className="p-1.5 rounded-full hover:bg-background transition-colors"
                        >
                            <ChevronLeft className="h-4 w-4" />
                        </button>
                        {[-1, 0, 1].map((off) => (
                            <button
                                key={off}
                                onClick={() => setDayOffset(off)}
                                className={`px-4 py-1.5 rounded-full text-sm font-bold transition-all ${dayOffset === off
                                    ? "bg-background shadow text-foreground"
                                    : "text-muted-foreground hover:text-foreground"
                                    }`}
                            >
                                {getDayLabel(off)}
                            </button>
                        ))}
                        <button
                            onClick={() => setDayOffset((d) => d + 1)}
                            className="p-1.5 rounded-full hover:bg-background transition-colors"
                        >
                            <ChevronRight className="h-4 w-4" />
                        </button>
                    </div>

                    {/* Refresh & Filters */}
                    <div className="flex gap-2 flex-wrap items-center">
                        <button
                            onClick={() => fetchMatches()}
                            disabled={loading}
                            className="flex items-center gap-2 rounded-full px-4 py-2 text-xs font-black uppercase tracking-widest bg-primary/10 text-primary border border-primary/20 hover:bg-primary hover:text-white transition-all disabled:opacity-50"
                        >
                            <RotateCcw className={`h-3 w-3 ${loading ? "animate-spin" : ""}`} />
                            Charger les données
                        </button>
                        <div className="h-6 w-px bg-white/10 mx-2 hidden md:block" />
                        {["Tous", "LIVE", "FT", "Upcoming"].map((s) => (
                            <button
                                key={s}
                                onClick={() => setStatusFilter(s)}
                                className={`rounded-full px-4 py-2 text-xs font-bold transition-all border ${statusFilter === s
                                    ? "bg-primary text-primary-foreground border-primary"
                                    : "border-border bg-background text-muted-foreground hover:border-primary/40"
                                    }`}
                            >
                                {s === "LIVE" ? "Live" : s === "FT" ? "Terminés" : s === "Upcoming" ? "À venir" : "Tous"}
                            </button>
                        ))}
                    </div>
                </div>

                {/* League filter */}
                {leagues.length > 1 && (
                    <div className="mb-10 overflow-x-auto pb-2 scrollbar-hide">
                        <div className="flex gap-2 whitespace-nowrap">
                            {leagues.map((l) => (
                                <button
                                    key={l}
                                    onClick={() => setLeagueFilter(l)}
                                    className={`rounded-full px-4 py-2 text-xs font-bold transition-all border ${leagueFilter === l
                                        ? "bg-foreground text-background border-foreground"
                                        : "border-border bg-card/50 text-muted-foreground hover:border-primary/40"
                                        }`}
                                >
                                    {l}
                                </button>
                            ))}
                        </div>
                    </div>
                )}

                {/* States */}
                {loading && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 animate-pulse">
                        {[...Array(8)].map((_, i) => (
                            <MatchCardSkeleton key={i} />
                        ))}
                    </div>
                )}

                {!loading && error && (
                    <div className="flex flex-col items-center justify-center py-32 gap-4">
                        <AlertCircle className="h-12 w-12 text-destructive" />
                        <p className="text-destructive font-bold">{error}</p>
                    </div>
                )}

                {!loading && !error && filtered.length === 0 && (
                    <div className="flex flex-col items-center justify-center py-32 gap-3 text-center">
                        <Icon className="h-16 w-16 text-muted-foreground/30" />
                        <p className="font-black text-xl uppercase tracking-tight">Aucun match trouvé</p>
                        <p className="text-muted-foreground text-sm">Essaie un autre filtre ou un autre jour.</p>
                    </div>
                )}

                {!loading && !error && filtered.length > 0 && (
                    <div className="space-y-12">
                        <div>
                            <p className="text-xs text-muted-foreground font-bold mb-6 flex items-center gap-2">
                                <Activity className="h-3 w-3" />
                                {filtered.length} match{filtered.length > 1 ? "s" : ""} trouvé{filtered.length > 1 ? "s" : ""}
                            </p>
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                                {filtered.map((match) => (
                                    <MatchCard key={match.id} match={match} />
                                ))}
                                {loadMoreLoading && [...Array(4)].map((_, i) => (
                                    <MatchCardSkeleton key={`load-more-${i}`} />
                                ))}
                            </div>
                        </div>

                        {/* Load More Button */}
                        {hasNextPage && (
                            <div className="flex justify-center pt-8">
                                <button
                                    onClick={handleLoadMore}
                                    disabled={loadMoreLoading}
                                    className="group relative flex items-center gap-3 px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl transition-all duration-300 hover:scale-105 active:scale-95 disabled:opacity-50 disabled:pointer-events-none overflow-hidden"
                                >
                                    <div className="absolute inset-0 bg-gradient-to-r from-primary/20 via-transparent to-primary/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />

                                    {loadMoreLoading ? (
                                        <Timer className="h-5 w-5 animate-spin text-primary" />
                                    ) : (
                                        <Zap className="h-5 w-5 text-primary group-hover:animate-pulse" />
                                    )}

                                    <span className="text-sm font-black uppercase italic tracking-tighter">
                                        {loadMoreLoading ? "Chargement..." : "Charger Plus de Contenu"}
                                    </span>

                                    <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-primary group-hover:w-full transition-all duration-500" />
                                </button>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}
