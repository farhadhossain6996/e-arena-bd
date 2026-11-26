"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Lock,
  Bell,
  Check,
  Gamepad2,
  Crosshair,
  Shield,
  ArrowRight,
  HelpCircle,
  MessageCircle,
  ShieldCheck,
  ChevronDown,
} from "lucide-react";

const games = [
  {
    id: "efootball",
    title: "eFootball™ Mobile",
    category: "FOOTBALL · 1V1 & WORLD CUP",
    image: "/image/efootball.png",
    status: "LIVE",
    onlineCount: "1,248 online",
    prizePools: "50 Tk - 300 Tk",
    openChallenges: "86 challenges",
    href: "/matches",
    fallbackGradient:
      "radial-gradient(circle at 75% 30%, rgba(16, 185, 129, 0.28), transparent 55%), linear-gradient(135deg, #0b1914 0%, #090a09 100%)",
    FallbackIcon: Gamepad2,
  },
  {
    id: "freefire",
    title: "Free Fire Max",
    category: "BATTLE ROYALE · SQUAD",
    description:
      "Squad tournaments and custom rooms with automated result verification.",
    image: "/image/freefire.png",
    status: "COMING SOON",
    fallbackGradient:
      "radial-gradient(circle at 65% 25%, rgba(245, 158, 11, 0.16), transparent 55%), linear-gradient(135deg, #16120c 0%, #090a09 100%)",
    FallbackIcon: Crosshair,
  },
  {
    id: "pubg",
    title: "PUBG Mobile",
    category: "BATTLE ROYALE · TDM",
    description:
      "Squad tournaments and custom rooms with automated result verification.",
    image: "/image/pubg.png",
    status: "COMING SOON",
    fallbackGradient:
      "radial-gradient(circle at 70% 25%, rgba(161, 161, 170, 0.14), transparent 55%), linear-gradient(135deg, #121214 0%, #090a09 100%)",
    FallbackIcon: Shield,
  },
];

const QUICK_FAQS = [
  {
    id: "escrow",
    q: "How does escrow protection work?",
    a: "Both players' entry fees stay safely locked until the match finishes and result proof is verified, then the winner receives the payout.",
  },
  {
    id: "proof",
    q: "What if there is a match dispute or disconnected match?",
    a: "Upload a clear final score screenshot in the Match Room. If a match disconnects early, our support team reviews room logs and proof.",
  },
  {
    id: "wallet",
    q: "How fast are deposits and Tk payouts?",
    a: "Wallet balance updates smoothly for matches, and verified match payouts are processed quickly so you can jump into your next challenge.",
  },
];

