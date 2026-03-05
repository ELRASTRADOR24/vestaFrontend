"use client";

import * as React from "react";
import Image from "next/image";
import { Search, Globe, Trophy } from "lucide-react";
import { Input } from "@/components/ui/input";
import { API_URL } from "@/app/config";

interface League {
    id: number;
    name: string;
    type: string;
    logo: string;
    country: string;
}

export function LeagueSearch({ onSelect }: { onSelect: (id: string | number) => void }) {
    const [search, setSearch] = React.useState("");
    const [leagues, setLeagues] = React.useState<League[]>([]);
    const [loading, setLoading] = React.useState(false);

    React.useEffect(() => {
        const fetchLeagues = async () => {
            if (search.length < 2) {
                setLeagues([]);
                return;
            }
            setLoading(true);
            try {
                const res = await fetch(`${API_URL}/leagues?search=${search}`);
                const data = await res.json();
                setLeagues(data);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        const timer = setTimeout(fetchLeagues, 500);
        return () => clearTimeout(timer);
    }, [search]);

    return (
        <div className="space-y-4">
            <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground opacity-50" />
                <Input
                    placeholder="Rechercher une compétition (ex: EPL, La Liga, Brazil...)"
                    className="pl-12 rounded-2xl bg-card border-border shadow-clay-small h-14 font-black uppercase text-xs tracking-widest placeholder:text-muted-foreground/30"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
                {loading && (
                    <div className="absolute right-4 top-1/2 -translate-y-1/2">
                        <div className="h-4 w-4 border-2 border-primary border-t-transparent animate-spin rounded-full" />
                    </div>
                )}
            </div>

            {leagues.length > 0 && (
                <div className="bg-card border border-border rounded-3xl p-2 shadow-2xl space-y-1 animate-in fade-in slide-in-from-top-4 duration-300 z-50 max-h-[300px] overflow-y-auto overflow-x-hidden">
                    {leagues.map((league) => (
                        <button
                            key={league.id}
                            onClick={() => {
                                onSelect(league.id);
                                setSearch("");
                            }}
                            className="w-full flex items-center gap-4 p-4 hover:bg-primary/5 rounded-2xl transition-all group text-left"
                        >
                            <div className="h-10 w-10 flex-shrink-0 relative bg-muted/30 rounded-xl p-2 border border-border/50">
                                <Image src={league.logo} alt={league.name} fill className="object-contain p-1" sizes="40px" />
                            </div>
                            <div className="flex-1 min-w-0">
                                <p className="font-black uppercase text-xs tracking-tight group-hover:text-primary transition-colors truncate">{league.name}</p>
                                <div className="flex items-center gap-2 mt-0.5">
                                    <Globe className="h-3 w-3 text-muted-foreground/40" />
                                    <p className="text-[9px] font-black uppercase tracking-widest text-muted-foreground/60">{league.country}</p>
                                    <span className="w-1 h-1 rounded-full bg-border" />
                                    <p className="text-[9px] font-bold text-muted-foreground/40 italic">{league.type}</p>
                                </div>
                            </div>
                            <Trophy className="h-4 w-4 text-primary opacity-0 group-hover:opacity-20 transition-opacity" />
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}
