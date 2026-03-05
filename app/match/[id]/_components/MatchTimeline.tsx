
import { MatchEvent } from "@/app/context/types";
import { cn } from "@/lib/utils";
import { AlertTriangle, Clock, Goal, RefreshCcw, ArrowRight } from "lucide-react";

interface MatchTimelineProps {
    events: MatchEvent[];
    homeTeamId: number;
    awayTeamId: number;
}

export function MatchTimeline({ events, homeTeamId, awayTeamId }: MatchTimelineProps) {
    const sortedEvents = [...events].sort((a, b) => b.time.elapsed - a.time.elapsed);

    if (sortedEvents.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center py-12 text-muted-foreground glass-panel rounded-3xl mx-4">
                <Clock className="h-10 w-10 mb-2 opacity-50" />
                <p className="text-sm font-bold uppercase tracking-wider">No events recorded</p>
            </div>
        );
    }

    return (
        <div className="relative py-8 px-4">
            {/* Central Line with Gradient */}
            <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-white/20 to-transparent -translate-x-1/2" />

            <div className="space-y-8">
                {sortedEvents.map((event, i) => {
                    const isHome = event.team.id === homeTeamId;

                    return (
                        <div key={i} className={cn("relative flex items-center w-full", isHome ? "justify-start" : "justify-end")}>
                            {/* Timeline dot */}
                            <div className="absolute left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-background border-4 border-background flex items-center justify-center z-10 shadow-[0_0_15px_rgba(0,0,0,0.5)]">
                                <div className="w-full h-full rounded-full bg-zinc-800 flex items-center justify-center border border-white/10">
                                    <span className="text-[10px] font-black text-white">{event.time.elapsed}&apos;</span>
                                </div>
                            </div>

                            {/* Event Card */}
                            <div className={cn(
                                "w-[42%] group transition-all duration-300 hover:-translate-y-1 relative",
                                isHome ? "mr-auto" : "ml-auto"
                            )}>
                                {/* Connecting line */}
                                <div className={cn(
                                    "absolute top-1/2 -translate-y-1/2 w-8 h-px bg-white/20",
                                    isHome ? "-right-8" : "-left-8"
                                )} />

                                <div className={cn(
                                    "glass-card p-4 border border-white/5 bg-white/5",
                                    isHome ? "text-right" : "text-left"
                                )}>
                                    <div className={cn("flex items-center gap-4", isHome ? "flex-row-reverse" : "flex-row")}>

                                        {/* Icon based on type */}
                                        <div className={cn(
                                            "flex-shrink-0 h-10 w-10 rounded-full flex items-center justify-center border border-white/10 shadow-lg",
                                            event.type === "GOAL" ? "bg-emerald-500/20 text-emerald-400 shadow-emerald-500/20" :
                                                event.type === "CARD" && event.detail.includes("Red") ? "bg-red-500/20 text-red-500 shadow-red-500/20" :
                                                    event.type === "CARD" ? "bg-yellow-500/20 text-yellow-400 shadow-yellow-500/20" :
                                                        "bg-blue-500/20 text-blue-400 shadow-blue-500/20"
                                        )}>
                                            {event.type === "GOAL" && <Goal className="h-5 w-5" />}
                                            {event.type === "CARD" && <AlertTriangle className="h-5 w-5" />}
                                            {event.type === "SUBSTITUTION" && <RefreshCcw className="h-5 w-5" />}
                                        </div>

                                        {/* Details */}
                                        <div className="min-w-0 flex-1">
                                            <p className="text-sm font-black uppercase tracking-tight text-white group-hover:text-primary transition-colors">
                                                {event.player.name}
                                            </p>
                                            <p className="text-[10px] uppercase tracking-wider text-muted-foreground font-bold">{event.detail}</p>
                                            {event.assist && (
                                                <div className={cn("flex items-center gap-1 text-[10px] text-white/40 mt-1", isHome ? "justify-end" : "justify-start")}>
                                                    <span>Assist:</span>
                                                    <span className="text-white/60">{event.assist.name}</span>
                                                </div>
                                            )}
                                        </div>

                                    </div>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
