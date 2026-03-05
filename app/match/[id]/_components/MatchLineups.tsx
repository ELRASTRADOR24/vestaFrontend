
import { MatchDetails, Player } from "@/app/context/types";
import { User, Shirt, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface MatchLineupsProps {
    homeTeam: MatchDetails["homeTeam"];
    awayTeam: MatchDetails["awayTeam"];
}

function PlayerRow({ player, isHome, className }: { player: Player; isHome: boolean; className?: string }) {
    return (
        <div className={cn(
            "group flex items-center gap-3 py-2.5 px-3 rounded-xl transition-all hover:bg-white/5 border border-transparent hover:border-white/10",
            isHome ? "flex-row" : "flex-row-reverse",
            className
        )}>
            <div className={cn(
                "flex h-8 w-8 rounded-full items-center justify-center text-xs font-black shrink-0 border shadow-lg",
                isHome
                    ? "bg-blue-500/10 text-blue-400 border-blue-500/20"
                    : "bg-red-500/10 text-red-400 border-red-500/20"
            )}>
                {player.shirtNumber ?? "-"}
            </div>

            <div className={cn("flex flex-col min-w-0 flex-1", isHome ? "text-left" : "text-right")}>
                <span className="text-sm font-bold leading-none text-white group-hover:text-primary transition-colors truncate">
                    {player.name}
                </span>
                <span className="text-[10px] text-white/40 uppercase font-black tracking-wider mt-0.5">
                    {player.position}
                </span>
            </div>
        </div>
    );
}

export function MatchLineups({ homeTeam, awayTeam }: MatchLineupsProps) {
    return (
        <div className="grid grid-cols-2 gap-4 md:gap-8">
            {/* Home Lineup */}
            <div className="glass-panel rounded-3xl p-6 border border-white/5 bg-gradient-to-br from-white/5 to-transparent">
                <div className="flex items-center gap-3 mb-6 pb-4 border-b border-white/10">
                    <div className="h-3 w-1 rounded-full bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.5)]" />
                    <div>
                        <h3 className="font-black uppercase tracking-wider text-sm text-white">Home Team</h3>
                        <p className="text-[10px] font-bold text-blue-400 uppercase tracking-widest">{homeTeam.formation ?? "4-3-3"}</p>
                    </div>
                </div>

                {/* Coach */}
                {homeTeam.coach && (
                    <div className="mb-6 bg-blue-500/5 p-4 rounded-2xl border border-blue-500/10 relative overflow-hidden">
                        <div className="absolute right-0 top-0 p-3 opacity-10">
                            <User className="h-12 w-12" />
                        </div>
                        <p className="text-[9px] uppercase text-blue-400 font-black mb-1 tracking-widest">Head Coach</p>
                        <p className="text-sm font-black text-white">{homeTeam.coach.name}</p>
                    </div>
                )}

                <div className="space-y-1">
                    <div className="text-[10px] font-black uppercase text-white/30 mb-3 tracking-widest px-2">Starting XI</div>
                    {homeTeam.lineup.map((p) => (
                        <PlayerRow key={p.id} player={p} isHome={true} />
                    ))}
                </div>

                <div className="mt-8 space-y-1">
                    <div className="text-[10px] font-black uppercase text-white/30 mb-3 tracking-widest px-2">Substitutes</div>
                    {homeTeam.bench.map((p) => (
                        <PlayerRow key={p.id} player={p} isHome={true} className="opacity-70 hover:opacity-100" />
                    ))}
                </div>
            </div>

            {/* Away Lineup */}
            <div className="glass-panel rounded-3xl p-6 border border-white/5 bg-gradient-to-bl from-white/5 to-transparent">
                <div className="flex items-center justify-end gap-3 mb-6 pb-4 border-b border-white/10">
                    <div>
                        <h3 className="font-black uppercase tracking-wider text-sm text-white text-right">Away Team</h3>
                        <p className="text-[10px] font-bold text-red-400 uppercase tracking-widest text-right">{awayTeam.formation ?? "4-3-3"}</p>
                    </div>
                    <div className="h-3 w-1 rounded-full bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.5)]" />
                </div>

                {/* Coach */}
                {awayTeam.coach && (
                    <div className="mb-6 bg-red-500/5 p-4 rounded-2xl border border-red-500/10 text-right relative overflow-hidden">
                        <div className="absolute left-0 top-0 p-3 opacity-10">
                            <User className="h-12 w-12" />
                        </div>
                        <p className="text-[9px] uppercase text-red-400 font-black mb-1 tracking-widest">Head Coach</p>
                        <p className="text-sm font-black text-white">{awayTeam.coach.name}</p>
                    </div>
                )}

                <div className="space-y-1">
                    <div className="text-[10px] font-black uppercase text-white/30 mb-3 tracking-widest px-2 text-right">Starting XI</div>
                    {awayTeam.lineup.map((p) => (
                        <PlayerRow key={p.id} player={p} isHome={false} />
                    ))}
                </div>

                <div className="mt-8 space-y-1">
                    <div className="text-[10px] font-black uppercase text-white/30 mb-3 tracking-widest px-2 text-right">Substitutes</div>
                    {awayTeam.bench.map((p) => (
                        <PlayerRow key={p.id} player={p} isHome={false} className="opacity-70 hover:opacity-100" />
                    ))}
                </div>
            </div>
        </div>
    );
}
