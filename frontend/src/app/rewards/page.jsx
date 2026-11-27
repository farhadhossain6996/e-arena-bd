"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Trophy,
  Sparkles,
  Wallet,
  CheckCircle2,
} from "lucide-react";

const COPY = {
  en: {
    back: "Back",
    trophyAlt: "Victory Trophy",
    badge: "VICTORY CONFIRMED",
    wonText: "won",
    winner: "WINNER",
    totalPool: "Total pool (2 × entry)",
    platformFee: "Admin / platform fee",
    prizeEarned: "Prize earned",
    claimReward: "CLAIM REWARD",
    claimed: "CLAIMED",
    credited: "CREDITED",
    viewInWallet: "View in Wallet →",
    currency: "TK",
    currencyShort: "Tk",
  },
  bn: {
    back: "পেছনে যান",
    trophyAlt: "বিজয় ট্রফি",
    badge: "বিজয় নিশ্চিত হয়েছে",
    wonText: "জিতেছেন",
    winner: "বিজয়ী",
    totalPool: "মোট পুল (২ × এন্ট্রি)",
    platformFee: "অ্যাডমিন / প্ল্যাটফর্ম ফি",
    prizeEarned: "অর্জিত পুরস্কার",
    claimReward: "পুরস্কার ক্লেইম করুন",
    claimed: "ক্লেইমড",
    credited: "ক্রেডিট হয়েছে",
    viewInWallet: "ওয়ালেটে দেখুন →",
    currency: "টাকা",
    currencyShort: "টাকা",
  },
};

