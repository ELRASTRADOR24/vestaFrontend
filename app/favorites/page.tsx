"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { Star, ArrowRight, Trophy, Calendar } from "lucide-react";
import { useFavorites } from "@/app/context/FavoritesContext";
import { Match } from "@/app/context/types";
import { Button } from "@/components/ui/button";

function FavoriteCard({ match, onRemove }: { match: Match; onRemove: () => void }) {
    const isLive = match.status === "LIVE";
    const isFT = match.status === "FT";

    return (
        <div className="group relative glass-card rounded-[2.5rem] border-white/5 bg-white/[0.02] overflow-hidden transition-all duration-500 hover:border-primary/40 hover:shadow-[0_0_50px_rgba(var(--color-primary-rgb),0.1)] hover:-translate-y-2">
            {/* Background Glow */}
            <div className="absolute inset-0 bg-primary/5 blur-3xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700 -z-10" />

            {/* Remove button */}
            <button
                onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    onRemove();
                }}
                className="absolute top-4 left-4 z-20 p-2.5 rounded-full glass-panel border border-white/10 transition-all hover:scale-110 hover:bg-red-500/20 hover:border-red-500/30 group/btn"
                aria-label="Retirer des favoris"
                title="Retirer des favoris"
            >
                <Star className="h-4 w-4 fill-yellow-400 text-yellow-400 transition-all group-hover/btn:fill-red-400 group-hover/btn:text-red-400 drop-shadow-[0_0_8px_rgba(250,204,21,0.4)]" />
            </button>

            {/* Status badge */}
            <div className="absolute top-4 right-4 z-20">
                {isLive && (
                    <div className="flex items-center gap-2 rounded-full glass-panel border-red-500/30 px-3 py-1 text-[10px] font-black text-red-500 shadow-[0_0_15px_rgba(239,68,68,0.3)] animate-pulse">
                        <span className="relative flex h-1.5 w-1.5">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75" />
                            <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-red-500" />
                        </span>
                        {match.time ?? "LIVE"}
                    </div>
                )}
                {isFT && (
                    <div className="rounded-full glass-panel border-white/10 px-3 py-1 text-[10px] font-black text-white/40 uppercase tracking-widest">FT</div>
                )}
                {!isLive && !isFT && (
                    <div className="rounded-full glass-panel border-primary/20 px-3 py-1 text-[10px] font-black text-primary uppercase tracking-widest">{match.time ?? "—"}</div>
                )}
            </div>

            <Link href={`/match/${match.id}`} className="block">
                <div className="flex items-center justify-around px-6 pt-12 pb-8 gap-4">
                    {/* Home */}
                    <div className="flex flex-col items-center gap-3 flex-1 min-w-0">
                        <div className="relative h-16 w-16 flex-shrink-0 drop-shadow-2xl">
                            {match.homeLogo ? (
                                <Image src={match.homeLogo} alt={match.homeTeam} fill className="object-contain" unoptimized />
                            ) : (
                                <div className="h-16 w-16 rounded-2xl glass-panel border-white/5 flex items-center justify-center text-xl font-black text-white/20">
                                    {match.homeTeam.charAt(0)}
                                </div>
                            )}
                        </div>
                        <span className="text-[10px] font-black uppercase tracking-widest text-center leading-tight line-clamp-1 text-white/60 group-hover:text-white transition-colors">
                            {match.homeTeam}
                        </span>
                    </div>

                    {/* Score */}
                    <div className="flex flex-col items-center gap-1 flex-shrink-0 px-2 relative z-10">
                        <span className="text-4xl font-black text-white tabular-nums tracking-tighter drop-shadow-2xl group-hover:scale-110 transition-transform">
                            {match.score}
                        </span>
                        <span className="text-[9px] uppercase text-white/20 font-black tracking-[0.2em] italic">
                            {isFT ? "Final Result" : isLive ? "Momentum" : match.date ?? ""}
                        </span>
                    </div>

                    {/* Away */}
                    <div className="flex flex-col items-center gap-3 flex-1 min-w-0">
                        <div className="relative h-16 w-16 flex-shrink-0 drop-shadow-2xl">
                            {match.awayLogo ? (
                                <Image src={match.awayLogo} alt={match.awayTeam} fill className="object-contain" unoptimized />
                            ) : (
                                <div className="h-16 w-16 rounded-2xl glass-panel border-white/5 flex items-center justify-center text-xl font-black text-white/20">
                                    {match.awayTeam.charAt(0)}
                                </div>
                            )}
                        </div>
                        <span className="text-[10px] font-black uppercase tracking-widest text-center leading-tight line-clamp-1 text-white/60 group-hover:text-white transition-colors">
                            {match.awayTeam}
                        </span>
                    </div>
                </div>

                {/* League + date footer */}
                <div className="flex items-center justify-between px-6 pb-6 text-[9px] text-white/30 font-black uppercase tracking-[0.2em]">
                    <div className="flex items-center gap-2 truncate group-hover:text-primary/60 transition-colors">
                        <Trophy className="h-3 w-3 flex-shrink-0" />
                        <span className="truncate">{match.league}</span>
                    </div>
                    {match.date && (
                        <div className="flex items-center gap-1.5 flex-shrink-0 ml-2">
                            <Calendar className="h-3 w-3" />
                            <span>{match.date}</span>
                        </div>
                    )}
                </div>
            </Link>
        </div>
    );
}

