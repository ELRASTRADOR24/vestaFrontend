"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import {
  ArrowRight, Tv2, Star, BarChart3, Activity, Zap, Flame,
  Trophy, TrendingUp, Calendar, ArrowUpRight, RotateCcw
} from "lucide-react";
import { Match, mockMatches } from "@/app/context/types";
import { MatchCard } from "./shop/_components/MatchCard";
import { useLang } from "@/app/context/language";
import { API_URL } from "./config";
import { SPORTS } from "@/lib/sports-config";

// ─── COMPONENTS ───

function LiveTicker({ matches }: { matches: Match[] }) {
  // Duplicate matches to ensure smooth infinite scroll
  const tickerItems = [...matches, ...matches, ...matches];

  return (
    <div className="w-full glass-panel backdrop-blur-3xl border-t border-white/5 overflow-hidden py-4 shadow-[0_-10px_50px_rgba(0,0,0,0.5)]">
      <div className="flex w-max animate-marquee gap-16 items-center">
        {tickerItems.map((match, i) => (
          <div key={i} className="flex items-center gap-6 text-sm font-black uppercase tracking-[0.2em] text-white/40 shrink-0 group">
            <span className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-red-500 animate-pulse shadow-[0_0_8px_rgba(239,68,68,0.5)]" />
              <span className="text-red-500/80">LIVE</span>
            </span>
            <span className="text-white/90 group-hover:text-primary transition-colors">{match.homeTeam}</span>
            <span className="glass-panel px-3 py-1 rounded-lg text-white font-black tabular-nums border-white/10">{match.score}</span>
            <span className="text-white/90 group-hover:text-primary transition-colors">{match.awayTeam}</span>
            <div className="h-4 w-px bg-white/10" />
            <span className="text-[10px] text-white/30 italic">{match.time}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── MAIN PAGE ───

export default function Home() {
  const [liveMatches, setLiveMatches] = React.useState<Match[]>([]);
  const [matchSource, setMatchSource] = React.useState<string>("mock");
  const [loading, setLoading] = React.useState(true);
  const { t } = useLang();

  const fetchLive = async (quiet = false) => {
    if (!quiet) setLoading(true);
    try {
      const res = await fetch(`${API_URL}/live?sport=football`);
      if (res.ok) {
        const data = await res.json();
        const matches = data.matches || [];
        setMatchSource(data.source || "mock");

        // filter only LIVE matches for the marquee
        const liveOnly = matches.filter((m: Match) => m.status === "LIVE");
        // If few live matches, use all upcoming for ticker to not be empty
        setLiveMatches(liveOnly.length > 0 ? liveOnly : matches.slice(0, 5));
      } else {
        // Fallback to mock
        setLiveMatches(mockMatches.slice(0, 5));
        setMatchSource("mock");
      }
    } catch (e) {
      console.error("Failed to fetch live matches", e);
      setLiveMatches(mockMatches.slice(0, 5));
      setMatchSource("mock");
    } finally {
      if (!quiet) setLoading(false);
    }
  };

  React.useEffect(() => {
    fetchLive();
  }, []);

  return (
    <div className="min-h-screen bg-black text-white selection:bg-primary selection:text-white overflow-x-hidden">

      {/* ─── HERO SECTION ─── */}
      <section className="relative h-screen w-full flex flex-col justify-center items-center overflow-hidden">

        {/* Video Background */}
        <div className="absolute inset-0 z-0">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover opacity-60 scale-105"
          >
            {/* Stadium Lights / Atmospheric Sports Vibe */}
            <source src="https://videos.pexels.com/video-files/854169/854169-hd_1920_1080_25fps.mp4" type="video/mp4" />
          </video>
          {/* Gradient Overlay for Text Readability */}
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/60" />

          {/* Mesh Grid Effect */}
          <div className="absolute inset-0 bg-[url('/images/grid.svg')] opacity-20 bg-center [mask-image:linear-gradient(to_bottom,transparent,black)]" />
        </div>

        {/* Hero Content */}
        <div className="relative z-20 flex flex-col items-center text-center px-4 max-w-7xl mx-auto mt-[-10vh]">

          {/* Badge */}
          <div className="mb-6 opacity-0 animate-fade-in">
            <span className="px-5 py-2 rounded-full glass-panel border border-white/20 text-[10px] font-black uppercase tracking-[0.3em] text-white/80 shadow-2xl">
              {t("home.hero.badge")}
            </span>
          </div>

          {/* Headline */}
          <h1 className="text-7xl md:text-9xl lg:text-[11rem] font-black uppercase tracking-tighter leading-[0.85] italic mb-10 opacity-0 animate-slide-up delay-100">
            <span className="block text-transparent bg-clip-text bg-gradient-to-b from-white to-white/40 drop-shadow-2xl">
              {t("home.hero.headline1")}
            </span>
            <span className="block text-transparent bg-clip-text bg-gradient-to-b from-primary to-primary/40 relative italic">
              {t("home.hero.headline2")}
              <Zap className="absolute -top-4 -right-8 md:-top-8 md:-right-16 h-16 w-16 md:h-32 md:w-32 text-primary/10 rotate-12 animate-pulse" />
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-xl md:text-2xl font-bold text-white/50 max-w-2xl mb-14 leading-relaxed opacity-0 animate-slide-up delay-200 text-balance italic">
            {t("home.hero.subtitle")}
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center gap-6 opacity-0 animate-fade-in delay-300">
            <Button
              asChild
              size="lg"
              className="h-20 px-12 rounded-[2rem] bg-white text-black hover:bg-white/90 text-xl font-black uppercase tracking-widest transition-all hover:scale-105 shadow-2xl"
            >
              <Link href="/shop" className="flex items-center gap-3">
                {t("home.hero.cta.enter")} <ArrowUpRight className="h-6 w-6" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="h-20 px-12 rounded-[2rem] border-white/10 glass-panel hover:bg-white/5 text-white text-xl font-black uppercase tracking-widest transition-all hover:scale-105 shadow-xl"
            >
              <Link href="/stats" className="flex items-center gap-3">
                {t("home.hero.cta.data")} <Activity className="h-6 w-6 text-primary" />
              </Link>
            </Button>
          </div>

          {/* Stats Row */}
          <div className="mt-20 flex flex-wrap justify-center gap-12 md:gap-24 opacity-0 animate-fade-in delay-500">
            <div className="flex flex-col items-center">
              <span className="text-4xl md:text-5xl font-black text-white italic">1,200+</span>
              <span className="text-[10px] font-black uppercase tracking-[0.3em] text-white/30">{t("home.hero.stats.leagues")}</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-4xl md:text-5xl font-black text-white italic">24/7</span>
              <span className="text-[10px] font-black uppercase tracking-[0.3em] text-white/30">{t("home.hero.stats.telemetry")}</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-4xl md:text-5xl font-black text-white italic">99.9%</span>
              <span className="text-[10px] font-black uppercase tracking-[0.3em] text-white/30">{t("home.hero.stats.accuracy")}</span>
            </div>
          </div>
        </div>

        {/* Scroll Prompt */}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 animate-bounce opacity-40">
          <span className="text-[8px] font-black uppercase tracking-[0.5em] text-white">{t("home.hero.scroll")}</span>
          <div className="h-10 w-px bg-gradient-to-b from-white to-transparent" />
        </div>
      </section>

      {/* Live Ticker Fixed at Bottom */}
      <div className="fixed bottom-0 w-full z-50">
        <LiveTicker matches={liveMatches} />
      </div>

      {/* ─── SPORTS HUB (Category Grid) ─── */}
      <section className="relative z-40 px-4 py-24 bg-zinc-950/50 backdrop-blur-md border-y border-white/5">
        <div className="container mx-auto">
          <div className="flex flex-col items-center text-center mb-16">
            <h2 className="text-5xl md:text-7xl font-black uppercase italic tracking-tighter mb-4">{t("home.arena.title")}</h2>
            <p className="text-white/40 font-bold uppercase tracking-[0.3em] text-xs">{t("home.arena.subtitle")}</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {SPORTS.map((sport, i) => (
              <Link
                key={sport.id}
                href={`/shop/${sport.id}`}
                className="group relative h-48 rounded-[2rem] glass-card border-white/5 flex flex-col items-center justify-center gap-4 transition-all duration-500 hover:border-primary/50 hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(255,107,0,0.1)] overflow-hidden"
              >
                {/* Dynamic Background Image */}
                {sport.image && (
                  <div className="absolute inset-0 z-0">
                    <Image
                      src={sport.image}
                      alt={sport.label}
                      fill
                      className="object-cover opacity-20 grayscale group-hover:grayscale-0 group-hover:opacity-60 transition-all duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-transparent" />
                  </div>
                )}

                {/* Background Sport Name (Large) - Hidden if image is present */}
                {!sport.image && (
                  <span className="absolute inset-0 flex items-center justify-center text-white/[0.02] font-black text-6xl uppercase italic pointer-events-none group-hover:text-primary/[0.05] transition-colors leading-none">
                    {sport.label.charAt(0)}
                  </span>
                )}

                <div className="relative z-10 h-16 w-16 rounded-2xl glass-panel border border-white/10 flex items-center justify-center text-white/40 group-hover:text-primary group-hover:scale-110 transition-all duration-500 shadow-inner overflow-hidden">
                  {sport.image ? (
                    <div className="relative h-full w-full">
                      <Image src={sport.image} alt={sport.label} fill className="object-cover group-hover:scale-125 transition-transform duration-500" />
                      <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                  ) : (
                    <sport.icon className="h-8 w-8" />
                  )}
                </div>
                <span className="relative z-10 text-xs font-black uppercase tracking-[0.2em] text-white/50 group-hover:text-white transition-colors">
                  {sport.label}
                </span>
              </Link>
            ))}

            {/* View More Placeholder */}
            <div className="group relative h-48 rounded-[2rem] glass-card border-white/5 opacity-50 flex flex-col items-center justify-center gap-4 border-dashed border-2">
              <div className="h-16 w-16 rounded-2xl border border-white/5 flex items-center justify-center text-white/10">
                <Flame className="h-8 w-8" />
              </div>
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-white/20">Coming Soon</span>
            </div>
          </div>
        </div>
      </section>

      {/* ─── PULSE STATS (Top Players) ─── */}
      <section className="relative z-40 px-4 py-32 bg-black">
        <div className="container mx-auto">
          <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-8">
            <div className="max-w-2xl">
              <div className="flex items-center gap-3 mb-4">
                <Trophy className="h-6 w-6 text-primary" />
                <span className="text-[10px] font-black uppercase tracking-[0.4em] text-primary">Live Performance</span>
              </div>
              <h2 className="text-5xl md:text-8xl font-black uppercase italic tracking-tighter leading-[0.85]">Pulse Stats</h2>
            </div>
            <Link href="/stats" className="group flex items-center gap-4 text-xs font-black uppercase tracking-[0.3em] text-white/40 hover:text-white transition-all">
              Full Analytics <div className="h-10 w-10 rounded-full border border-white/10 flex items-center justify-center group-hover:border-primary group-hover:bg-primary transition-all"><ArrowRight className="h-4 w-4" /></div>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { name: "E. Haaland", team: "Man City", stat: "21 Goals", img: "https://images.unsplash.com/photo-1543351611-58f69d7c1781?q=80&w=800&auto=format&fit=crop" },
              { name: "K. Mbappé", team: "Real Madrid", stat: "18 Goals", img: "https://images.unsplash.com/photo-1517466787929-bc90951d0974?q=80&w=800&auto=format&fit=crop" },
              { name: "L. James", team: "Lakers", stat: "25.4 PPG", img: "https://images.unsplash.com/photo-1504450758481-7338eba7524a?q=80&w=800&auto=format&fit=crop" },
              { name: "M. Verstappen", team: "Red Bull", stat: "8 Wins", img: "https://images.unsplash.com/photo-1533130061792-64b345e4a833?q=80&w=800&auto=format&fit=crop" }
            ].map((player, i) => (
              <div key={i} className="group relative rounded-[2.5rem] bg-zinc-900 border border-white/5 p-8 hover:border-primary/40 transition-all duration-500 hover:-translate-y-4">
                <div className="absolute top-4 right-4 h-8 w-8 rounded-full bg-black/40 backdrop-blur-md border border-white/5 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <ArrowUpRight className="h-4 w-4 text-primary" />
                </div>
                <div className="mb-6 relative h-40 w-full rounded-2xl overflow-hidden glass-panel border-white/10">
                  <Image src={player.img} alt={player.name} fill className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent opacity-60" />
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-[10px] font-black uppercase tracking-widest text-primary">{player.stat}</span>
                  <h4 className="text-2xl font-black italic tracking-tighter uppercase">{player.name}</h4>
                  <span className="text-xs font-bold text-white/30 truncate">{player.team}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── VESTA ECOSYSTEM (Features) ─── */}
      <section className="relative z-40 px-4 py-32 bg-zinc-950 border-t border-white/5 overflow-hidden">
        {/* Decorative Background Elements */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] -z-10 translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-500/5 rounded-full blur-[120px] -z-10 -translate-x-1/2 translate-y-1/2" />

        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">

            {/* Feature 1 */}
            <div className="flex flex-col gap-8 p-12 rounded-[3.5rem] glass-card border-white/5 hover:border-white/10 transition-colors group">
              <div className="h-20 w-20 rounded-3xl glass-panel border border-white/10 flex items-center justify-center text-primary shadow-2xl group-hover:scale-110 group-hover:rotate-3 transition-transform duration-500">
                <Zap className="h-10 w-10 fill-primary/20" />
              </div>
              <div>
                <h3 className="text-3xl font-black uppercase italic tracking-tighter mb-4">{t("home.eco.infinite.title")}</h3>
                <p className="text-white/40 font-medium italic leading-relaxed text-lg">
                  {t("home.eco.infinite.desc")}
                </p>
              </div>
              <div className="pt-4 border-t border-white/5">
                <ul className="flex flex-wrap gap-3">
                  {['Live Odds', 'Heatmaps', 'Deep Stats'].map(tag => (
                    <li key={tag} className="text-[9px] font-black uppercase tracking-widest px-3 py-1 rounded-full bg-white/5 text-white/40">{tag}</li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Feature 2 */}
            <div className="flex flex-col gap-8 p-12 rounded-[3.5rem] glass-card border-white/5 hover:border-white/10 transition-colors group">
              <div className="h-20 w-20 rounded-3xl glass-panel border border-white/10 flex items-center justify-center text-blue-400 shadow-2xl group-hover:scale-110 group-hover:-rotate-3 transition-transform duration-500">
                <Activity className="h-10 w-10" />
              </div>
              <div>
                <h3 className="text-3xl font-black uppercase italic tracking-tighter mb-4">{t("home.eco.neural.title")}</h3>
                <p className="text-white/40 font-medium italic leading-relaxed text-lg">
                  {t("home.eco.neural.desc")}
                </p>
              </div>
              <div className="pt-4 border-t border-white/5">
                <ul className="flex flex-wrap gap-3">
                  {['AI Models', 'Predictions', 'Probability'].map(tag => (
                    <li key={tag} className="text-[9px] font-black uppercase tracking-widest px-3 py-1 rounded-full bg-white/5 text-white/40">{tag}</li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Feature 3 */}
            <div className="flex flex-col gap-8 p-12 rounded-[3.5rem] glass-card border-white/5 hover:border-white/10 transition-colors group">
              <div className="h-20 w-20 rounded-3xl glass-panel border border-white/10 flex items-center justify-center text-primary shadow-2xl group-hover:scale-110 group-hover:rotate-3 transition-transform duration-500">
                <Flame className="h-10 w-10 fill-primary/20" />
              </div>
              <div>
                <h3 className="text-3xl font-black uppercase italic tracking-tighter mb-4">{t("home.eco.market.title")}</h3>
                <p className="text-white/40 font-medium italic leading-relaxed text-lg">
                  {t("home.eco.market.desc")}
                </p>
              </div>
              <div className="pt-4 border-t border-white/5">
                <ul className="flex flex-wrap gap-3">
                  {['Transfers', 'Values', 'Trade Alerts'].map(tag => (
                    <li key={tag} className="text-[9px] font-black uppercase tracking-widest px-3 py-1 rounded-full bg-white/5 text-white/40">{tag}</li>
                  ))}
                </ul>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ─── FEATURED MATCHES (Floating Cards) ─── */}
      <section className="relative z-40 -mt-32 px-4 pb-32">
        <div className="container mx-auto">
          <div className="flex items-center justify-between mb-10 px-6 opacity-0 animate-fade-in delay-200">
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-5">
                <div className="h-4 w-4 rounded-full bg-red-500 animate-pulse shadow-[0_0_15px_rgba(239,68,68,0.8)]" />
                <h3 className="text-3xl font-black uppercase tracking-tighter text-white italic">Live Momentum</h3>
                <button
                  onClick={() => fetchLive()}
                  disabled={loading}
                  className="flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 text-[9px] font-black uppercase tracking-widest text-white/60 transition-all disabled:opacity-50"
                >
                  <RotateCcw className={`h-3 w-3 ${loading ? "animate-spin" : ""}`} />
                  Refresh
                </button>
              </div>
              {liveMatches.length > 0 && (
                <div className={`flex items-center gap-2 px-3 py-1 rounded-full border text-[9px] font-black uppercase tracking-widest ${matchSource === 'api'
                  ? "bg-green-500/10 text-green-500 border-green-500/20"
                  : "bg-orange-500/10 text-orange-500 border-orange-500/20"
                  }`}>
                  <div className={`h-1 w-1 rounded-full animate-pulse ${matchSource === 'api' ? "bg-green-500" : "bg-orange-500"}`} />
                  {matchSource === 'api' ? "Live" : "Local"}
                </div>
              )}
            </div>
            <Link href="/shop" className="text-[10px] font-black uppercase tracking-[0.3em] text-white/40 hover:text-primary transition-colors">
              View All Action →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {liveMatches.slice(0, 3).map((match, i) => (
              <Link
                key={match.id}
                href={`/match/${match.id}`}
                className="group relative glass-card rounded-[3rem] p-10 border-white/5 hover:border-primary/40 transition-all duration-700 hover:-translate-y-4 overflow-hidden opacity-0 animate-scale-in shadow-2xl"
                style={{ animationDelay: `${i * 150 + 500}ms` }}
              >
                {/* Hover Glow */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-[100px] opacity-0 group-hover:opacity-100 transition-all duration-1000 -mr-32 -mt-32" />
                <div className="absolute bottom-0 left-0 w-40 h-40 bg-blue-500/5 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity" />

                <div className="flex items-center justify-between mb-8 relative z-10">
                  <span className="text-[10px] font-black uppercase tracking-[0.3em] text-white/30 italic group-hover:text-primary/60 transition-colors">{match.league}</span>
                  {match.status === "LIVE" && (
                    <div className="glass-panel px-3 py-1 rounded-full border-red-500/20">
                      <span className="flex h-2 w-2 rounded-full bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.8)] animate-pulse" />
                    </div>
                  )}
                </div>

                <div className="flex items-center justify-between relative z-10">
                  <div className="flex flex-col items-center gap-4">
                    <div className="h-20 w-20 rounded-[1.5rem] glass-panel border-white/5 flex items-center justify-center text-3xl font-black italic text-white/20 group-hover:text-primary/50 transition-all group-hover:scale-110 shadow-inner">
                      {match.homeTeam.charAt(0)}
                    </div>
                    <span className="font-black text-xs uppercase tracking-widest text-white/60 group-hover:text-white transition-colors">{match.homeTeam.substring(0, 3)}</span>
                  </div>

                  <div className="flex flex-col items-center gap-2">
                    <div className="text-5xl font-black italic tabular-nums tracking-tighter drop-shadow-2xl group-hover:scale-110 transition-transform">
                      {match.score}
                    </div>
                    <span className="text-[10px] font-black uppercase tracking-[0.2em] text-white/20 italic">Match Time: {match.time}</span>
                  </div>

                  <div className="flex flex-col items-center gap-4">
                    <div className="h-20 w-20 rounded-[1.5rem] glass-panel border-white/5 flex items-center justify-center text-3xl font-black italic text-white/20 group-hover:text-primary/50 transition-all group-hover:scale-110 shadow-inner">
                      {match.awayTeam.charAt(0)}
                    </div>
                    <span className="font-black text-xs uppercase tracking-widest text-white/60 group-hover:text-white transition-colors">{match.awayTeam.substring(0, 3)}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ─── TRANSFER PULSE (Mini Feed) ─── */}
      <section className="relative z-40 px-4 py-24 bg-[#080808] border-y border-white/5">
        <div className="container mx-auto">
          <div className="flex items-center justify-between mb-12">
            <div className="flex items-center gap-4">
              <Zap className="h-6 w-6 text-primary animate-pulse" />
              <h3 className="text-3xl font-black uppercase italic tracking-tighter">Transfer Pulse</h3>
            </div>
            <Link href="/transfers" className="text-[10px] font-black uppercase tracking-[0.3em] text-white/40 hover:text-white transition-colors">Marketplace →</Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { player: "K. Mbappé", from: "PSG", to: "Real Madrid", value: "€180M", date: "Verified" },
              { player: "V. Roque", from: "Barça", to: "Real Betis", value: "Loan", date: "Confirmed" }
            ].map((t, idx) => (
              <div key={idx} className="glass-panel p-6 border-white/5 flex items-center justify-between hover:bg-white/5 transition-colors cursor-pointer group">
                <div className="flex items-center gap-6">
                  <div className="h-12 w-12 rounded-full bg-primary/20 flex items-center justify-center text-primary font-black italic">
                    {t.player.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-black uppercase italic tracking-tight group-hover:text-primary transition-colors">{t.player}</h4>
                    <p className="text-[10px] font-bold text-white/20 uppercase tracking-widest">{t.from} → {t.to}</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-black tabular-nums">{t.value}</div>
                  <div className="text-[9px] font-black uppercase tracking-widest text-green-500/60">{t.date}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── BENTO GRID / FEATURES ─── */}
      <section className="py-32 px-4 bg-[#050505] relative overflow-hidden">
        {/* Background Ambient Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[150px] -z-10" />

        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:grid-rows-2 h-auto lg:h-[700px]">

            {/* Large Block */}
            <div className="lg:col-span-2 lg:row-span-2 rounded-[3.5rem] glass-panel border-white/5 relative overflow-hidden group opacity-0 animate-fade-in delay-300 shadow-2xl">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-1000" />
              <div className="absolute inset-0 bg-black/40 z-10" />
              <Image
                src="https://images.unsplash.com/photo-1574629810360-7efbbe195018?q=80&w=2000&auto=format&fit=crop"
                alt="Stats"
                fill
                className="object-cover opacity-60 group-hover:scale-105 transition-transform duration-[2000ms] grayscale group-hover:grayscale-0"
              />
              <div className="absolute bottom-0 left-0 p-12 z-20">
                <div className="flex items-center gap-3 mb-4">
                  <BarChart3 className="h-6 w-6 text-primary shadow-sm" />
                  <span className="text-[10px] font-black uppercase tracking-[0.4em] text-primary/80">Premium Access</span>
                </div>
                <h3 className="text-5xl md:text-6xl font-black uppercase italic mb-4 leading-none tracking-tighter">{t("home.analytics.title")}</h3>
                <p className="text-white/40 max-w-md mb-10 text-xl font-medium italic leading-relaxed">{t("home.analytics.desc")}</p>
                <Button asChild className="rounded-[1.5rem] px-10 h-16 bg-primary hover:bg-primary/90 text-white font-black uppercase tracking-widest hover:scale-105 transition-all shadow-xl shadow-primary/20">
                  <Link href="/stats" className="flex items-center gap-3">{t("home.analytics.cta")} <ArrowRight className="h-5 w-5" /></Link>
                </Button>
              </div>
            </div>

            {/* Small Block 1 */}
            <div className="rounded-[3rem] glass-card border-white/5 p-10 flex flex-col justify-between group hover:border-primary/30 transition-all duration-500 opacity-0 animate-slide-up delay-500 shadow-xl">
              <div className="h-16 w-16 rounded-2xl glass-panel border border-white/10 flex items-center justify-center text-primary mb-6 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-inner">
                <Star className="h-8 w-8 drop-shadow-sm" />
              </div>
              <div>
                <h4 className="text-2xl font-black uppercase italic tracking-tighter mb-2 group-hover:text-primary transition-colors">Elite Vault</h4>
                <p className="text-sm font-bold text-white/30 italic leading-relaxed">Secure your priority watchlists with synchronized cloud tracking.</p>
              </div>
            </div>

            {/* Small Block 2 */}
            <div className="rounded-[3rem] glass-panel border-white/5 p-10 flex flex-col justify-between group hover:border-blue-500/30 transition-all duration-500 opacity-0 animate-slide-up shadow-xl" style={{ animationDelay: '600ms' }}>
              <div className="h-16 w-16 rounded-2xl glass-panel border border-white/10 flex items-center justify-center text-blue-400 mb-6 group-hover:scale-110 group-hover:-rotate-6 transition-all duration-500 shadow-inner">
                <TrendingUp className="h-8 w-8 drop-shadow-sm" />
              </div>
              <div>
                <h4 className="text-2xl font-black uppercase italic tracking-tighter mb-2 group-hover:text-blue-400 transition-colors">Trade Pulse</h4>
                <p className="text-sm font-bold text-white/30 italic leading-relaxed">Instant alerts on global market fluctuations and verified deal flow.</p>
              </div>
            </div>

          </div>
        </div>
      </section>

    </div >
  );
}
