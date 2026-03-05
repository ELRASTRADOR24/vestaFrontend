export interface Match {
  id: string;
  homeTeam: string;
  awayTeam: string;
  score: string;
  matchSummary: string;
  league: string;
  status?: "LIVE" | "FT" | "Upcoming";
  date?: string;
  time?: string;
  image: string;
  homeLogo?: string;
  awayLogo?: string;
}

export interface Transfer {
  id: string;
  playerName: string;
  fromClub: string;
  toClub: string;
  transferDate: string;
  marketValue: string;
  league: string;
  playerImage: string;
}

export interface PlayerStats {
  id: string;
  name: string;
  club: string;
  goals: number;
  assists: number;
  matchesPlayed: number;
  performanceHistory: number[];
}

export interface TeamStats {
  id: string;
  name: string;
  rank: number;
  avgGoals: number;
  topScorer: string;
}

export interface StandingTeam {
  id: number;
  rank: number;
  name: string;
  logo: string;
  played: number;
  won: number;
  draw: number;
  lost: number;
  points: number;
  goalsFor: number;
  goalsAgainst: number;
  goalDifference: number;
}

// Mock fallback data
export const mockMatches: Match[] = [
  {
    id: "1",
    homeTeam: "Real Madrid",
    awayTeam: "FC Barcelona",
    score: "2 - 1",
    matchSummary: "Un Clasico intense avec un but décisif à la dernière minute.",
    league: "La Liga",
    status: "LIVE",
    date: "2026-02-18",
    time: "21:00",
    image: "https://images.unsplash.com/photo-1522778119026-d647f0596c20?q=80&w=1000&auto=format&fit=crop",
  },
  {
    id: "2",
    homeTeam: "Manchester City",
    awayTeam: "Liverpool",
    score: "1 - 1",
    matchSummary: "Une bataille tactique au sommet de la Premier League.",
    league: "Premier League",
    status: "LIVE",
    date: "2026-02-18",
    time: "20:00",
    image: "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?q=80&w=1000&auto=format&fit=crop",
  },
  {
    id: "3",
    homeTeam: "Bayern Munich",
    awayTeam: "Dortmund",
    score: "3 - 0",
    matchSummary: "Performance dominante dans Der Klassiker.",
    league: "Bundesliga",
    status: "FT",
    date: "2026-02-18",
    time: "18:30",
    image: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?q=80&w=1000&auto=format&fit=crop",
  },
  {
    id: "4",
    homeTeam: "PSG",
    awayTeam: "Marseille",
    score: "4 - 0",
    matchSummary: "Le Classique se termine par une victoire nette des Parisiens.",
    league: "Ligue 1",
    status: "FT",
    date: "2026-02-18",
    time: "17:00",
    image: "https://images.unsplash.com/photo-1504450758481-7338eba7524a?q=80&w=1000&auto=format&fit=crop",
  },
  {
    id: "5",
    homeTeam: "Inter Milan",
    awayTeam: "AC Milan",
    score: "0 - 0",
    matchSummary: "Un Derby della Madonnina tendu mais sans but.",
    league: "Serie A",
    status: "Upcoming",
    date: "2026-02-18",
    time: "22:45",
    image: "https://images.unsplash.com/photo-1518091043644-c1d445bccb0a?q=80&w=1000&auto=format&fit=crop",
  },
  {
    id: "6",
    homeTeam: "Arsenal",
    awayTeam: "Chelsea",
    score: "2 - 2",
    matchSummary: "Un derby londonien électrique avec quatre buts.",
    league: "Premier League",
    status: "LIVE",
    date: "2026-02-18",
    time: "21:00",
    image: "https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?q=80&w=1000&auto=format&fit=crop",
  },
];

