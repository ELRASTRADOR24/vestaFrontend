"use client";

import * as React from "react";
import Image from "next/image";
import {
    Users, Calendar, MapPin, Trophy, ArrowLeft, Activity, Sparkles, Shield, Info
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

import { useParams } from "next/navigation";

interface SquadMember {
    id: number;
    name: string;
    position: string;
    nationality: string;
}

interface TeamData {
    id: number;
    name: string;
    shortName: string;
    crest: string;
    founded: number;
    venue: string;
    code?: string;
    country?: string;
    stadium?: {
        name: string;
        city: string;
        capacity: number;
        surface: string;
        image: string;
        address: string;
    };
    colors: string;
    squad: SquadMember[];
    coach?: {
        name: string;
        photo: string;
        nationality: string;
        age: number;
    };
    trophies?: {
        league: string;
        country: string;
        season: string;
        place: string;
    }[];
}

export default function TeamDetailPage() {
    const { id } = useParams<{ id: string }>();
    const [team, setTeam] = React.useState<TeamData | null>(null);
    const [loading, setLoading] = React.useState(true);
    const [error, setError] = React.useState<string | null>(null);

    React.useEffect(() => {
        if (!id) return;
        const fetchTeam = async () => {
            try {
                const response = await fetch(`/api/teams/${id}`);
                if (!response.ok) throw new Error("Erreur de récupération de l'équipe");
                const data = await response.json();
                setTeam(data);
            } catch (err) {
                console.error(err);
                setError(err instanceof Error ? err.message : "Erreur inconnue");
            } finally {
                setLoading(false);
            }
        };
        fetchTeam();
    }, [id]);

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center py-48 gap-6">
                <div className="relative h-20 w-20 flex items-center justify-center">
                    <Activity className="h-full w-full animate-spin text-primary opacity-20" />
                    <Sparkles className="absolute h-8 w-8 text-primary animate-pulse" />
                </div>
                <h2 className="text-3xl font-black animate-pulse uppercase tracking-tighter italic">Chargement du Squad...</h2>
            </div>
        );
    }

    if (error || !team) {
        return (
            <div className="py-20 text-center">
                <p className="text-red-500 font-black uppercase tracking-widest">{error || "Équipe introuvable"}</p>
                <Button asChild className="mt-8 rounded-2xl bg-primary text-white font-black uppercase tracking-widest px-8">
                    <Link href="/stats">Retour aux Stats</Link>
                </Button>
            </div>
        );
    }

    // Group players by position
    const positions = {
        "Goalkeeper": team.squad.filter(p => p.position === "Goalkeeper"),
        "Defence": team.squad.filter(p => p.position === "Defence"),
        "Midfield": team.squad.filter(p => p.position === "Midfield"),
        "Offence": team.squad.filter(p => p.position === "Offence" || p.position === "Forward"),
    };

    return (
        <div className="py-12 md:py-20 max-w-7xl mx-auto px-4">
            {/* Header / Hero */}
            <header className="mb-16 relative">
                <Button asChild variant="ghost" className="mb-8 hover:bg-primary/10 hover:text-primary transition-all rounded-xl pl-2 font-black uppercase text-[10px] tracking-widest">
                    <Link href="/stats">
                        <ArrowLeft className="h-4 w-4 mr-2" /> Retour Stats
                    </Link>
                </Button>

                <div className="flex flex-col md:flex-row items-center gap-10 md:gap-16">
                    <div className="relative h-48 w-48 md:h-64 md:w-64 bg-card rounded-[3rem] p-8 shadow-clay flex items-center justify-center border border-border group overflow-hidden">
                        <div className="absolute inset-0 bg-primary/5 rounded-full blur-3xl -z-10 group-hover:bg-primary/10 transition-colors" />
                        <Image src={team.crest} alt={team.name} width={200} height={200} className="object-contain" />
                    </div>

                    <div className="text-center md:text-left">
                        <div className="flex flex-wrap justify-center md:justify-start gap-2 mb-4">
                            {team.country && (
                                <span className="px-3 py-1 rounded-lg bg-white/5 border border-white/10 text-[9px] font-black uppercase tracking-[0.2em] text-white/40">
                                    {team.country}
                                </span>
                            )}
                            {team.code && (
                                <span className="px-3 py-1 rounded-lg bg-primary/10 border border-primary/20 text-[9px] font-black uppercase tracking-[0.2em] text-primary">
                                    {team.code}
                                </span>
                            )}
                        </div>
                        <h1 className="text-5xl md:text-8xl font-black tracking-tighter uppercase italic leading-none mb-6">
                            {team.name}
                        </h1>
                        <div className="flex flex-wrap justify-center md:justify-start gap-3">
                            <span className="px-5 py-2 rounded-2xl bg-primary/10 border border-primary/20 text-primary font-black uppercase text-[10px] tracking-widest flex items-center gap-2 shadow-clay-small">
                                <Calendar className="h-3 w-3" /> Fondé en {team.founded}
                            </span>
                            <span className="px-5 py-2 rounded-2xl bg-card border border-border text-muted-foreground font-black uppercase text-[10px] tracking-widest flex items-center gap-2 shadow-clay-small">
                                <MapPin className="h-3 w-3" /> {team.stadium?.city || team.venue}
                            </span>
                        </div>
                    </div>
                </div>
            </header>

            {/* Stadium Section */}
            {team.stadium && (
                <section className="mb-20">
                    <div className="flex items-center gap-4 mb-8">
                        <div className="p-3 rounded-2xl bg-primary/10 border border-primary/20 shadow-clay-small">
                            <Trophy className="h-7 w-7 text-primary" />
                        </div>
                        <h2 className="text-4xl font-black uppercase tracking-tighter italic">Le Sanctuaire</h2>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        <div className="lg:col-span-2 relative h-[300px] md:h-[450px] rounded-[3rem] overflow-hidden border border-border shadow-2xl group">
                            <Image
                                src={team.stadium.image}
                                alt={team.stadium.name}
                                fill
                                className="object-cover transition-transform duration-1000 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                            <div className="absolute bottom-8 left-8 right-8">
                                <h3 className="text-3xl font-black text-white uppercase tracking-tighter italic mb-2">{team.stadium.name}</h3>
                                <p className="text-white/60 font-bold uppercase text-xs tracking-[0.2em] flex items-center gap-2">
                                    <MapPin className="h-3 w-3 text-primary" /> {team.stadium.address}, {team.stadium.city}
                                </p>
                            </div>
                        </div>

                        <div className="flex flex-col gap-4">
                            <div className="flex-1 bg-card border border-border rounded-[2.5rem] p-8 shadow-clay-small relative overflow-hidden group">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl -mr-16 -mt-16 group-hover:bg-primary/10 transition-colors" />
                                <div className="relative z-10">
                                    <p className="text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground mb-4">Capacité</p>
                                    <p className="text-5xl font-black text-primary tracking-tighter tabular-nums mb-1">
                                        {team.stadium.capacity.toLocaleString()}
                                    </p>
                                    <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest opacity-60">Spectateurs</p>
                                </div>
                            </div>

                            <div className="flex-1 bg-card border border-border rounded-[2.5rem] p-8 shadow-clay-small relative overflow-hidden group">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-secondary/5 rounded-full blur-3xl -mr-16 -mt-16 group-hover:bg-secondary/10 transition-colors" />
                                <div className="relative z-10">
                                    <p className="text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground mb-4">Surface</p>
                                    <p className="text-4xl font-black text-foreground uppercase tracking-tighter mb-1">
                                        {team.stadium.surface}
                                    </p>
                                    <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest opacity-60">Naturel / Hybride</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            )}

            {/* Coach & Trophies Row */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-20">
                {/* Coach Section */}
                {team.coach && (
                    <section>
                        <div className="flex items-center gap-4 mb-8">
                            <div className="p-3 rounded-2xl bg-secondary/10 border border-secondary/20 shadow-clay-small">
                                <Users className="h-7 w-7 text-secondary" />
                            </div>
                            <h2 className="text-4xl font-black uppercase tracking-tighter italic">L&apos;Entraîneur</h2>
                        </div>
                        <div className="bg-card border border-border rounded-[2.5rem] p-8 shadow-clay-small flex items-center gap-8 group relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-secondary/5 rounded-full blur-3xl -mr-16 -mt-16 group-hover:bg-secondary/10 transition-colors" />
                            <div className="relative h-32 w-32 rounded-full overflow-hidden border-4 border-background shadow-clay flex-shrink-0">
                                <Image src={team.coach.photo} alt={team.coach.name} fill className="object-cover" />
                            </div>
                            <div>
                                <h3 className="text-3xl font-black uppercase tracking-tighter italic group-hover:text-secondary transition-colors">{team.coach.name}</h3>
                                <p className="text-sm font-bold text-muted-foreground uppercase tracking-widest flex items-center gap-2 mt-2">
                                    <span className="opacity-60">{team.coach.nationality}</span>
                                    <span className="w-1.5 h-1.5 rounded-full bg-secondary/30" />
                                    <span className="opacity-60">{team.coach.age} Ans</span>
                                </p>
                            </div>
                        </div>
                    </section>
                )}

                {/* Trophies Section */}
                {team.trophies && team.trophies.length > 0 && (
                    <section>
                        <div className="flex items-center gap-4 mb-8">
                            <div className="p-3 rounded-2xl bg-orange-500/10 border border-orange-500/20 shadow-clay-small">
                                <Trophy className="h-7 w-7 text-orange-500" />
                            </div>
                            <h2 className="text-4xl font-black uppercase tracking-tighter italic">Palmarès</h2>
                        </div>
                        <div className="bg-card border border-border rounded-[2.5rem] p-8 shadow-clay-small flex flex-wrap gap-4 overflow-y-auto max-h-[160px] scrollbar-hide">
                            {team.trophies.slice(0, 8).map((t, idx) => (
                                <div key={idx} className="px-4 py-2 rounded-xl bg-orange-500/5 border border-orange-500/10 flex flex-col">
                                    <span className="text-[10px] font-black uppercase tracking-widest text-orange-500">{t.league}</span>
                                    <span className="text-[9px] font-bold text-muted-foreground/60">{t.season} · {t.place}</span>
                                </div>
                            ))}
                        </div>
                    </section>
                )}
            </div>

            {/* Squad Section */}
            <section className="space-y-12">
                <div className="flex items-center gap-4">
                    <div className="p-3 rounded-2xl bg-secondary/10 border border-secondary/20 shadow-clay-small">
                        <Users className="h-7 w-7 text-secondary" />
                    </div>
                    <h2 className="text-4xl font-black uppercase tracking-tighter italic">L&apos;Effectif</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {Object.entries(positions).map(([pos, players]) => (
                        <div key={pos} className="space-y-6">
                            <h3 className="font-black uppercase text-xs tracking-[0.3em] text-muted-foreground flex items-center gap-2 px-2">
                                <Shield className="h-3 w-3 text-primary/40" /> {pos}
                            </h3>
                            <div className="space-y-3">
                                {players.length > 0 ? (
                                    players.map(player => (
                                        <div
                                            key={player.id}
                                            className="bg-card border border-border p-5 rounded-3xl shadow-clay-small hover:-translate-y-1 transition-all hover:border-primary/20 group cursor-default"
                                        >
                                            <p className="font-black uppercase tracking-tight text-sm group-hover:text-primary transition-colors">{player.name}</p>
                                            <p className="text-[9px] font-black uppercase tracking-widest text-muted-foreground mt-1 opacity-60">{player.nationality}</p>
                                        </div>
                                    ))
                                ) : (
                                    <div className="px-5 py-4 rounded-3xl border border-dashed border-border flex items-center gap-3 text-muted-foreground/40">
                                        <Info className="h-4 w-4" />
                                        <span className="text-[10px] font-bold uppercase tracking-widest">Aucun joueur</span>
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
}
