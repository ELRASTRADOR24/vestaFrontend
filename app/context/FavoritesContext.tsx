"use client";

import React, {
    createContext,
    useContext,
    useState,
    ReactNode,
    useEffect,
    useCallback,
} from "react";
import { Match } from "./types";
import { useAuth } from "./AuthContext";
import { API_URL } from "@/app/config";

interface FavoritesContextType {
    favorites: Match[];
    addToFavorites: (match: Match) => void;
    removeFromFavorites: (matchId: string) => void;
    isFavorite: (matchId: string) => boolean;
    clearFavorites: () => void;
    isSyncing: boolean;
}

const FavoritesContext = createContext<FavoritesContextType | undefined>(
    undefined,
);

export const FavoritesProvider = ({ children }: { children: ReactNode }) => {
    const [favorites, setFavorites] = useState<Match[]>([]);
    const [isInitialized, setIsInitialized] = useState(false);
    const [isSyncing, setIsSyncing] = useState(false);
    const { token, user } = useAuth();

    // 1. Initial load from LocalStorage
    useEffect(() => {
        const savedFavorites = localStorage.getItem("sports-favorites");
        if (savedFavorites) {
            try {
                setFavorites(JSON.parse(savedFavorites));
            } catch (e) {
                console.error("Failed to parse favorites from localStorage", e);
            }
        }
        setIsInitialized(true);
    }, []);

    // 2. Sync with Backend on Auth change
    useEffect(() => {
        if (!isInitialized) return;

        const syncFavorites = async () => {
            if (!token) return;
            setIsSyncing(true);
            try {
                // First, upload any local favorites to backend (Syncing)
                if (favorites.length > 0) {
                    await Promise.all(favorites.map(match =>
                        fetch(`${API_URL}/user/favorites`, {
                            method: 'POST',
                            headers: {
                                'Content-Type': 'application/json',
                                'Authorization': `Bearer ${token}`
                            },
                            body: JSON.stringify({ match })
                        })
                    ));
                }

                // Then, fetch the full list from backend
                const res = await fetch(`${API_URL}/user/favorites`, {
                    headers: { 'Authorization': `Bearer ${token}` }
                });
                if (res.ok) {
                    const data = await res.json();
                    setFavorites(data);
                }
            } catch (e) {
                console.error("Sync Error:", e);
            } finally {
                setIsSyncing(false);
            }
        };

        syncFavorites();
    }, [token, isInitialized]);

    // 3. Keep LocalStorage updated
    useEffect(() => {
        if (isInitialized) {
            localStorage.setItem("sports-favorites", JSON.stringify(favorites));
        }
    }, [favorites, isInitialized]);

    const addToFavorites = useCallback(async (match: Match) => {
        setFavorites((prev) => {
            const existing = prev.find((item) => item.id === match.id);
            if (existing) return prev;
            return [...prev, match];
        });

        if (token) {
            try {
                await fetch(`${API_URL}/user/favorites`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}`
                    },
                    body: JSON.stringify({ match })
                });
            } catch (e) {
                console.error("Add Favorite Remote Error:", e);
            }
        }
    }, [token]);

    const removeFromFavorites = useCallback(async (matchId: string) => {
        setFavorites((prev) => prev.filter((item) => item.id !== matchId));

        if (token) {
            try {
                await fetch(`${API_URL}/user/favorites/${matchId}`, {
                    method: 'DELETE',
                    headers: { 'Authorization': `Bearer ${token}` }
                });
            } catch (e) {
                console.error("Remove Favorite Remote Error:", e);
            }
        }
    }, [token]);

    const isFavorite = useCallback(
        (matchId: string) => {
            return favorites.some((item) => item.id === matchId);
        },
        [favorites],
    );

    const clearFavorites = () => setFavorites([]);

    return (
        <FavoritesContext.Provider
            value={{
                favorites,
                addToFavorites,
                removeFromFavorites,
                isFavorite,
                clearFavorites,
                isSyncing
            }}
        >
            {children}
        </FavoritesContext.Provider>
    );
};

export const useFavorites = () => {
    const context = useContext(FavoritesContext);
    if (!context)
        throw new Error("useFavorites must be used within a FavoritesProvider");
    return context;
};