export const mockTransfers: Transfer[] = [
  {
    id: "t1",
    playerName: "Kylian Mbappé",
    fromClub: "PSG",
    toClub: "Real Madrid",
    transferDate: "2024-07-01",
    marketValue: "180M€",
    league: "La Liga",
    playerImage: "https://images.unsplash.com/photo-1579952363873-27f3bade9f55?q=80&w=400&auto=format&fit=crop",
  },
  {
    id: "t2",
    playerName: "Erling Haaland",
    fromClub: "Dortmund",
    toClub: "Manchester City",
    transferDate: "2022-07-01",
    marketValue: "60M€",
    league: "Premier League",
    playerImage: "https://images.unsplash.com/photo-1560272564-c83b66b1ad12?q=80&w=400&auto=format&fit=crop",
  },
  {
    id: "t3",
    playerName: "Jude Bellingham",
    fromClub: "Dortmund",
    toClub: "Real Madrid",
    transferDate: "2023-06-15",
    marketValue: "103M€",
    league: "La Liga",
    playerImage: "https://images.unsplash.com/photo-1517466787929-bc90951d0974?q=80&w=400&auto=format&fit=crop",
  },
  {
    id: "t4",
    playerName: "Declan Rice",
    fromClub: "West Ham",
    toClub: "Arsenal",
    transferDate: "2023-07-15",
    marketValue: "116M€",
    league: "Premier League",
    playerImage: "https://images.unsplash.com/photo-1552674605-db6ffd4facb5?q=80&w=400&auto=format&fit=crop",
  },
  {
    id: "t5",
    playerName: "Lamine Yamal",
    fromClub: "FC Barcelona B",
    toClub: "FC Barcelona",
    transferDate: "2024-01-01",
    marketValue: "180M€",
    league: "La Liga",
    playerImage: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=400&auto=format&fit=crop",
  },
  {
    id: "t6",
    playerName: "Florian Wirtz",
    fromClub: "Bayer Leverkusen",
    toClub: "Bayern Munich",
    transferDate: "2025-07-01",
    marketValue: "150M€",
    league: "Bundesliga",
    playerImage: "https://images.unsplash.com/photo-1546519638-68e109498ffc?q=80&w=400&auto=format&fit=crop",
  },
];

export const mockPlayerStats: PlayerStats[] = [
  {
    id: "p1",
    name: "Erling Haaland",
    club: "Manchester City",
    goals: 28,
    assists: 7,
    matchesPlayed: 30,
    performanceHistory: [8, 9, 7, 10, 9],
  },
  {
    id: "p2",
    name: "Kylian Mbappé",
    club: "Real Madrid",
    goals: 25,
    assists: 11,
    matchesPlayed: 28,
    performanceHistory: [9, 8, 9, 7, 10],
  },
  {
    id: "p3",
    name: "Lamine Yamal",
    club: "FC Barcelona",
    goals: 14,
    assists: 18,
    matchesPlayed: 30,
    performanceHistory: [8, 9, 10, 9, 8],
  },
  {
    id: "p4",
    name: "Jude Bellingham",
    club: "Real Madrid",
    goals: 19,
    assists: 13,
    matchesPlayed: 29,
    performanceHistory: [7, 8, 9, 8, 9],
  },
];

export const mockTeamStats: TeamStats[] = [
  { id: "team1", name: "Manchester City", rank: 1, avgGoals: 3.1, topScorer: "Haaland" },
  { id: "team2", name: "Real Madrid", rank: 2, avgGoals: 2.8, topScorer: "Mbappé" },
  { id: "team3", name: "FC Barcelona", rank: 3, avgGoals: 2.6, topScorer: "Yamal" },
  { id: "team4", name: "Arsenal", rank: 4, avgGoals: 2.4, topScorer: "Saka" },
  { id: "team5", name: "Bayern Munich", rank: 5, avgGoals: 2.9, topScorer: "Kane" },
];

export interface Player {
  id: number;
  name: string;
  position: string;
  shirtNumber?: number;
}

export interface MatchEvent {
  time: { elapsed: number; extra?: number };
  team: { id: number; name: string; logo?: string };
  player: { id: number; name: string };
  assist?: { id: number; name: string };
  type: "GOAL" | "CARD" | "SUBSTITUTION" | "VAR";
  detail: string;
}

export interface MatchDetails {
  matchId: string;
  homeTeam: {
    id: number;
    name: string;
    formation?: string;
    lineup: Player[];
    bench: Player[];
    coach?: { id: number; name: string };
  };
  awayTeam: {
    id: number;
    name: string;
    formation?: string;
    lineup: Player[];
    bench: Player[];
    coach?: { id: number; name: string };
  };
  events: MatchEvent[];
}