export default function GameGrid() {
  const router = useRouter();
  const [imgErrors, setImgErrors] = useState({});
  const [notifiedIds, setNotifiedIds] = useState({});
  const [showHelpPanel, setShowHelpPanel] = useState(false);
  const [openFaqId, setOpenFaqId] = useState("escrow");

  const handleImgError = (id) => {
    setImgErrors((prev) => ({ ...prev, [id]: true }));
  };

  const handleToggleNotify = (id) => {
    setNotifiedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      {/* Section Header */}
      <div className="flex items-end justify-between gap-4 mb-6">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
            Choose your arena
          </h2>
          <p className="mt-1 text-xs text-zinc-400">
            More titles are landing soon. Click anywhere on a live card to enter the lobby.
          </p>
        </div>
        <span className="rounded-md border border-zinc-800 bg-zinc-950/90 px-2.5 py-1 text-[11px] font-semibold tracking-widest text-zinc-400 uppercase">
          3 GAMES
        </span>
      </div>

      {/* 3-Column Grid */}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {games.map((game) => {
          const isLive = game.status === "LIVE";
          const hasImgError = Boolean(imgErrors[game.id]);
          const isNotified = Boolean(notifiedIds[game.id]);
          const FallbackIcon = game.FallbackIcon;

          if (isLive) {
            return (
              <article
                key={game.id}
                role="link"
                tabIndex={0}
                onClick={() => router.push(game.href)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    router.push(game.href);
                  }
                }}
                className="group cursor-pointer flex flex-col justify-between overflow-hidden rounded-2xl border border-emerald-500/30 bg-[#0c0e0d] hover:-translate-y-0.5 hover:border-emerald-400/60 hover:shadow-[0_0_24px_rgba(16,185,129,0.08)] focus:outline-none focus:ring-2 focus:ring-emerald-500/50 transition-all duration-200"
              >
                <div>
                  {/* Top Image + Badges */}
                  <div
                    className="relative h-48 w-full overflow-hidden bg-zinc-900"
                    style={
                      hasImgError
                        ? { background: game.fallbackGradient }
                        : undefined
                    }
                  >
                    {!hasImgError ? (
                      <img
                        src={game.image}
                        alt={game.title}
                        onError={() => handleImgError(game.id)}
                        className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center opacity-25">
                        <FallbackIcon
                          className="h-16 w-16 text-emerald-300"
                          strokeWidth={1.25}
                        />
                      </div>
                    )}

                    <div className="absolute inset-0 bg-gradient-to-t from-[#0c0e0d] via-transparent to-black/30" />

                    <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full border border-emerald-400/35 bg-emerald-950/90 px-2.5 py-0.5 text-[10px] font-bold tracking-wider text-emerald-400 uppercase">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      LIVE
                    </span>

                    <span className="absolute top-3 right-3 rounded-full border border-zinc-700/80 bg-zinc-950/85 px-2.5 py-0.5 text-[10px] font-medium text-zinc-200">
                      {game.onlineCount}
                    </span>
                  </div>

                  {/* Card Body */}
                  <div className="p-5">
                    <p className="text-[10px] font-semibold tracking-wider text-emerald-400 uppercase">
                      {game.category}
                    </p>
                    <h3 className="mt-1 text-lg font-bold text-white">
                      {game.title}
                    </h3>

                    {/* Prize Pools & Open Matches Boxes */}
                    <div className="mt-4 grid grid-cols-2 gap-2.5">
                      <div className="rounded-lg border border-zinc-800/90 bg-[#090a09] px-3 py-2.5">
                        <p className="text-[9px] font-semibold tracking-wider text-zinc-400 uppercase">
                          PRIZE POOLS
                        </p>
                        <p className="mt-1 text-xs font-bold text-white">
                          {game.prizePools}
                        </p>
                      </div>
                      <div className="rounded-lg border border-zinc-800/90 bg-[#090a09] px-3 py-2.5">
                        <p className="text-[9px] font-semibold tracking-wider text-zinc-400 uppercase">
                          OPEN MATCHES
                        </p>
                        <p className="mt-1 text-xs font-bold text-emerald-400">
                          {game.openChallenges}
                        </p>
                      </div>
                    </div>

                    {/* Primary Action Button */}
                    <Link
                      href={game.href}
                      onClick={(e) => e.stopPropagation()}
                      className="mt-4 flex h-10 w-full items-center justify-between rounded-lg bg-emerald-500 px-4 text-xs font-extrabold tracking-wider text-zinc-950 uppercase hover:bg-emerald-400 transition"
                    >
                      <span>ENTER LOBBY</span>
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </Link>

                    {/* Helpful Quick Sub-links */}
                    <div
                      onClick={(e) => e.stopPropagation()}
                      className="mt-2.5 flex items-center justify-between px-0.5 text-[11px] text-zinc-400"
                    >
                      <Link
                        href="/worldcup"
                        className="hover:text-emerald-400 transition"
                      >
                        World Cup Brackets →
                      </Link>
                      <Link
                        href="/match-room"
                        className="hover:text-emerald-400 transition"
                      >
                        Match Room
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            );
          }

          return (
            <article
              key={game.id}
              className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-zinc-800/80 bg-[#0c0e0d] hover:border-emerald-500/35 transition-all duration-200"
            >
              <div>
                {/* Top Image + Coming Soon Badge */}
                <div
                  className="relative h-48 w-full overflow-hidden bg-zinc-900/90"
                  style={
                    hasImgError
                      ? { background: game.fallbackGradient }
                      : undefined
                  }
                >
                  {!hasImgError ? (
                    <img
                      src={game.image}
                      alt={game.title}
                      onError={() => handleImgError(game.id)}
                      className="h-full w-full object-cover opacity-55 grayscale-[30%]"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center opacity-20">
                      <FallbackIcon
                        className="h-16 w-16 text-zinc-300"
                        strokeWidth={1.25}
                      />
                    </div>
                  )}

                  <div className="absolute inset-0 bg-gradient-to-t from-[#0c0e0d] via-[#0c0e0d]/30 to-black/30" />

                  <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full border border-zinc-700/80 bg-zinc-900/90 px-2.5 py-0.5 text-[10px] font-semibold tracking-wider text-zinc-300 uppercase">
                    <Lock className="h-2.5 w-2.5 text-zinc-400" />
                    COMING SOON
                  </span>
                </div>

                {/* Card Body */}
                <div className="p-5 flex flex-col justify-between min-h-[214px]">
                  <div>
                    <p className="text-[10px] font-semibold tracking-wider text-zinc-500 uppercase">
                      {game.category}
                    </p>
                    <h3 className="mt-1 text-lg font-bold text-white">
                      {game.title}
                    </h3>
                    <p className="mt-2 text-xs text-zinc-400 leading-relaxed">
                      {game.description}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleToggleNotify(game.id)}
                    className={`mt-5 flex w-full items-center justify-center gap-2 rounded-lg border py-2.5 px-3 text-xs font-medium transition ${
                      isNotified
                        ? "border-emerald-500/40 bg-emerald-950/50 text-emerald-300"
                        : "border-zinc-800 bg-[#090a09] text-zinc-300 hover:border-emerald-500/35 hover:text-white"
                    }`}
                  >
                    {isNotified ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                        <span>Notified at launch</span>
                      </>
                    ) : (
                      <>
                        <Bell className="h-3.5 w-3.5 text-zinc-400" />
                        <span>Get notified at launch</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Help & Support Section */}
      <div className="mt-7 rounded-2xl border border-zinc-800/90 bg-gradient-to-r from-[#0b120f] via-[#0b0d0c] to-[#0b0d0c] p-4 sm:p-5 hover:border-emerald-500/40 transition-all duration-200">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start sm:items-center gap-3.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-emerald-500/25 bg-emerald-950/60 text-emerald-400">
              <HelpCircle className="h-5 w-5" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-sm sm:text-base font-bold text-white">
                  Help &amp; Support
                </h3>
                <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/25 bg-emerald-950/50 px-2 py-0.5 text-[10px] font-semibold text-emerald-300">
                  <ShieldCheck className="h-3 w-3 text-emerald-400" />
                  Escrow &amp; Dispute Help
                </span>
              </div>
              <p className="mt-0.5 text-xs text-zinc-400">
                Need help with room codes, screenshot verification, wallet deposits, or match disputes?
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setShowHelpPanel((prev) => !prev)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-700/90 bg-[#0d100e] px-3.5 py-2 text-xs font-semibold text-zinc-100 hover:border-emerald-500/50 hover:text-emerald-300 transition"
            >
              <span>{showHelpPanel ? "Hide Quick FAQ" : "Quick FAQ"}</span>
              <ChevronDown
                className={`h-3.5 w-3.5 text-emerald-400 transition-transform duration-200 ${
                  showHelpPanel ? "rotate-180" : ""
                }`}
              />
            </button>

            <Link
              href="/support"
              className="group/sup inline-flex items-center gap-1.5 rounded-lg bg-emerald-500 px-3.5 py-2 text-xs font-bold text-zinc-950 hover:bg-emerald-400 transition"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              <span>Support Center</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover/sup:translate-x-0.5" />
            </Link>
          </div>
        </div>

        {/* Expandable Quick FAQ */}
        {showHelpPanel && (
          <div className="mt-4 border-t border-zinc-800/80 pt-4 space-y-2">
            {QUICK_FAQS.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div
                  key={faq.id}
                  className="rounded-xl border border-zinc-800/80 bg-[#090b0a] px-4 py-3"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                    className="flex w-full items-center justify-between gap-3 text-left text-xs font-semibold text-white hover:text-emerald-300 transition"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 shrink-0 text-zinc-400 transition-transform ${
                        isOpen ? "rotate-180 text-emerald-400" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="mt-2 text-xs text-zinc-400 leading-relaxed">
                      {faq.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}