export default function FavoritesPage() {
    const { favorites, removeFromFavorites } = useFavorites();

    if (favorites.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center py-40 text-center gap-8 px-4">
                <div className="relative">
                    <div className="absolute inset-0 bg-yellow-400/20 blur-[60px] rounded-full animate-pulse" />
                    <div className="relative flex h-24 w-24 items-center justify-center rounded-[2rem] glass-panel border border-yellow-400/20 shadow-2xl">
                        <Star className="h-10 w-10 text-yellow-400 fill-yellow-400/20 drop-shadow-[0_0_15px_rgba(250,204,21,0.5)]" />
                    </div>
                </div>
                <div className="space-y-4">
                    <h1 className="text-4xl md:text-5xl font-black tracking-tighter uppercase italic leading-none">Safe Haven Empty</h1>
                    <p className="text-white/40 max-w-xs font-bold text-sm italic">
                        Initialize your watchlist by tagging critical matches with the ⭐ icon throughout the arena.
                    </p>
                </div>
                <Button asChild className="h-14 px-8 rounded-2xl bg-white text-black hover:bg-white/90 font-black uppercase tracking-widest transition-transform hover:scale-105 shadow-2xl">
                    <Link href="/shop" className="flex items-center gap-3">
                        Enter the Arena <ArrowRight className="h-5 w-5" />
                    </Link>
                </Button>
            </div>
        );
    }

    return (
        <div className="py-12 md:py-20 max-w-7xl mx-auto px-4">
            <header className="mb-14 relative group">
                {/* Header Ambient Glow */}
                <div className="absolute -top-10 -left-10 w-40 h-40 bg-yellow-400/5 blur-[80px] rounded-full -z-10" />

                <div className="flex flex-wrap items-end gap-6 mb-4">
                    <div className="flex items-center gap-5">
                        <div className="p-4 rounded-2xl glass-panel border-yellow-400/10 shadow-xl group-hover:scale-110 transition-transform">
                            <Star className="h-8 w-8 fill-yellow-400 text-yellow-400 drop-shadow-[0_0_10px_rgba(250,204,21,0.6)]" />
                        </div>
                        <h1 className="text-5xl md:text-7xl font-black tracking-tighter uppercase italic text-transparent bg-clip-text bg-gradient-to-b from-white to-white/40 leading-none">
                            Priority Vault
                        </h1>
                    </div>
                    <div className="mb-1 glass-panel px-4 py-2 rounded-xl border-white/5 text-sm font-black text-white/50 tracking-widest">
                        TOTAL: <span className="text-yellow-500">{favorites.length}</span>
                    </div>
                </div>
                <p className="text-white/30 text-xs font-black uppercase tracking-[0.3em] inline-block border-l-2 border-yellow-400/50 pl-4 py-1 italic">
                    Verified real-time watchlist. Tag/Untag to synchronize.
                </p>
            </header>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                {favorites.map((match: Match) => (
                    <FavoriteCard
                        key={match.id}
                        match={match}
                        onRemove={() => removeFromFavorites(match.id)}
                    />
                ))}
            </div>
        </div>
    );
}
