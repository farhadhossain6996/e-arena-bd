"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Users,
  Wallet,
  Swords,
  ShieldCheck,
  ArrowRight,
  Crown,
} from "lucide-react";

const STAT_CONFIG = [
  {
    key: "online",
    target: 3412,
    format: (v) => v.toLocaleString("en-US"),
    label: "Players online",
    Icon: Users,
    liveDot: true,
  },
  {
    key: "payout",
    target: 1.2,
    decimals: 1,
    format: (v) => `${v.toFixed(1)}L Tk`,
    label: "Paid out today",
    Icon: Wallet,
    liveDot: false,
  },
  {
    key: "matches",
    target: 2086,
    format: (v) => v.toLocaleString("en-US"),
    label: "Matches today",
    Icon: Swords,
    liveDot: false,
  },
  {
    key: "escrow",
    target: 100,
    format: (v) => `${Math.round(v)}%`,
    label: "Escrow protected",
    Icon: ShieldCheck,
    liveDot: false,
  },
];

export default function HeroSection() {
  const [progress, setProgress] = useState(1);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      setProgress(1);
      return;
    }

    let frameId;
    const startTime = performance.now();
    const duration = 1550; // Slow, smooth count-up (~1.55s)
    setProgress(0);

    const tick = (now) => {
      const elapsed = now - startTime;
      const t = Math.min(elapsed / duration, 1);
      // Gentle ease-out quart for a calm finish
      const eased = 1 - Math.pow(1 - t, 4);
      setProgress(eased);
      if (t < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, []);

  return (
    <section className="mx-auto max-w-6xl px-4 pt-6 pb-10 sm:px-6 sm:pt-8">
      <div className="group/hero relative overflow-hidden rounded-2xl border border-zinc-800/90 bg-[#0b0d0c] p-6 sm:p-10 md:p-12 hover:border-emerald-500/45 hover:shadow-[0_0_32px_rgba(16,185,129,0.08)] transition-all duration-300">
        {/* Subtle grid lines */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-35"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />

        {/* Top-right emerald ambient glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-emerald-500/15 blur-3xl group-hover/hero:bg-emerald-500/20 transition-colors duration-300"
        />

        <div className="relative z-10">
          {/* Season badge */}
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-950/60 px-3.5 py-1 text-[11px] font-semibold tracking-wider text-emerald-400 uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
            SEASON 3 IS LIVE
          </div>

          {/* Headline */}
          <h1 className="mt-5 max-w-2xl text-3xl sm:text-5xl md:text-[54px] font-extrabold tracking-tight text-white leading-[1.08]">
            Play 1v1. Own the pitch.{" "}
            <span className="block text-emerald-400">Win real Taka.</span>
          </h1>

          {/* Subtitle */}
          <p className="mt-4 max-w-xl text-xs sm:text-sm text-zinc-400 leading-relaxed">
            Bangladesh&apos;s skill-gaming arena. Challenge players, lock funds
            in secure escrow, and get paid the moment results are verified.
          </p>

          {/* CTA Buttons */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Link
              href="/matches"
              className="inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-5 py-2.5 text-xs font-bold tracking-wide text-zinc-950 uppercase shadow-[0_0_24px_rgba(16,185,129,0.25)] hover:bg-emerald-400 transition"
            >
              FIND A MATCH
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>

            <Link
              href="/worldcup"
              className="inline-flex items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-950/90 px-4 py-2.5 text-xs font-semibold text-zinc-200 hover:border-emerald-500/50 hover:text-emerald-400 transition"
            >
              <Crown className="h-3.5 w-3.5 text-emerald-400" />
              <span>World Cup Brackets</span>
            </Link>
          </div>

          {/* Quick trust hint */}
          <p className="mt-3.5 text-[11px] text-zinc-500">
            Instant room codes · Fair match verification · Fast Taka payout
          </p>

          {/* 4 Stats Cards */}
          <dl className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-4 sm:gap-4">
            {STAT_CONFIG.map(
              ({ key, target, decimals, format, label, Icon, liveDot }) => {
                const rawValue = target * progress;
                const displayValue = decimals
                  ? format(rawValue)
                  : format(Math.round(rawValue));

                return (
                  <div
                    key={key}
                    className="rounded-xl border border-zinc-800/90 bg-[#090a09]/90 p-4 sm:p-5 hover:border-emerald-500/50 hover:bg-[#0b110e] transition-colors duration-200"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <Icon
                        className="h-4 w-4 text-emerald-400"
                        strokeWidth={1.75}
                      />
                      {liveDot && (
                        <span className="inline-flex items-center gap-1 text-[10px] font-medium text-emerald-400/90">
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                          Live
                        </span>
                      )}
                    </div>
                    <dd className="text-lg sm:text-xl font-bold tracking-tight text-white tabular-nums">
                      {displayValue}
                    </dd>
                    <dt className="mt-0.5 text-[11px] text-zinc-400">
                      {label}
                    </dt>
                  </div>
                );
              }
            )}
          </dl>
        </div>
      </div>
    </section>
  );
}