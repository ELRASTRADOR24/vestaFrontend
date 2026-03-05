"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { Tv2, AlertCircle, Timer, Trophy, ChevronLeft, ChevronRight, Activity, CircleDot, Wind } from "lucide-react";
import { Match } from "@/app/context/types";
import { MatchCard } from "./_components/MatchCard";
import { useLang } from "@/app/context/language";

import { SPORTS, PRIORITY_LEAGUES, MINOR_KEYWORDS } from "@/lib/sports-config";

// ─── Day tabs helper ─────────────────────────────────────────────────────────

function getDayLabel(offset: number, t: (k: string) => string): string {
  if (offset === 0) return t("shop.day.today");
  if (offset === -1) return t("shop.day.yesterday");
  if (offset === 1) return t("shop.day.tomorrow");
  const d = new Date();
  d.setDate(d.getDate() + offset);
  return d.toLocaleDateString("en-GB", { weekday: "short", day: "2-digit", month: "2-digit" });
}

// ─── Main Page ────────────────────────────────────────────────────────────────

export default function ShopPage() {
  const [dayOffset, setDayOffset] = React.useState(0);
  const [allMatches, setAllMatches] = React.useState<Match[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);
  const [hoveredSport, setHoveredSport] = React.useState<string | null>(null);
  const { t } = useLang();

  // Fetch all sports for highlights
  React.useEffect(() => {
    const loadAll = async () => {
      setLoading(true);
      setError(null);
      try {
        const promises = SPORTS.map(s =>
          fetch(`/api/live?sport=${s.id}&offset=${dayOffset}`).then(res => res.ok ? res.json() : [])
        );
        const results = await Promise.all(promises);
        setAllMatches(results.flatMap(r => r.matches || []));
      } catch (e) {
        setError(e instanceof Error ? e.message : "Erreur de chargement");
      } finally {
        setLoading(false);
      }
    };
    loadAll();
  }, [dayOffset]);

  // Tiered scoring: prioritizes major leagues from shared config + LIVE status
  const highlights = React.useMemo(() => {
    function leagueScore(league: string, sport: string): number {
      if (!league) return 0;
      const l = league.toLowerCase();
      // Penalize minor leagues
      if (MINOR_KEYWORDS.some(k => l.includes(k))) return -100;

      // Check priority list for this specific sport
      const priorities = PRIORITY_LEAGUES[sport] || [];
      if (priorities.some(p => l.includes(p))) return 100;

      return 0;
    }

    const statusOrder: Record<string, number> = { LIVE: 0, Upcoming: 1, FT: 2 };

    // Grouping by sport to ensure variety if needed, but here we just score everything
    return [...allMatches]
      .map(m => {
        // Attempt to guess sport if not in match object (match might need sport property)
        // If match doesn't have sport, we might need to adjust API or pass it down
        // For now let's assume match has a sport property or we can infer it
        const scoreValue = leagueScore(m.league, (m as any).sport || "football");

        return {
          match: m,
          score: scoreValue * 2 + (100 - (statusOrder[m.status ?? "Upcoming"] ?? 1) * 10),
        };
      })
      .sort((a, b) => b.score - a.score)
      .map(x => x.match)
      .slice(0, 12);
  }, [allMatches]);


  const liveCount = allMatches.filter((m) => m.status === "LIVE").length;

  return (
    <div className="py-8 md:py-12">
      {/* Header */}
      <header className="mb-8">
        <div className="flex items-center gap-3 mb-1">
          < Tv2 className="h-7 w-7 text-primary" />
          <h1 className="text-4xl font-black tracking-tighter md:text-6xl uppercase">Live</h1>
          {liveCount > 0 && (
            <div className="flex items-center gap-1.5 rounded-full bg-red-500 px-3 py-1 text-xs font-black text-white">
              <span className="relative flex h-1.5 w-1.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75" />
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-white" />
              </span>
              {liveCount} {liveCount === 1 ? "live" : "live"}
            </div>
          )}
        </div>
        <p className="text-muted-foreground text-sm font-bold">{t("shop.subtitle")}</p>
      </header>

      {/* Category Selector (Links to Sport Pages) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-16 mt-8 px-2">
        {SPORTS.map((s) => {
          const isHovered = hoveredSport === s.id;
          const isAnotherHovered = hoveredSport !== null && !isHovered;

          type SportConfig = {
            charImage: string | null;
            bgImage: string | null;
            // All values must keep the character inside the card (no overflow)
            containerStyle: React.CSSProperties;
            objectPosition: string;
          };

          const SPORT_CONFIG: Record<string, SportConfig> = {
            football: {
              charImage: "/images/football_character.webp",
              bgImage: "/images/football_bg.jpg",
              containerStyle: { bottom: 0, right: 0, width: "65%", height: "100%" },
              objectPosition: "80% bottom",
            },
            basketball: {
              charImage: "/images/basketball_character.png",
              bgImage: "/images/basketball_bg.jpg",
              containerStyle: { bottom: 0, right: 0, width: "65%", height: "100%" },
              objectPosition: "center bottom",
            },
            tennis: {
              charImage: "/images/tennis_character.png",
              bgImage: "/images/tennis_bg.jpeg",
              containerStyle: { bottom: 0, right: "2%", width: "62%", height: "100%" },
              objectPosition: "center bottom",
            },
            hockey: {
              charImage: "/images/hockey_character.png",
              bgImage: "/images/hockey_bg.jpg",
              containerStyle: { bottom: 0, right: 0, width: "75%", height: "100%" },
              objectPosition: "55% 55%",
            },
            // New Sports
            f1: {
              charImage: "/images/Lewis-Hamilton-F 1.png",
              bgImage: "/images/F 1 TERRAIN.jpg",
              containerStyle: { bottom: 0, right: 0, width: "65%", height: "100%" },
              objectPosition: "center bottom"
            },
            nfl: {
              charImage: "/images/Patrick-Mahomes- FOOTBALL AMERICAIN.png",
              bgImage: "/images/TERRAIN FOOTBALL AMERICAIN.jpg",
              containerStyle: { bottom: 0, right: 0, width: "70%", height: "100%" },
              objectPosition: "center bottom"
            },
            mma: {
              charImage: "/images/KHAMZAT MMA.png",
              bgImage: "/images/MMA TERRAIN.jpg",
              containerStyle: { bottom: 0, right: 0, width: "70%", height: "100%" },
              objectPosition: "center bottom"
            },
            baseball: {
              charImage: "/images/shohei BASEBALL.png",
              bgImage: "/images/TERRAIN BASEBALL.webp",
              containerStyle: { bottom: 0, right: 0, width: "65%", height: "100%" },
              objectPosition: "center bottom"
            },
            rugby: {
              charImage: "/images/DUPONT RUGBY.png",
              bgImage: "/images/RUGBY TERRAIN.webp",
              containerStyle: { bottom: 0, right: 0, width: "70%", height: "100%" },
              objectPosition: "center bottom"
            },
            volleyball: {
              charImage: "/images/Wilfredo-Leon- VOLLEYBALL .png",
              bgImage: "/images/VOLLEY BALL TERRAIN.jpg",
              containerStyle: { bottom: 0, right: 0, width: "65%", height: "100%" },
              objectPosition: "center bottom"
            },
            handball: {
              charImage: "/images/DIKA-MEM- HANDBALL.png",
              bgImage: "/images/handball- TERRAIN.webp",
              containerStyle: { bottom: 0, right: "5%", width: "60%", height: "100%" },
              objectPosition: "center bottom"
            },
          };

          const cfg = SPORT_CONFIG[s.id] ?? { charImage: null, bgImage: null, containerStyle: {}, objectPosition: "center bottom" };

          return (
            <Link
              key={s.id}
              href={`/shop/${s.id}`}
              onMouseEnter={() => setHoveredSport(s.id)}
              onMouseLeave={() => setHoveredSport(null)}
              className={`group relative h-38 w-full text-left transition-all duration-300 ease-out isolate 
                ${isHovered ? "z-50 scale-[1.03] shadow-[0_12px_32px_rgba(0,0,0,0.35)]" : "z-10"} 
                ${isAnotherHovered ? "opacity-80" : ""}
                active:scale-95 active:duration-75`}
            >
              {/* Background — clipped to card shape */}
              <div className={`absolute inset-0 rounded-3xl overflow-hidden glass-card transition-all duration-200
                ${isHovered ? "border-primary/50 shadow-[0_0_30px_rgba(56,189,248,0.2)]" : "border-white/10"}`}>
                {cfg.bgImage ? (
                  <>
                    <Image
                      src={cfg.bgImage}
                      alt={`${s.label} background`}
                      fill
                      className={`object-cover blur-[1px] transition-transform duration-1000 ${isHovered ? "scale-105 opacity-80" : "scale-110 opacity-50"}`}
                    />
                    <div className={`absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent transition-opacity duration-300 ${isHovered ? "opacity-70" : "opacity-90"}`} />
                  </>
                ) : (
                  <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent" />
                )}
              </div>

              {/* Character — outside overflow-hidden so it can bleed top/sides on hover.
                  clip-path prevents bottom overflow (clips at 100% = card bottom edge). */}
              {cfg.charImage && (
                <div
                  className="absolute pointer-events-none z-30"
                  style={{
                    ...cfg.containerStyle,
                    // On hover: grow bigger and shift upward so it overflows top/sides
                    transform: isHovered
                      ? "scale(1.22) translateY(-10%)"
                      : "scale(1) translateY(0%)",
                    transition: "transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1)",
                    // Clip only the bottom — allow overflow on top and sides
                    clipPath: "inset(0 -60px 0 -60px)",
                  }}
                >
                  <Image
                    src={cfg.charImage}
                    alt={`${s.label} character`}
                    fill
                    className={`object-contain transition-all duration-300 ease-out drop-shadow-2xl
                      ${isHovered ? "grayscale-0" : "grayscale-[0.2] opacity-95"}`}
                    style={{ objectPosition: cfg.objectPosition }}
                    sizes="(max-width: 768px) 50vw, 25vw"
                  />
                </div>
              )}

              {/* Text Content */}
              <div className="absolute left-0 bottom-0 p-6 z-40 flex flex-col gap-1 max-w-[65%] pointer-events-none">
                <h3 className="text-2xl md:text-3xl font-black text-white leading-none uppercase tracking-tighter" style={{ textShadow: "0 4px 20px rgba(0,0,0,1)" }}>
                  {s.label}
                </h3>
                <div className={`h-1.5 bg-primary mt-1 rounded-full transition-all duration-300 ease-out ${isHovered ? "w-20" : "w-0"}`} />
              </div>
            </Link>
          );
        })}
      </div>

      {/* Day tabs */}
      <div className="flex items-center gap-1 mb-8 bg-muted/50 rounded-full p-1 w-fit">
        <button
          onClick={() => setDayOffset((d) => d - 1)}
          className="p-1.5 rounded-full hover:bg-background transition-colors"
          aria-label="Jour précédent"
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
            {getDayLabel(off, t)}
          </button>
        ))}
        <button
          onClick={() => setDayOffset((d) => d + 1)}
          className="p-1.5 rounded-full hover:bg-background transition-colors"
          aria-label="Jour suivant"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>

      {/* Featured Header */}
      <h2 className="text-xl font-bold mb-6 flex items-center gap-2 uppercase tracking-tight">
        <Trophy className="h-5 w-5 text-primary" />
        {t("shop.highlights")}
      </h2>

      {/* Highlights Feed */}
      {loading && (
        <div className="flex flex-col items-center justify-center py-32 gap-4">
          <Timer className="h-12 w-12 animate-spin text-primary/30" />
          <p className="text-muted-foreground font-bold animate-pulse">{t("shop.loading")}</p>
        </div>
      )}

      {!loading && error && (
        <div className="flex flex-col items-center justify-center py-32 gap-4">
          <AlertCircle className="h-12 w-12 text-destructive" />
          <p className="text-destructive font-bold">{error}</p>
        </div>
      )}

      {!loading && !error && highlights.length === 0 && (
        <div className="flex flex-col items-center justify-center py-32 gap-3 text-center">
          <Activity className="h-16 w-16 text-muted-foreground/30" />
          <p className="font-black text-xl uppercase tracking-tight">{t("shop.empty.title")}</p>
          <p className="text-muted-foreground text-sm font-bold">{t("shop.empty.subtitle")}</p>
        </div>
      )}

      {highlights.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {highlights.map((match) => (
            <MatchCard key={match.id} match={match} />
          ))}
        </div>
      )}
    </div>
  );
}
