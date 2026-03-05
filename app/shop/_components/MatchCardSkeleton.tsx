"use client";

import * as React from "react";

export function MatchCardSkeleton() {
    return (
        <div className="relative h-48 w-full rounded-[2.5rem] overflow-hidden glass-card p-5 border border-white/5 bg-white/5">
            {/* Shimmer Effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full animate-[shimmer_2s_infinite]" />

            <div className="h-full flex flex-col justify-between">
                {/* Header Skeleton */}
                <div className="flex items-center justify-between">
                    <div className="h-3 w-24 bg-white/10 rounded-full" />
                    <div className="h-3 w-12 bg-white/10 rounded-full" />
                </div>

                {/* Content Skeleton */}
                <div className="flex items-center justify-between gap-4 mt-2">
                    {/* Team 1 */}
                    <div className="flex flex-col items-center gap-3 flex-1">
                        <div className="h-14 w-14 rounded-full bg-white/10" />
                        <div className="h-3 w-16 bg-white/10 rounded-full" />
                    </div>

                    {/* Middle */}
                    <div className="flex flex-col items-center gap-2">
                        <div className="h-8 w-12 bg-white/10 rounded-lg" />
                    </div>

                    {/* Team 2 */}
                    <div className="flex flex-col items-center gap-3 flex-1">
                        <div className="h-14 w-14 rounded-full bg-white/10" />
                        <div className="h-3 w-16 bg-white/10 rounded-full" />
                    </div>
                </div>

                {/* Footer Skeleton */}
                <div className="flex justify-center mt-2">
                    <div className="h-1 w-12 rounded-full bg-white/5" />
                </div>
            </div>
        </div>
    );
}
