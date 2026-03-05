"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/app/context/AuthContext";
import { useLang } from "@/app/context/language";
import {
    Users,
    ShieldCheck,
    Activity,
    TrendingUp,
    ShoppingBag,
    Package,
    ArrowLeft,
    TrendingDown,
    Zap
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { cn } from "@/lib/utils";

export default function AdminPage() {
    const { user, isLoading } = useAuth();
    const { t } = useLang();
    const router = useRouter();

    React.useEffect(() => {
        if (!isLoading && (!user || user.role !== 'admin')) {
            router.push('/');
        }
    }, [user, isLoading, router]);

    if (isLoading || (!user || user.role !== 'admin')) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-[#0a0a0c]">
                <Activity className="h-8 w-8 text-primary animate-spin" />
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#0a0a0c] text-white py-12 px-4">
            <div className="max-w-7xl mx-auto">
                {/* Header Section */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
                    <div>
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-panel border border-primary/20 mb-4">
                            <ShieldCheck className="h-3.5 w-3.5 text-primary" />
                            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-primary">System Overlord</span>
                        </div>
                        <h1 className="text-6xl md:text-7xl font-black uppercase tracking-tighter italic leading-none">
                            Command <span className="text-white/20">Center</span>
                        </h1>
                    </div>
                    <Link href="/">
                        <Button variant="ghost" className="rounded-full glass-panel gap-2 font-black uppercase tracking-widest text-[10px]">
                            <ArrowLeft className="h-4 w-4" /> Exit Command
                        </Button>
                    </Link>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                    {[
                        { label: 'Active Users', value: '1,284', trend: '+12%', icon: Users, color: 'text-blue-500' },
                        { label: 'System Load', value: '24%', trend: 'Stable', icon: Activity, color: 'text-emerald-500' },
                        { label: 'API Calls', value: '45.2k', trend: '+8%', icon: Zap, color: 'text-amber-500' },
                        { label: 'Revenue', value: '$12.4k', trend: '+22%', icon: TrendingUp, color: 'text-primary' },
                    ].map((stat, i) => (
                        <div key={i} className="glass-panel p-8 rounded-[3rem] group hover:border-white/20 transition-all duration-500">
                            <div className="flex justify-between items-start mb-4">
                                <div className={cn("p-4 rounded-3xl glass-panel", stat.color)}>
                                    <stat.icon className="h-6 w-6" />
                                </div>
                                <span className="text-[10px] font-black text-emerald-500 uppercase tracking-widest">{stat.trend}</span>
                            </div>
                            <h3 className="text-4xl font-black tracking-tighter italic mb-1">{stat.value}</h3>
                            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-white/30">{stat.label}</p>
                        </div>
                    ))}
                </div>

                {/* Main Content Area */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Activity Feed */}
                    <div className="lg:col-span-2 glass-panel p-10 rounded-[3rem] relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-[100px] -mr-32 -mt-32" />

                        <div className="flex justify-between items-center mb-10 relative z-10">
                            <h3 className="text-2xl font-black uppercase tracking-tight italic">Global Pulse</h3>
                            <div className="flex gap-2">
                                <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                                <span className="text-[10px] font-black uppercase tracking-widest text-emerald-500">Live Optimization</span>
                            </div>
                        </div>

                        <div className="space-y-6 relative z-10">
                            {[1, 2, 3, 4, 5].map((_, i) => (
                                <div key={i} className="flex items-center gap-6 p-4 rounded-[2rem] hover:bg-white/5 transition-all border border-transparent hover:border-white/10 group">
                                    <div className="h-12 w-12 rounded-2xl glass-panel flex items-center justify-center font-black text-primary text-sm shadow-inner group-hover:scale-110 transition-transform">
                                        {['US', 'FR', 'UK', 'IT', 'DE'][i]}
                                    </div>
                                    <div className="flex-1">
                                        <p className="text-sm font-black tracking-tight">System Update Protocol {400 + i}</p>
                                        <p className="text-[10px] font-bold text-white/30 uppercase tracking-widest">Shard distribution complete</p>
                                    </div>
                                    <span className="text-[10px] font-black text-white/20 uppercase tracking-widest">2m ago</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Quick Controls */}
                    <div className="space-y-6">
                        <div className="glass-panel p-10 rounded-[3rem]">
                            <h3 className="text-2xl font-black uppercase tracking-tight italic mb-8">Quick System</h3>
                            <div className="grid grid-cols-1 gap-4">
                                <Button className="w-full py-8 rounded-3xl glass-panel border border-white/10 hover:bg-white/5 font-black uppercase tracking-widest gap-3 justify-start px-8 hover:translate-x-2 transition-all">
                                    <Package className="h-5 w-5 text-blue-500" /> Database Clean
                                </Button>
                                <Button className="w-full py-8 rounded-3xl glass-panel border border-white/10 hover:bg-white/5 font-black uppercase tracking-widest gap-3 justify-start px-8 hover:translate-x-2 transition-all">
                                    <Users className="h-5 w-5 text-purple-500" /> User Audit
                                </Button>
                                <Button className="w-full py-8 rounded-3xl glass-panel border border-white/10 hover:bg-white/5 font-black uppercase tracking-widest gap-3 justify-start px-8 hover:translate-x-2 transition-all text-red-500">
                                    <ShieldCheck className="h-5 w-5" /> Flush Cache
                                </Button>
                            </div>
                        </div>

                        <div className="bg-primary/10 border border-primary/20 p-10 rounded-[3rem] relative overflow-hidden group">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 rounded-full blur-[50px] -mr-16 -mt-16 group-hover:bg-primary/30 transition-all duration-1000" />
                            <h3 className="text-2xl font-black uppercase tracking-tight italic mb-2 relative z-10 text-primary">Mission Critical</h3>
                            <p className="text-xs font-bold text-primary/60 uppercase tracking-widest mb-6 relative z-10 italic">Core AI engine performing at 98.4% efficiency</p>
                            <Button className="w-full py-8 rounded-2xl bg-primary text-white font-black uppercase tracking-widest relative z-10 shadow-[0_0_30px_rgba(var(--color-primary-rgb),0.3)] hover:scale-[1.02] active:scale-[0.98] transition-all">
                                Initialize AI Sync
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
