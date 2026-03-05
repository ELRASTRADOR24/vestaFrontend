"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Tv2, Star, Target, BarChart3, Globe, User, LogOut, ShieldCheck } from "lucide-react";
import { useAuth } from "@/app/context/AuthContext";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle,
  SheetHeader,
} from "@/components/ui/sheet";
import { ThemeToggle } from "@/components/theme-toggle";
import { useLang } from "@/app/context/language";

export function Header() {
  const [isScrolled, setIsScrolled] = React.useState(false);
  const pathname = usePathname();
  const { t } = useLang();
  const { user, logout } = useAuth();

  const navLinks = [
    { href: "/shop", label: t("nav.live"), icon: Tv2 },
    { href: "/favorites", label: t("nav.favorites"), icon: Star },
    { href: "/predictions", label: t("nav.predictions"), icon: Target },
    { href: "/stats", label: t("nav.stats"), icon: BarChart3 },
    ...(user?.role === "admin" ? [{ href: "/admin", label: t("nav.admin"), icon: ShieldCheck }] : []),
  ];

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Moved outside to prevent recreation on every render
  function LangToggle() {
    const { lang, setLang } = useLang();

    return (
      <button
        onClick={() => setLang(lang === "en" ? "fr" : "en")}
        className="flex items-center gap-1.5 px-3 py-1.5 rounded-full glass-panel hover:bg-white/20 transition-all text-xs font-black uppercase tracking-widest text-muted-foreground hover:text-foreground hover:border-white/30"
        aria-label="Toggle language"
      >
        <Globe className="h-3.5 w-3.5" />
        {lang === "en" ? "FR" : "EN"}
      </button>
    );
  }

  return (
    <header
      className={cn(
        "sticky top-4 z-50 w-[95%] mx-auto rounded-full transition-all duration-500",
        isScrolled
          ? "glass-panel mx-auto mt-2 py-2"
          : "bg-transparent py-4 border-transparent",
      )}
    >
      <div className="container mx-auto flex h-14 items-center justify-between px-6">
        {/* Logo */}
        <Link
          href="/"
          className="text-2xl font-black tracking-tighter hover:opacity-80 transition-opacity text-foreground flex items-center gap-2"
        >
          <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center text-white shadow-inner">
            V
          </div>
          VESTA
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-2">
          {navLinks.map((link) => {
            const Icon = link.icon;
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-black uppercase tracking-tight transition-all duration-300 active:scale-95 border",
                  isActive
                    ? "bg-primary text-white shadow-clay border-primary scale-105"
                    : "text-muted-foreground hover:text-foreground glass-panel hover:bg-white/10 hover:border-white/20",
                )}
              >
                <Icon className="h-4 w-4" />
                {link.label}
              </Link>
            );
          })}
          <div className="ml-4 pl-4 border-l border-border/50 flex items-center gap-4">
            <LangToggle />
            <ThemeToggle />

            {user ? (
              <div className="flex items-center gap-3 pl-4 border-l border-border/50">
                <div className="flex flex-col items-end">
                  <span className="text-[10px] font-black uppercase tracking-widest text-primary italic">Pro Member</span>
                  <span className="text-xs font-black uppercase tracking-tight">{user.name || user.email.split('@')[0]}</span>
                </div>
                <Button
                  onClick={logout}
                  variant="ghost"
                  size="icon"
                  className="h-10 w-10 rounded-full glass-panel hover:bg-destructive/10 hover:text-destructive hover:border-destructive/30 active:scale-90 transition-all"
                  title="Logout"
                >
                  <LogOut className="h-4 w-4" />
                </Button>
              </div>
            ) : (
              <Link href="/login">
                <Button className="rounded-full px-6 py-2.5 bg-primary text-white font-black uppercase tracking-widest text-[10px] shadow-clay hover:scale-105 active:scale-95 transition-all border border-primary/50">
                  Join The Squad
                </Button>
              </Link>
            )}
          </div>
        </nav>

        {/* Mobile Navigation */}
        <div className="flex items-center gap-3 md:hidden">
          <LangToggle />
          <ThemeToggle />
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="h-10 w-10 rounded-full bg-white/50 shadow-sm">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Toggle menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[350px] rounded-l-3xl border-none shadow-2xl">
              <SheetHeader className="mb-8 flex flex-row items-center justify-between">
                <SheetTitle className="text-left text-2xl font-black">VESTA</SheetTitle>
                {user ? (
                  <button onClick={logout} className="p-2 rounded-full bg-destructive/10 text-destructive">
                    <LogOut className="h-5 w-5" />
                  </button>
                ) : (
                  <Link href="/login">
                    <User className="h-6 w-6 text-primary" />
                  </Link>
                )}
              </SheetHeader>
              <nav className="flex flex-col gap-3">
                {navLinks.map((link) => {
                  const Icon = link.icon;
                  const isActive = pathname === link.href;
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      className={cn(
                        "flex items-center gap-4 px-6 py-5 rounded-2xl text-xl font-black uppercase tracking-tight transition-all active:scale-95",
                        isActive
                          ? "bg-primary text-white shadow-clay scale-[1.02]"
                          : "bg-secondary/30 text-foreground hover:bg-secondary/50",
                      )}
                    >
                      <Icon className="h-6 w-6" />
                      {link.label}
                    </Link>
                  );
                })}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
