"use client";

import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Linkedin, Code2, Database, Globe } from "lucide-react";

export default function AboutPage() {
    return (
        <div className="min-h-screen pt-20 pb-10">
            <div className="container mx-auto px-4 max-w-4xl">

                {/* Header */}
                <div className="mb-12">
                    <Link href="/" className="inline-flex items-center gap-2 text-muted-foreground hover:text-white transition-colors mb-6">
                        <ArrowLeft className="h-4 w-4" /> Back to Dashboard
                    </Link>
                    <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tighter italic mb-6">
                        About <span className="text-primary">VESTA</span>
                    </h1>
                    <p className="text-xl text-muted-foreground max-w-2xl leading-relaxed">
                        VESTA is a high-performance sports intelligence platform designed to showcase the future of real-time data visualization and modern web architecture.
                    </p>
                </div>

                {/* Creator Card */}
                <div className="bg-zinc-900/50 border border-white/10 rounded-[2.5rem] p-8 md:p-12 mb-12 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-[100px] -mr-20 -mt-20 group-hover:bg-primary/20 transition-colors duration-700" />

                    <div className="relative z-10">
                        <h2 className="text-sm font-bold uppercase tracking-widest text-primary mb-2">Architect & Developer</h2>
                        <h3 className="text-3xl md:text-4xl font-black uppercase italic mb-6">Johansonn Bonheur Nzoda Kalelo</h3>
                        <p className="text-white/70 mb-8 max-w-xl">
                            This platform serves as a comprehensive portfolio piece, demonstrating expertise in full-stack development, real-time data integration, and premium UI/UX design.
                        </p>

                        <Button asChild className="rounded-full h-12 px-8 bg-[#0077b5] hover:bg-[#006396] text-white font-bold uppercase tracking-wide gap-2 shadow-lg hover:scale-105 transition-all">
                            <Link href="https://www.linkedin.com/" target="_blank">
                                <Linkedin className="h-5 w-5" /> Connect on LinkedIn
                            </Link>
                        </Button>
                    </div>
                </div>

                {/* Tech Stack Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
                    <div className="bg-zinc-900/30 border border-white/5 rounded-3xl p-6 hover:border-white/10 transition-colors">
                        <div className="h-10 w-10 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400 mb-4">
                            <Globe className="h-5 w-5" />
                        </div>
                        <h4 className="text-lg font-black uppercase italic mb-2">Modern Web</h4>
                        <p className="text-sm text-muted-foreground">Built with Next.js 14, React, and Tailwind CSS for a seamless, app-like experience.</p>
                    </div>

                    <div className="bg-zinc-900/30 border border-white/5 rounded-3xl p-6 hover:border-white/10 transition-colors">
                        <div className="h-10 w-10 rounded-full bg-green-500/20 flex items-center justify-center text-green-400 mb-4">
                            <Activity className="h-5 w-5" />
                        </div>
                        <h4 className="text-lg font-black uppercase italic mb-2">Live Data</h4>
                        <p className="text-sm text-muted-foreground">Real-time integration with external sports providers for up-to-the-second scores.</p>
                    </div>

                    <div className="bg-zinc-900/30 border border-white/5 rounded-3xl p-6 hover:border-white/10 transition-colors">
                        <div className="h-10 w-10 rounded-full bg-purple-500/20 flex items-center justify-center text-purple-400 mb-4">
                            <Database className="h-5 w-5" />
                        </div>
                        <h4 className="text-lg font-black uppercase italic mb-2">Robust Backend</h4>
                        <p className="text-sm text-muted-foreground">Powered by Node.js, Express, and MongoDB for secure user data and favorites.</p>
                    </div>
                </div>

            </div>
        </div>
    );
}

function Activity(props: React.SVGProps<SVGSVGElement>) {
    return (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
        </svg>
    );
}
