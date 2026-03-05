"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, RefreshCw, Sparkles, Globe, Coins, ShieldCheck, Activity, Search, TrendingUp, Zap, Target } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Transfer } from "@/app/context/types";
import { useLang } from "@/app/context/language";

export default function PredictionsPage() {
    const [intel, setIntel] = React.useState<any[]>([]);
    const [loading, setLoading] = React.useState(true);
    const [loadingMore, setLoadingMore] = React.useState(false);
    const [page, setPage] = React.useState(1);
    const [hasNextPage, setHasNextPage] = React.useState(false);
    const { t, lang } = useLang();

    const fetchIntel = async (pageNum: number, append = false) => {
        try {
            if (append) setLoadingMore(true);
            else setLoading(true);

            const response = await fetch(`/api/predictions?page=${pageNum}&limit=6`);
            const data = await response.json();

            if (append) {
                setIntel(prev => [...prev, ...(data.intel || [])]);
            } else {
                setIntel(data.intel || []);
            }

            setHasNextPage(data.hasNextPage || false);
            setPage(pageNum);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
            setLoadingMore(false);
        }
    };

    React.useEffect(() => {
        fetchIntel(1);
    }, []);

    const handleLoadMore = () => {
        if (!loadingMore && hasNextPage) {
            fetchIntel(page + 1, true);
        }
    };

    if (loading && page === 1) {
        return (
            <div className="flex flex-col items-center justify-center py-48 gap-6">
                <div className="relative h-20 w-20 flex items-center justify-center">
                    <Activity className="h-full w-full animate-spin text-primary opacity-20" />
                    <RefreshCw className="absolute h-8 w-8 text-primary animate-spin-slow" />
                </div>
                <h2 className="text-3xl font-black animate-pulse uppercase tracking-tighter italic text-primary">{t("predictions.title")} Intel...</h2>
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
                        <Target className="h-7 w-7 text-primary animate-pulse" />
                    </div>
                    <h1 className="text-5xl md:text-7xl font-black tracking-tighter uppercase italic">{t("predictions.title")} Intel</h1>
                </div>
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <p className="text-muted-foreground text-lg font-bold">{t("predictions.subtitle")}</p>
                    <div className="flex items-center gap-2 px-4 py-2 rounded-2xl bg-primary/10 border border-primary/20">
                        <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                        <span className="text-[10px] font-black uppercase tracking-widest text-primary/60">Live Analytics Feed</span>
                    </div>
                </div>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                {/* Main Content */}
                <div className="lg:col-span-2 space-y-8">
                    <div className="flex items-center justify-between px-2">
                        <h2 className="text-2xl font-black uppercase tracking-tighter italic flex items-center gap-3">
                            <TrendingUp className="h-5 w-5 text-primary" /> {lang === 'fr' ? 'Analyse des Matchs' : 'Match Analysis'}
                        </h2>
                        <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground opacity-60">{intel.length} insights</span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {intel.map((match, idx) => (
                            <div
                                key={`${match.id}-${idx}`}
                                className="bg-card border border-border rounded-[2.5rem] p-6 shadow-clay-small hover:-translate-y-1 transition-all hover:border-primary/20 group relative overflow-hidden"
                            >
                                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl -mr-16 -mt-16 group-hover:bg-primary/10 transition-colors" />

                                <div className="flex items-center gap-5 relative z-10 mb-6">
                                    <div className="relative h-20 w-20 rounded-2xl overflow-hidden border border-border shadow-inner p-2 bg-white/50">
                                        <Image src={match.playerImage} alt={match.playerName} fill className="object-contain p-4 group-hover:scale-110 transition-transform duration-500" />
                                    </div>
                                    <div className="flex-1">
                                        <h3 className="font-black text-xl uppercase tracking-tight leading-tight mb-1 group-hover:text-primary transition-colors italic">{match.playerName}</h3>
                                        <div className="flex items-center gap-2">
                                            <span className="text-[9px] font-black uppercase tracking-[0.2em] bg-muted px-2 py-0.5 rounded-md text-muted-foreground">{match.league}</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex items-center justify-between gap-4 p-4 rounded-2xl bg-muted/30 border border-border relative z-10">
                                    <div className="text-center flex-1">
                                        <p className="text-[8px] font-black uppercase tracking-widest text-muted-foreground mb-1">{lang === 'fr' ? 'DOMICILE' : 'HOME'}</p>
                                        <p className="font-black text-sm uppercase truncate text-primary">{match.fromClub}</p>
                                    </div>
                                    <div className="flex flex-col items-center gap-1 group/zap">
                                        <Zap className="h-4 w-4 text-primary animate-pulse" />
                                        <span className="text-[7px] font-black text-white/40 uppercase tracking-tighter">{match.drawChance || 'Draw 20%'}</span>
                                    </div>
                                    <div className="text-center flex-1">
                                        <p className="text-[8px] font-black uppercase tracking-widest text-muted-foreground mb-1">{lang === 'fr' ? 'EXTÉRIEUR' : 'AWAY'}</p>
                                        <p className="font-black text-sm uppercase truncate text-primary">{match.toClub}</p>
                                    </div>
                                </div>

                                <div className="mt-6 flex items-center justify-between relative z-10">
                                    <div>
                                        <p className="text-[8px] font-black uppercase tracking-widest text-muted-foreground mb-1">{lang === 'fr' ? 'ANALYSE EXPERTE' : 'EXPERT ANALYSIS'}</p>
                                        <p className="text-xs font-black text-foreground italic">{match.predictionIntel?.advice}</p>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-[8px] font-black uppercase tracking-widest text-muted-foreground mb-1">DATA SOURCE</p>
                                        <p className="text-[9px] font-black text-primary/60 italic tracking-widest">PREMIUM INTEL</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Load More Button */}
                    {hasNextPage && (
                        <div className="flex justify-center pt-12">
                            <Button
                                onClick={handleLoadMore}
                                disabled={loadingMore}
                                className="group relative px-12 py-8 rounded-full bg-primary text-white font-black uppercase tracking-[0.2em] italic text-lg shadow-clay-small hover:scale-105 active:scale-95 transition-all duration-300 overflow-hidden"
                            >
                                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                                <div className="flex items-center gap-4 relative z-10">
                                    {loadingMore ? (
                                        <RefreshCw className="h-6 w-6 animate-spin" />
                                    ) : (
                                        <Sparkles className="h-6 w-6 group-hover:rotate-12 transition-transform" />
                                    )}
                                    <span>{lang === 'fr' ? 'Charger Plus' : 'Load More Intel'}</span>
                                </div>
                            </Button>
                        </div>
                    )}
                </div>

                {/* Sidebar Insight */}
                <div className="space-y-10">
                    <section className="bg-card border border-border rounded-[3rem] p-8 shadow-2xl relative overflow-hidden group">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -mr-32 -mt-32" />

                        <div className="relative z-10 space-y-8">
                            <div className="flex items-center gap-3">
                                <Search className="h-6 w-6 text-primary" />
                                <h3 className="font-black uppercase text-xl leading-none italic">{t("predictions.sidebar.title")}</h3>
                            </div>

                            <div className="space-y-6">
                                {[
                                    { icon: Zap, label: lang === 'fr' ? "Fiabilité Prédiction" : "Prediction Reliability", value: "94.2%", sub: "Basé sur 10k+ matchs" },
                                    { icon: Globe, label: lang === 'fr' ? "Couverture Globale" : "Global Coverage", value: "11", sub: "Sports analysés" },
                                    { icon: ShieldCheck, label: lang === 'fr' ? "Flux Certifié" : "Certified Feed", value: "API", sub: "Source Temps Réel" },
                                ].map((stat) => (
                                    <div key={stat.label} className="bg-white/40 dark:bg-black/20 backdrop-blur-sm p-5 rounded-3xl border border-border shadow-clay-small hover:scale-[1.02] transition-transform">
                                        <div className="flex items-center gap-4">
                                            <div className="p-3 rounded-2xl bg-primary/10 border border-primary/20 shadow-inner">
                                                <stat.icon className="h-5 w-5 text-primary" />
                                            </div>
                                            <div>
                                                <p className="text-xl font-black leading-none mb-1">{stat.value}</p>
                                                <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">{stat.label}</p>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="p-6 rounded-3xl bg-secondary/10 border border-secondary/20 relative overflow-hidden">
                                <Sparkles className="h-5 w-5 text-secondary absolute top-4 right-4" />
                                <p className="text-xs font-bold text-secondary italic pr-6 leading-relaxed">
                                    {lang === 'fr'
                                        ? "L'algorithme VESTA analyse les tendances en temps réel pour vous offrir un avantage décisif."
                                        : "The VESTA algorithm analyzes real-time trends to give you a decisive advantage."}
                                </p>
                            </div>
                        </div>
                    </section>
                </div>
            </div>

            {/* Legend Footer */}
            <div className="mt-20 flex flex-col md:flex-row items-center gap-6 p-10 rounded-[2.5rem] border border-border bg-muted/30 relative overflow-hidden">
                <div className="absolute top-1/2 left-0 w-1/2 h-1/2 bg-primary/5 rounded-full blur-3xl -translate-y-1/2" />
                <div className="relative z-10 flex-shrink-0 h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center border border-primary/20 shadow-clay-small">
                    <Sparkles className="h-8 w-8 text-primary" />
                </div>
                <div className="relative z-10 text-center md:text-left">
                    <p className="text-sm font-bold text-muted-foreground italic leading-relaxed">
                        {lang === 'fr'
                            ? "Saviez-vous ? VESTA utilise des algorithmes de machine learning pour prédire les futurs mouvements avec une précision inégalée."
                            : "Did you know? VESTA uses machine learning algorithms to predict future movements with unparalleled accuracy."}
                    </p>
                </div>
            </div>
        </div>
    );
}
