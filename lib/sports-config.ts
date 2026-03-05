import { Activity, CircleDot, Wind, LucideIcon } from "lucide-react";

export interface Sport {
    id: string;
    label: string;
    icon: LucideIcon;
    image?: string;
}

export const SPORTS: Sport[] = [
    { id: "football", label: "Football", icon: Activity, image: "/images/sports/football.png" },
    { id: "basketball", label: "Basketball", icon: CircleDot, image: "/images/sports/basketball.png" },
    { id: "tennis", label: "Tennis", icon: CircleDot, image: "/images/sports/tennis.png" },
    { id: "hockey", label: "Hockey", icon: Wind, image: "/images/sports/hockey.png" },
    { id: "f1", label: "Formula 1", icon: Wind, image: "/images/sports/f1.png" },
    { id: "nfl", label: "NFL", icon: Activity, image: "/images/sports/nfl.png" },
    { id: "mma", label: "MMA", icon: Activity, image: "/images/sports/mma.png" },
    { id: "baseball", label: "Baseball", icon: CircleDot, image: "/images/sports/baseball.png" },
    { id: "rugby", label: "Rugby", icon: Activity },
    { id: "volleyball", label: "Volleyball", icon: CircleDot },
    { id: "handball", label: "Handball", icon: Activity },
];

export const PRIORITY_LEAGUES: Record<string, string[]> = {
    football: [
        "premier league", "la liga", "ligue 1", "bundesliga", "serie a",
        "champions league", "europa league", "conference league",
        "world cup", "euro"
    ],
    basketball: ["nba", "euroleague"],
    tennis: ["atp", "wta", "wimbledon", "us open", "australian open", "roland garros"],
    hockey: ["nhl"],
    f1: ["formula 1"],
    nfl: ["nfl"],
    mma: ["ufc"],
    baseball: ["mlb"],
    rugby: ["six nations", "world cup", "top 14"],
    volleyball: ["nations league", "world championship"],
    handball: ["champions league", "world championship"]
};

export const MINOR_KEYWORDS = [
    "u18", "u19", "u20", "u21", "u23",
    "reserve", "development", "youth", "academy",
    "women", "feminin",
    "amateur", "regional",
];
