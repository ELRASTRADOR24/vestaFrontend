"use client";

import React, { useEffect, useState } from "react";
import { API_URL } from "@/app/config";
import { Brain, TrendingUp, AlertTriangle, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface Prediction {
    winner: { id: number | null; name: string | null; comment: string | null };
    win_or_draw: boolean;
    under_over: string | null;
    goals: { home: string | null; away: string | null };
    advice: string;
    percent: { home: string; draw: string; away: string };
}

export function MatchPredictions({ fixtureId }: { fixtureId: string }) {
    const [prediction, setPrediction] = useState<Prediction | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!fixtureId || fixtureId.startsWith("mock") || fixtureId.startsWith("fd-")) {
            setLoading(false);
            return;
        }

        const fetchPrediction = async () => {
            try {
                const res = await fetch(`${API_URL}/match/${fixtureId}/predictions`);
                if (res.ok) {
                    const data = await res.json();
                    setPrediction(data);
                }
            } catch (e) {
                console.error("Failed to load predictions", e);
            } finally {
                setLoading(false);
            }
        };

        fetchPrediction();
    }, [fixtureId]);

    if (loading) return (
        <div className="glass-panel h-48 animate-pulse rounded-3xl mx-4 my-6 flex items-center justify-center">
            <Brain className="h-10 w-10 text-primary/30 animate-pulse" />
        </div>
    );

    if (!prediction) return null;

    const homePct = parseInt(prediction.percent.home.replace("%", ""));
    const drawPct = parseInt(prediction.percent.draw.replace("%", ""));
    const awayPct = parseInt(prediction.percent.away.replace("%", ""));

    const maxConfidence = Math.max(homePct, awayPct, drawPct);
    const winningSide = homePct === maxConfidence ? "HOME" : awayPct === maxConfidence ? "AWAY" : "DRAW";

    // Dynamic accent color based on confidence
    const getConfidenceColor = (pct: number) => {
        if (pct >= 70) return "text-emerald-400";
        if (pct >= 50) return "text-primary";
        return "text-yellow-400";
    };

    return (
        <div className="mx-4 my-8 relative group">
            {/* Glow effect behind the card */}
            <div className="absolute -inset-1 bg-gradient-to-r from-primary/20 via-blue-500/20 to-purple-500/20 rounded-[2rem] blur-xl opacity-50 group-hover:opacity-100 transition duration-1000"></div>

            <div className="glass-card p-6 relative overflow-hidden backdrop-blur-2xl border border-white/10">
                {/* Background decoration */}
                <div className="absolute -top-12 -right-12 p-8 opacity-[0.03] rotate-12">
                    <Brain className="h-64 w-64" />
                </div>

                {/* Header */}
                <div className="flex items-center gap-3 mb-6 relative z-10">
                    <div className="p-2.5 rounded-2xl bg-primary/10 border border-primary/20 shadow-[0_0_15px_rgba(56,189,248,0.3)]">
                        <Brain className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                        <h3 className="text-sm font-black uppercase tracking-[0.2em] text-white">
                            Vesta <span className="text-primary">Intelligence</span>
                        </h3>
                        <div className="flex items-center gap-2 text-[10px] uppercase font-bold text-white/50 tracking-wider mt-0.5">
                            <TrendingUp className="h-3 w-3" />
                            AI Powered Analysis
                        </div>
                    </div>
                </div>

                {/* Main Advice */}
                <div className="mb-8 relative z-10">
                    <div className="flex flex-col gap-2">
                        <p className="text-2xl md:text-3xl font-black italic tracking-tight leading-tight text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-white/70">
                            &quot;{prediction.advice}&quot;
                        </p>

                        <div className="flex items-center gap-4 mt-2">
                            <div className={cn(
                                "flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider border",
                                maxConfidence >= 70
                                    ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400"
                                    : "bg-primary/10 border-primary/30 text-primary"
                            )}>
                                {maxConfidence >= 70 ? <CheckCircle2 className="h-3.5 w-3.5" /> : <TrendingUp className="h-3.5 w-3.5" />}
                                {maxConfidence}% Confidence
                            </div>

                            {prediction.under_over && (
                                <div className="text-xs font-bold text-white/40 uppercase tracking-widest">
                                    {prediction.under_over}
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Probability Bar */}
                <div className="space-y-3 relative z-10">
                    <div className="flex justify-between items-end mb-2">
                        <span className="text-[10px] font-bold uppercase tracking-widest text-white/40">Win Probability</span>
                    </div>

                    <div className="h-3 w-full flex rounded-full overflow-hidden bg-black/40 backdrop-blur-sm p-0.5 border border-white/5">
                        {/* Home */}
                        <div
                            style={{ width: `${homePct}%` }}
                            className="h-full rounded-l-full bg-gradient-to-r from-blue-600 to-blue-400 relative group/bar hover:brightness-110 transition-all"
                        >
                            {homePct > 15 && <span className="absolute inset-0 flex items-center justify-center text-[9px] font-black text-white/90">{homePct}%</span>}
                        </div>

                        {/* Draw */}
                        <div
                            style={{ width: `${drawPct}%` }}
                            className="h-full bg-zinc-700/80 relative group/bar hover:brightness-110 transition-all border-x border-black/20"
                        >
                            {drawPct > 15 && <span className="absolute inset-0 flex items-center justify-center text-[9px] font-black text-white/50">{drawPct}%</span>}
                        </div>

                        {/* Away */}
                        <div
                            style={{ width: `${awayPct}%` }}
                            className="h-full rounded-r-full bg-gradient-to-r from-red-400 to-red-600 relative group/bar hover:brightness-110 transition-all"
                        >
                            {awayPct > 15 && <span className="absolute inset-0 flex items-center justify-center text-[9px] font-black text-white/90">{awayPct}%</span>}
                        </div>
                    </div>

                    <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest pt-1">
                        <div className="flex flex-col items-start gap-0.5">
                            <span className={cn("transition-colors", winningSide === "HOME" ? "text-blue-400 glow-blue text-xs" : "text-white/30")}>Home</span>
                            <span className="text-white/20">1</span>
                        </div>
                        <div className="flex flex-col items-center gap-0.5">
                            <span className={cn("transition-colors", winningSide === "DRAW" ? "text-zinc-400 text-xs" : "text-white/30")}>Draw</span>
                            <span className="text-white/20">X</span>
                        </div>
                        <div className="flex flex-col items-end gap-0.5">
                            <span className={cn("transition-colors", winningSide === "AWAY" ? "text-red-400 glow-red text-xs" : "text-white/30")}>Away</span>
                            <span className="text-white/20">2</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
