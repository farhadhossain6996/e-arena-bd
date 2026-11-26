"use client";
import Link from "next/link";
import { Swords } from "lucide-react";
import { liveMatches } from "@/data/mockData";

function TickerItem({ match, isDuplicate = false }) {
  return (
    <li aria-hidden={isDuplicate || undefined} className="shrink-0">
      <Link
        href={match.href || "/matches"}
        tabIndex={isDuplicate ? -1 : 0}
        className="group/item inline-flex items-center gap-2 rounded-full border border-zinc-800/75 bg-zinc-900/60 px-3 py-1 text-xs text-zinc-400 hover:border-emerald-500/40 hover:bg-emerald-950/30 hover:text-zinc-200 transition-all duration-200 whitespace-nowrap"
      >
        <Swords className="h-3 w-3 text-emerald-400/80 group-hover/item:text-emerald-400 transition-colors" />
        <span className="font-semibold text-zinc-200 group-hover/item:text-white transition-colors">
          {match.p1}
        </span>
        <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-500">
          vs
        </span>
        <span className="font-semibold text-zinc-200 group-hover/item:text-white transition-colors">
          {match.p2}
        </span>
        <span className="rounded-md bg-emerald-500/10 px-1.5 py-0.5 text-[11px] font-bold text-emerald-400 tabular-nums">
          {match.pool}
        </span>
      </Link>
    </li>
  );
}

export default function LiveTicker() {
  return (
    <div
      aria-label="Live matches ticker"
      className="bg-[#070908]/95 pt-2.5 pb-1 overflow-hidden"
    >
      <div className="mx-auto flex max-w-6xl items-center gap-3 sm:gap-4 px-4 sm:px-6">
        {/* Live Badge */}
        <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-950/70 px-2.5 py-1 text-[11px] font-bold tracking-wide text-emerald-400 uppercase shadow-[0_0_16px_rgba(16,185,129,0.12)]">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
          Live
        </span>

        {/* Scrolling Ticker Track with Edge Fades */}
        <div className="group relative flex-1 overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-[#070908] to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-[#070908] to-transparent"
          />

          <ul className="animate-ticker flex w-max items-center gap-3 group-hover:[animation-play-state:paused]">
            {liveMatches.map((m) => (
              <TickerItem key={m.id} match={m} />
            ))}
            {liveMatches.map((m) => (
              <TickerItem key={`dup-${m.id}`} match={m} isDuplicate />
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}