export default function RewardsPage() {
  const router = useRouter();
  const [lang, setLang] = useState("en");
  const [claimed, setClaimed] = useState(false);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    const syncLang = () => {
      try {
        const saved = window.localStorage.getItem("earena_lang");
        if (saved === "bn" || saved === "en") {
          setLang((prev) => {
            if (prev !== saved) {
              setImgError(false);
              return saved;
            }
            return prev;
          });
        }
      } catch {
        // Ignore storage access errors
      }
    };

    syncLang();

    const onCustomLang = (e) => {
      if (e?.detail === "bn" || e?.detail === "en") {
        setImgError(false);
        setLang(e.detail);
      } else {
        syncLang();
      }
    };

    window.addEventListener("earena-lang-change", onCustomLang);
    window.addEventListener("storage", syncLang);
    window.addEventListener("focus", syncLang);
    const interval = window.setInterval(syncLang, 400);

    return () => {
      window.removeEventListener("earena-lang-change", onCustomLang);
      window.removeEventListener("storage", syncLang);
      window.removeEventListener("focus", syncLang);
      window.clearInterval(interval);
    };
  }, []);

  const t = COPY[lang] || COPY.en;

  const totalPool = 100.0;
  const platformFee = 20.0;
  const prizeEarned = 80.0;

  const handleBack = () => {
    if (typeof window !== "undefined" && window.history.length > 1) {
      router.back();
    } else {
      router.push("/matches");
    }
  };

  const handleClaim = () => {
    setClaimed(true);
  };

  return (
    <section className="mx-auto max-w-5xl px-4 py-6 sm:py-10">
      <div className="mx-auto w-full max-w-xl">
        {/* Top Back Arrow Bar */}
        <div className="mb-4">
          <button
            type="button"
            onClick={handleBack}
            className="group inline-flex items-center gap-1.5 rounded-lg border border-zinc-800/90 bg-zinc-950/90 px-3 py-1.5 text-xs font-semibold text-zinc-300 hover:border-emerald-500/45 hover:text-emerald-400 transition"
          >
            <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" />
            <span>{t.back}</span>
          </button>
        </div>

        <div className="relative w-full overflow-hidden rounded-3xl border border-emerald-500/35 bg-[#090c0b] px-6 py-8 sm:px-10 sm:py-10 shadow-[0_0_50px_rgba(16,185,129,0.14)]">
          {/* Subtle grid lines */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-35"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)",
              backgroundSize: "36px 36px",
            }}
          />

          {/* Top ambient emerald glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-64 w-80 rounded-full bg-emerald-500/20 blur-3xl"
          />

          <div className="relative z-10 flex flex-col items-center text-center">
            {/* Trophy Artwork */}
            <div className="relative flex h-28 w-28 items-center justify-center rounded-2xl border border-emerald-500/25 bg-zinc-950/90 shadow-[0_0_30px_rgba(16,185,129,0.22)] overflow-hidden">
              {!imgError ? (
                <img
                  key={`${lang}-${imgError}`}
                  src="/images/trophy.png"
                  alt={t.trophyAlt}
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex flex-col items-center justify-center">
                  <Trophy className="h-12 w-12 text-emerald-400 drop-shadow-[0_0_12px_rgba(16,185,129,0.6)]" />
                </div>
              )}
            </div>

            {/* Victory Badge */}
            <div className="mt-5 inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-950/70 px-3.5 py-1 text-[11px] font-bold tracking-wider text-emerald-400 uppercase">
              <Sparkles className="h-3 w-3" />
              <span>{t.badge}</span>
            </div>

            {/* Match Result Title */}
            <h1 className="mt-4 text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
              Player_A {t.wonText} 3-1
            </h1>

            {/* Scoreboard */}
            <div className="mt-6 flex items-center justify-center gap-8 sm:gap-12">
              <div className="flex flex-col items-center">
                <span className="text-4xl sm:text-5xl font-black text-emerald-400 leading-none tabular-nums">
                  3
                </span>
                <span className="mt-2 text-sm font-bold text-white">
                  Player_A
                </span>
                <span className="mt-0.5 text-[10px] font-bold tracking-widest text-emerald-400 uppercase">
                  {t.winner}
                </span>
              </div>

              <span className="text-2xl font-bold text-zinc-600 pb-4">:</span>

              <div className="flex flex-col items-center">
                <span className="text-4xl sm:text-5xl font-black text-zinc-500 leading-none tabular-nums">
                  1
                </span>
                <span className="mt-2 text-sm font-semibold text-zinc-300">
                  Player_B
                </span>
                <span className="mt-0.5 text-[10px] font-semibold tracking-widest text-transparent select-none uppercase">
                  LOSER
                </span>
              </div>
            </div>

            {/* Breakdown Box */}
            <div className="mt-7 w-full rounded-2xl border border-zinc-800/90 bg-zinc-950/90 px-5 py-4 text-xs sm:text-sm divide-y divide-zinc-800/70">
              <div className="flex items-center justify-between pb-3">
                <span className="text-zinc-400">{t.totalPool}</span>
                <span className="font-mono font-bold text-white tabular-nums">
                  {totalPool.toFixed(2)} {t.currencyShort}
                </span>
              </div>

              <div className="flex items-center justify-between py-3">
                <span className="text-zinc-400">{t.platformFee}</span>
                <span className="font-mono font-bold text-rose-400 tabular-nums">
                  -{platformFee.toFixed(2)} {t.currencyShort}
                </span>
              </div>

              <div className="flex items-center justify-between pt-3">
                <span className="font-semibold text-zinc-200">
                  {t.prizeEarned}
                </span>
                <span className="font-mono font-extrabold text-emerald-400 tabular-nums">
                  {prizeEarned.toFixed(2)} {t.currencyShort}
                </span>
              </div>
            </div>

            {/* Claim Reward Button */}
            {!claimed ? (
              <button
                type="button"
                onClick={handleClaim}
                className="mt-6 flex w-full items-center justify-center gap-2.5 rounded-xl bg-emerald-500 px-6 py-3.5 text-xs sm:text-sm font-extrabold tracking-wider text-zinc-950 uppercase shadow-[0_0_28px_rgba(16,185,129,0.35)] hover:bg-emerald-400 transition"
              >
                <Wallet className="h-4 w-4" />
                <span>
                  {t.claimReward} · {prizeEarned.toFixed(2)} {t.currency}
                </span>
              </button>
            ) : (
              <div className="mt-6 w-full space-y-3">
                <div className="flex items-center justify-center gap-2 rounded-xl border border-emerald-500/35 bg-emerald-950/60 px-4 py-3 text-xs sm:text-sm font-bold text-emerald-400">
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  <span>
                    {t.claimed} · {prizeEarned.toFixed(2)} {t.currency}{" "}
                    {t.credited}
                  </span>
                </div>
                <Link
                  href="/wallet"
                  className="inline-block text-xs font-medium text-zinc-400 hover:text-emerald-400 underline underline-offset-4 transition"
                >
                  {t.viewInWallet}
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}