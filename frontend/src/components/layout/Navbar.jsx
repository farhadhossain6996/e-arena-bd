"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import {
  Zap,
  LayoutGrid,
  Gamepad2,
  Swords,
  Crown,
  Trophy,
  Wallet,
  Bell,
  Menu,
  X,
  ChevronRight,
  Languages,
} from "lucide-react";

const TRANSLATIONS = {
  en: {
    hub: "Game Hub",
    lobby: "Lobby",
    room: "Match Room",
    worldcup: "World Cup",
    rewards: "Rewards",
    wallet: "Wallet",
    rank: "Lv. 24 · Gold III",
    notifications: "Notifications",
    openMenu: "Open menu",
    closeMenu: "Close menu",
  },
  bn: {
    hub: "গেম হাব",
    lobby: "লবি",
    room: "ম্যাচ রুম",
    worldcup: "ওয়ার্ল্ড কাপ",
    rewards: "রিওয়ার্ডস",
    wallet: "ওয়ালেট",
    rank: "লেভেল ২৪ · গোল্ড III",
    notifications: "নোটিফিকেশন",
    openMenu: "মেনু খুলুন",
    closeMenu: "মেনু বন্ধ করুন",
  },
};

const NAV_ITEMS = [
  { key: "hub", href: "/", Icon: LayoutGrid },
  { key: "lobby", href: "/matches", Icon: Gamepad2 },
  { key: "room", href: "/match-room", Icon: Swords },
  { key: "worldcup", href: "/worldcup", Icon: Crown },
  { key: "rewards", href: "/rewards", Icon: Trophy },
  { key: "wallet", href: "/wallet", Icon: Wallet },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [lang, setLang] = useState("en");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("earena_lang");
      if (saved === "bn" || saved === "en") {
        setLang(saved);
      }
    } catch {
      // Ignore storage access errors
    }
  }, []);

  const toggleLanguage = () => {
    const nextLang = lang === "en" ? "bn" : "en";
    setLang(nextLang);
    try {
      window.localStorage.setItem("earena_lang", nextLang);
      window.dispatchEvent(
        new CustomEvent("earena-lang-change", { detail: nextLang })
      );
    } catch {
      // Ignore storage access errors
    }
  };

  const t = TRANSLATIONS[lang] || TRANSLATIONS.en;

  const isRouteActive = (href) => {
    const basePath = href.split("?")[0];
    if (basePath === "/") return pathname === "/";
    return pathname === basePath || pathname.startsWith(`${basePath}/`);
  };

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-zinc-800/80 bg-[#050606]/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 sm:gap-4 px-3.5 sm:px-6">
        {/* Left: Brand Logo */}
        <Link
          href="/"
          className="group flex items-center gap-2 sm:gap-3 shrink-0 min-w-0"
        >
          <span className="flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-400 to-emerald-600 text-zinc-950 shadow-[0_0_20px_rgba(16,185,129,0.35)] group-hover:scale-[1.04] transition">
            <Zap
              className="h-4 w-4 sm:h-5 sm:w-5 fill-zinc-950"
              strokeWidth={2.2}
            />
          </span>
          <span className="text-sm sm:text-lg font-extrabold tracking-tight text-white whitespace-nowrap">
            E-ARENA <span className="text-emerald-400">BD</span>
          </span>
        </Link>

        {/* Center: Primary Navigation (Desktop) */}
        <nav
          aria-label="Primary"
          className="hidden lg:flex items-center gap-1 xl:gap-1.5"
        >
          {NAV_ITEMS.map(({ key, href, Icon }) => {
            const isActive = isRouteActive(href);
            const label = t[key];

            return (
              <Link
                key={key}
                href={href}
                aria-current={isActive ? "page" : undefined}
                className={`inline-flex items-center gap-2 rounded-xl px-3 xl:px-3.5 py-2 text-xs xl:text-sm font-medium transition-all duration-200 whitespace-nowrap ${
                  isActive
                    ? "border border-emerald-500/35 bg-emerald-950/65 text-emerald-400 shadow-[inset_0_0_12px_rgba(16,185,129,0.12)]"
                    : "border border-transparent text-zinc-400 hover:border-emerald-500/20 hover:bg-zinc-900/75 hover:text-zinc-200"
                }`}
              >
                <Icon
                  className={`h-4 w-4 shrink-0 transition-colors ${
                    isActive ? "text-emerald-400" : "text-zinc-400"
                  }`}
                />
                <span>{label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Right: Language Switcher + Wallet Pill + Bell + Player Profile + Mobile Toggle */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
          {/* Bangla / English Translator Switch */}
          <button
            type="button"
            onClick={toggleLanguage}
            aria-label="Switch language between Bangla and English"
            title={
              lang === "en" ? "Switch to Bangla" : "Switch to English"
            }
            className="inline-flex items-center gap-1.5 rounded-full border border-cyan-500/30 bg-cyan-950/35 px-2.5 sm:px-3 py-1.5 text-xs font-bold text-cyan-300 hover:border-cyan-400/60 hover:bg-cyan-950/60 transition whitespace-nowrap"
          >
            <Languages className="h-3.5 w-3.5 text-cyan-400 shrink-0" />
            <span>{lang === "en" ? "বাংলা" : "EN"}</span>
          </button>

          <Link
            href="/wallet"
            className="inline-flex items-center gap-1.5 sm:gap-2 rounded-full border border-emerald-500/25 bg-[#09120e] px-2.5 sm:px-3.5 py-1.5 text-xs sm:text-sm hover:border-emerald-500/55 hover:bg-[#0c1a14] transition whitespace-nowrap"
          >
            <Wallet className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-emerald-400 shrink-0" />
            <span className="font-bold text-white tabular-nums">500.00</span>
            <span className="font-medium text-zinc-400">
              {lang === "bn" ? "টাকা" : "Tk"}
            </span>
          </Link>

          <Link
            href="/matches?tab=direct"
            aria-label={t.notifications}
            className="relative flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-xl border border-zinc-800/90 bg-zinc-900/70 text-zinc-300 hover:border-emerald-500/40 hover:text-white transition shrink-0"
          >
            <Bell className="h-4 w-4" />
            <span className="absolute -top-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-cyan-400 ring-2 ring-[#050606]" />
          </Link>

          {/* Desktop / Tablet Player Badge */}
          <div className="hidden sm:flex items-center gap-2.5 pl-1">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-400 to-cyan-400 text-xs font-extrabold text-zinc-950 shadow-[0_0_16px_rgba(16,185,129,0.2)]">
              PA
            </div>
            <div className="leading-tight">
              <p className="text-xs sm:text-sm font-bold text-white">
                Player_A
              </p>
              <p className="text-[11px] text-zinc-400">{t.rank}</p>
            </div>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? t.closeMenu : t.openMenu}
            aria-expanded={mobileOpen}
            className={`lg:hidden flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-xl border transition shrink-0 ${
              mobileOpen
                ? "border-emerald-500/45 bg-emerald-950/60 text-emerald-400"
                : "border-zinc-800 bg-zinc-900 text-zinc-300 hover:border-emerald-500/40 hover:text-white"
            }`}
          >
            {mobileOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Drawer Nav */}
      {mobileOpen && (
        <nav
          aria-label="Primary mobile"
          className="lg:hidden border-t border-zinc-800/80 bg-[#070908]/98 px-3.5 sm:px-6 py-4 space-y-3 shadow-2xl"
        >
          {/* Mobile Player Profile Strip */}
          <div className="flex items-center justify-between gap-3 rounded-2xl border border-zinc-800/90 bg-[#0c0f0e] p-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-400 to-cyan-400 text-xs font-extrabold text-zinc-950">
                PA
              </div>
              <div className="min-w-0">
                <p className="truncate text-sm font-bold text-white">
                  Player_A
                </p>
                <p className="text-[11px] text-emerald-400/90 font-medium">
                  {t.rank}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={toggleLanguage}
                className="inline-flex items-center gap-1 rounded-lg border border-cyan-500/35 bg-cyan-950/45 px-2.5 py-1.5 text-xs font-bold text-cyan-300 hover:bg-cyan-950/70 transition"
              >
                <Languages className="h-3.5 w-3.5 text-cyan-400" />
                <span>{lang === "en" ? "বাংলা" : "EN"}</span>
              </button>

              <Link
                href="/wallet"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1.5 text-xs font-bold text-emerald-300 hover:bg-emerald-500 hover:text-zinc-950 transition"
              >
                <span>500.00 {lang === "bn" ? "টাকা" : "Tk"}</span>
              </Link>
            </div>
          </div>

          {/* Mobile Navigation Links */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
            {NAV_ITEMS.map(({ key, href, Icon }) => {
              const isActive = isRouteActive(href);
              const label = t[key];

              return (
                <Link
                  key={key}
                  href={href}
                  aria-current={isActive ? "page" : undefined}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition ${
                    isActive
                      ? "border border-emerald-500/40 bg-emerald-950/65 text-emerald-400 shadow-[inset_0_0_12px_rgba(16,185,129,0.1)]"
                      : "border border-zinc-800/60 bg-[#0a0c0b] text-zinc-300 hover:border-emerald-500/25 hover:bg-zinc-900 hover:text-white"
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <Icon
                      className={`h-4 w-4 ${
                        isActive ? "text-emerald-400" : "text-zinc-400"
                      }`}
                    />
                    <span>{label}</span>
                  </span>
                  <ChevronRight
                    className={`h-4 w-4 ${
                      isActive ? "text-emerald-400" : "text-zinc-600"
                    }`}
                  />
                </Link>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}