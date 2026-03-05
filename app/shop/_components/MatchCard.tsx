"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { Star, Trophy, Activity, CheckCircle2, Clock } from "lucide-react";
import { useFavorites } from "@/app/context/FavoritesContext";
import { Match } from "@/app/context/types";

export function MatchCard({ match }: { match: Match }) {
    const { addToFavorites, removeFromFavorites, isFavorite } = useFavorites();
    const favorited = isFavorite(match.id);

    const handleToggle = (e: React.MouseEvent) => {
        e.preventDefault();
        favorited ? removeFromFavorites(match.id) : addToFavorites(match);
    };

    return (
        <div className="group relative h-48 w-full transition-all hover:-translate-y-2 duration-500">
            {/* Glow Effect behind card */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-transparent blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-[2.5rem]" />

            <Link href={`/match/${match.id}`} className="block h-full relative z-10">
                <div className="h-full flex flex-col justify-between glass-card p-5 overflow-hidden group-hover:bg-white/10 group-hover:border-primary/30 rounded-[2.5rem]">

                    {/* Header: League & Status */}
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-white/60 group-hover:text-primary transition-colors">
                            <Trophy className="h-3 w-3" />
                            <span className="truncate max-w-[120px]">{match.league}</span>
                        </div>

                        {/* Status Indicator */}
                        <div className="flex items-center gap-2">
                            {match.status === "LIVE" && (
                                <div className="flex items-center gap-1.5">
                                    <span className="relative flex h-2 w-2">
                                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-75" />
                                        <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500" />
                                    </span>
                                    <span className="text-[10px] font-black text-red-500 animate-pulse">LIVE</span>
                                </div>
                            )}
                            {match.status === "FT" && <span className="text-[10px] font-bold text-white/40">FT</span>}
                            {match.status === "Upcoming" && (
                                <span className="text-[10px] font-bold text-white/80 glass-panel px-2 py-0.5 rounded-full">
                                    {match.time}
                                </span>
                            )}
                        </div>
                    </div>

                    {/* Main Content: Teams & Score */}
                    <div className="flex items-center justify-between gap-2 mt-2">
                        {/* Home Team */}
                        <div className="flex flex-col items-center gap-3 flex-1">
                            <div className="relative h-14 w-14 transition-transform group-hover:scale-110 duration-300">
                                {match.homeLogo ? (
                                    <Image src={match.homeLogo} alt={match.homeTeam} fill className="object-contain drop-shadow-[0_0_15px_rgba(255,255,255,0.2)]" unoptimized />
                                ) : (
                                    <div className="h-full w-full rounded-full glass-panel flex items-center justify-center">
                                        <Activity className="h-6 w-6 text-white/40" />
                                    </div>
                                )}
                            </div>
                            <span className="text-xs font-black uppercase text-center text-white/90 leading-tight text-shadow-sm">
                                {match.homeTeam.substring(0, 12)}
                            </span>
                        </div>

                        {/* Middle: Score or VS */}
                        <div className="flex flex-col items-center justify-center min-w-[60px]">
                            {match.status === "Upcoming" ? (
                                <span className="text-2xl font-black text-white/20 italic">VS</span>
                            ) : (
                                <div className="flex items-center gap-1">
                                    <span className="text-4xl font-black text-white tracking-tighter tabular-nums text-shadow-glow group-hover:scale-110 group-hover:text-primary transition-all duration-500">
                                        {match.score.split('-')[0]}
                                    </span>
                                    <span className="text-white/40 text-xl font-light group-hover:scale-125 transition-transform">-</span>
                                    <span className="text-4xl font-black text-white tracking-tighter tabular-nums text-shadow-glow group-hover:scale-110 group-hover:text-primary transition-all duration-500">
                                        {match.score.split('-')[1]}
                                    </span>
                                </div>
                            )}
                            {match.status === "LIVE" && (
                                <span className="text-[9px] font-bold text-red-500 mt-1 animate-pulse tracking-widest">
                                    {match.time ?? "LIVE"}
                                </span>
                            )}
                        </div>

                        {/* Away Team */}
                        <div className="flex flex-col items-center gap-3 flex-1">
                            <div className="relative h-14 w-14 transition-transform group-hover:scale-110 duration-300">
                                {match.awayLogo ? (
                                    <Image src={match.awayLogo} alt={match.awayTeam} fill className="object-contain drop-shadow-[0_0_15px_rgba(255,255,255,0.2)]" unoptimized />
                                ) : (
                                    <div className="h-full w-full rounded-full glass-panel flex items-center justify-center">
                                        <Activity className="h-6 w-6 text-white/40" />
                                    </div>
                                )}
                            </div>
                            <span className="text-xs font-black uppercase text-center text-white/90 leading-tight text-shadow-sm">
                                {match.awayTeam.substring(0, 12)}
                            </span>
                        </div>
                    </div>

                    {/* Footer / Star */}
                    <div className="flex justify-center mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <div className="h-1 w-12 rounded-full bg-white/20 group-hover:bg-primary/80 transition-colors shadow-[0_0_10px_currentColor]" />
                    </div>
                </div>
            </Link>

            {/* Favorite Button (Floating) */}
            <button
                onClick={handleToggle}
                className="absolute top-4 left-4 z-20 opacity-0 group-hover:opacity-100 transition-all duration-300 hover:scale-110 focus:opacity-100"
                aria-label="Favori"
            >
                <Star className={`h-5 w-5 drop-shadow-lg ${favorited ? "fill-yellow-400 text-yellow-400" : "text-white/30 hover:text-white"}`} />
            </button>
        </div>
    );
}

