"use client";

import * as React from "react";

export type Lang = "en" | "fr";

interface LangContextValue {
    lang: Lang;
    setLang: (l: Lang) => void;
    t: (key: string) => string;
}

const LangContext = React.createContext<LangContextValue>({
    lang: "en",
    setLang: () => { },
    t: (k) => k,
});

export function useLang() {
    return React.useContext(LangContext);
}

// ─── Translations ──────────────────────────────────────────────────────────

export const translations: Record<Lang, Record<string, string>> = {
    en: {
        // Nav
        "nav.live": "Live",
        "nav.favorites": "Favorites",
        "nav.predictions": "Predictions",
        "nav.stats": "Stats",
        "nav.admin": "Admin",

        // Homepage
        "home.hero.badge": "LIVE NOW",
        "home.hero.headline1": "Unleash",
        "home.hero.headline2": "The Game",
        "home.hero.subtitle": "The ultimate sports experience. Live scores, insights and precision telemetry. The arena is yours.",
        "home.hero.cta.enter": "Enter the Arena",
        "home.hero.cta.data": "Live Data",
        "home.hero.stats.leagues": "Leagues Covered",
        "home.hero.stats.telemetry": "Real-time Telemetry",
        "home.hero.stats.accuracy": "Data Accuracy",
        "home.hero.scroll": "Scroll to Explore",
        "home.arena.title": "Choose Your Arena",
        "home.arena.subtitle": "Access live telemetry across 11 global disciplines",
        "home.eco.infinite.title": "Infinite Coverage",
        "home.eco.infinite.desc": "Access live telemetry from over 1,200 leagues across 11 global disciplines. No game is too small.",
        "home.eco.neural.title": "Neural Analytics",
        "home.eco.neural.desc": "Power your predictions with real-time AI modeling. We analyze thousands of data points per second.",
        "home.eco.market.title": "Market Pulse",
        "home.eco.market.desc": "Track global player valuations and verified transfer flow. Stay ahead of the market with deal alerts.",
        "home.analytics.title": "Vesta Analytics",
        "home.analytics.desc": "Master the market with neural-net predictions and real-time player telemetry.",
        "home.analytics.cta": "Explore Neural Data",
        "home.vision.title1": "JOIN THE",
        "home.vision.title2": "NEW ERA",
        "home.vision.subtitle": "Powered by the best sports data APIs, VESTA redefines the way you live your passion.",
        "home.vision.cta": "Explore Live",

        // Shop / Live page
        "shop.subtitle": "Real-time scores, all competitions.",
        "shop.highlights": "Featured",
        "shop.loading": "Loading highlights...",
        "shop.empty.title": "No matches available",
        "shop.empty.subtitle": "Come back later for live matches.",
        "shop.day.today": "Today",
        "shop.day.yesterday": "Yesterday",
        "shop.day.tomorrow": "Tomorrow",

        // Stats page
        "stats.title": "Stats",
        "stats.subtitle": "League standings & top scorers.",
        "stats.standings": "Standings",
        "stats.scorers": "Top Scorers",
        "stats.loading": "Loading stats...",
        "stats.team": "Team",
        "stats.played": "P",
        "stats.won": "W",
        "stats.draw": "D",
        "stats.lost": "L",
        "stats.gf": "GF",
        "stats.ga": "GA",
        "stats.gd": "GD",
        "stats.points": "Pts",
        "stats.player": "Player",
        "stats.goals": "Goals",
        "stats.assists": "Assists",
        "stats.matches": "Matches",

        // Predictions page
        "predictions.title": "Predictions",
        "predictions.subtitle": "Latest analytical insights & match probabilities.",
        "predictions.sidebar.title": "Intelligence Statistique",
        "predictions.sidebar.subtitle": "Key predictive markers",
        "transfers.loading": "Loading transfers...",
        "transfers.empty": "No transfers available.",
        "transfers.from": "From",
        "transfers.to": "To",
        "transfers.fee": "Fee",
        "transfers.date": "Date",
        "transfers.type.permanent": "Permanent",
        "transfers.type.loan": "Loan",
        "transfers.type.free": "Free",

        // Match card
        "match.live": "Live",
        "match.ft": "Full Time",
        "match.upcoming": "Upcoming",

        // Favorites
        "favorites.title": "Favorites",
        "favorites.empty": "No favorites yet.",
        "favorites.subtitle": "Save your favorite matches here.",
    },

    fr: {
        // Nav
        "nav.live": "Live",
        "nav.favorites": "Favoris",
        "nav.predictions": "Prédictions",
        "nav.stats": "Stats",
        "nav.admin": "Admin",

        // Homepage
        "home.hero.badge": "EN DIRECT",
        "home.hero.headline1": "L'Entrée des",
        "home.hero.headline2": "Champions",
        "home.hero.subtitle": "L'expérience sport ultime. Scores en direct, analyses et télémétrie de précision. Le terrain est à vous.",
        "home.hero.cta.enter": "Entrer dans l'Arène",
        "home.hero.cta.data": "Données Live",
        "home.hero.stats.leagues": "Ligues Couvertes",
        "home.hero.stats.telemetry": "Télémétrie Temps Réel",
        "home.hero.stats.accuracy": "Précision des Données",
        "home.hero.scroll": "Découvrir VESTA",
        "home.arena.title": "Choisissez Votre Arène",
        "home.arena.subtitle": "Accédez à la télémétrie en direct sur 11 disciplines mondiales",
        "home.eco.infinite.title": "Couverture Infinie",
        "home.eco.infinite.desc": "Accédez à la télémétrie de plus de 1 200 ligues. Aucun match n'est trop petit pour Vesta.",
        "home.eco.neural.title": "Analytics Neural",
        "home.eco.neural.desc": "Propulsez vos prédictions avec l'IA. Nous analysons des milliers de points de données par seconde.",
        "home.eco.market.title": "Market Pulse",
        "home.eco.market.desc": "Suivez les valorisations des joueurs et les flux de transfert. Anticipez le marché.",
        "home.analytics.title": "Vesta Analytics",
        "home.analytics.desc": "Maîtrisez le marché avec des prédictions par réseau de neurones et télémétrie en temps réel.",
        "home.analytics.cta": "Explorer les Données Neural",
        "home.vision.title1": "REJOINS LA",
        "home.vision.title2": "NOUVELLE ÈRE",
        "home.vision.subtitle": "Propulsé par les meilleures API de données sportives, VESTA redéfinit la manière dont vous vivez votre passion.",
        "home.vision.cta": "Explorer le Live",

        // Shop / Live page
        "shop.subtitle": "Scores en temps réel, toutes compétitions.",
        "shop.highlights": "À la une",
        "shop.loading": "Chargement des temps forts...",
        "shop.empty.title": "Aucun match disponible",
        "shop.empty.subtitle": "Reviens plus tard pour les lives.",
        "shop.day.today": "Aujourd'hui",
        "shop.day.yesterday": "Hier",
        "shop.day.tomorrow": "Demain",

        // Stats page
        "stats.title": "Stats",
        "stats.subtitle": "Classements & meilleurs buteurs.",
        "stats.standings": "Classement",
        "stats.scorers": "Meilleurs Buteurs",
        "stats.loading": "Chargement des stats...",
        "stats.team": "Équipe",
        "stats.played": "J",
        "stats.won": "V",
        "stats.draw": "N",
        "stats.lost": "D",
        "stats.gf": "BP",
        "stats.ga": "BC",
        "stats.gd": "DB",
        "stats.points": "Pts",
        "stats.player": "Joueur",
        "stats.goals": "Buts",
        "stats.assists": "Passes D.",
        "stats.matches": "Matchs",

        // Predictions page
        "predictions.title": "Prédictions",
        "predictions.subtitle": "Analyses prédictives & probabilités de match.",
        "predictions.sidebar.title": "Intelligence Statistique",
        "predictions.sidebar.subtitle": "Marqueurs prédictifs clés",
        "transfers.loading": "Chargement des transferts...",
        "transfers.empty": "Aucun transfert disponible.",
        "transfers.from": "De",
        "transfers.to": "À",
        "transfers.fee": "Montant",
        "transfers.date": "Date",
        "transfers.type.permanent": "Définitif",
        "transfers.type.loan": "Prêt",
        "transfers.type.free": "Libre",

        // Match card
        "match.live": "En cours",
        "match.ft": "Terminé",
        "match.upcoming": "À venir",

        // Favorites
        "favorites.title": "Favoris",
        "favorites.empty": "Aucun favori pour l'instant.",
        "favorites.subtitle": "Sauvegarde tes matchs favoris ici.",
    },
};

// ─── Provider ──────────────────────────────────────────────────────────────

export function LangProvider({ children }: { children: React.ReactNode }) {
    const [lang, setLangState] = React.useState<Lang>("en");

    // Load from localStorage on mount
    React.useEffect(() => {
        const stored = localStorage.getItem("vesta-lang") as Lang | null;
        if (stored === "en" || stored === "fr") setLangState(stored);
    }, []);

    const setLang = React.useCallback((l: Lang) => {
        setLangState(l);
        localStorage.setItem("vesta-lang", l);
    }, []);

    const t = React.useCallback(
        (key: string) => translations[lang][key] ?? translations["en"][key] ?? key,
        [lang]
    );

    return (
        <LangContext.Provider value={{ lang, setLang, t }}>
            {children}
        </LangContext.Provider>
    );
}
