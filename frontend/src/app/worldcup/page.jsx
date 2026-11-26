"use client";
import { useState } from "react";
import Link from "next/link";
import {
  Trophy,
  Users,
  Swords,
  ShieldCheck,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Crown,
  Eye,
  X,
  Copy,
  Check,
} from "lucide-react";

const ENTRY_FEES = [50, 100, 200, 300];

const TOURNAMENTS = [
  {
    id: "wc-4",
    roomCode: "WCP-401280",
    title: "4-Player Mini World Cup",
    badge: "4 PLAYERS · 1V1 KNOCKOUT",
    subtitle: "2 Semifinals (1v1) → 1 Final (1v1) = 1 Champion",
    participants: 4,
    joinedPlayers: ["RakibFC", "Tanvir07"],
    stages: ["Semifinal 1 (1v1)", "Semifinal 2 (1v1)", "Final (1v1)"],
    payoutShares: [0.6, 0.2],
    rankLabels: ["1st · Champion", "2nd · Runner-up"],
    joined: false,
  },
  {
    id: "wc-8",
    roomCode: "WCP-804519",
    title: "8-Player Knockout World Cup",
    badge: "8 PLAYERS · TOP 2 PRIZE",
    subtitle: "QF → SF → Final = Champion (1st & 2nd both win prizes)",
    participants: 8,
    joinedPlayers: ["Nayeem99", "SajibPRO", "Hasib_BD", "ArifGaming", "Mahi01"],
    stages: ["Quarterfinals", "Semifinals", "Final & Champion"],
    payoutShares: [0.45, 0.3],
    rankLabels: ["1st · Champion", "2nd · Runner-up"],
    joined: false,
  },
  {
    id: "wc-16",
    roomCode: "WCP-160932",
    title: "16-Squad World Cup",
    badge: "16 SQUADS · TOP 5 PRIZE",
    subtitle: "Top 5 ranked finishers get descending prize shares",
    participants: 16,
    joinedPlayers: [
      "Dhaka Strikers",
      "Chittagong XI",
      "Sylhet Royals",
      "Khulna Titans",
      "Rajshahi Kings",
      "Comilla Victorians",
      "Barishal Bulls",
      "Rangpur Riders",
      "Bogura United",
      "Gazipur FC",
      "Mirpur Wolves",
    ],
    stages: ["Knockout Rounds", "Final Standings", "Top 5 Payouts"],
    payoutShares: [0.325, 0.2, 0.125, 0.075, 0.05],
    rankLabels: ["1st Place", "2nd Place", "3rd Place", "4th Place", "5th Place"],
    joined: false,
  },
];

export default function WorldCupPage() {
  const [selectedFee, setSelectedFee] = useState(50);
  const [tournaments, setTournaments] = useState(TOURNAMENTS);
  const [activeModal, setActiveModal] = useState(null);
  const [joinedSuccess, setJoinedSuccess] = useState(null);
  const [bracketModal, setBracketModal] = useState(null);
  const [playerTag, setPlayerTag] = useState("Player_A");
  const [copiedCode, setCopiedCode] = useState(false);

  const openJoinModal = (tournament) => {
    setJoinedSuccess(null);
    setCopiedCode(false);
    setActiveModal(tournament);
  };

  const closeJoinModal = () => {
    setActiveModal(null);
    setJoinedSuccess(null);
    setCopiedCode(false);
  };

  const handleCopyRoom = (code) => {
    if (!code) return;
    navigator.clipboard?.writeText(code);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 1500);
  };

  const handleJoinTournament = (e) => {
    e.preventDefault();
    if (!activeModal) return;

    const cleanName = playerTag.trim() || "Player_A";
    const slotNumber = activeModal.joinedPlayers.length + 1;

    setTournaments((prev) =>
      prev.map((t) => {
        if (t.id !== activeModal.id || t.joined) return t;
        if (t.joinedPlayers.length >= t.participants) return t;
        return {
          ...t,
          joined: true,
          joinedPlayers: [...t.joinedPlayers, cleanName],
        };
      })
    );

    setJoinedSuccess({
      player: cleanName,
      slotNumber,
      tournamentTitle: activeModal.title,
      fee: selectedFee,
      roomCode: activeModal.roomCode,
    });
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 bg-[#09090b] text-zinc-100">
      {/* Top Banner */}
      <div className="relative mb-8 overflow-hidden rounded-2xl border border-zinc-800/90 bg-[#070b0a] px-6 py-6 sm:px-8 sm:py-7">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-12 -top-12 h-60 w-80 rounded-full bg-emerald-500/15 blur-3xl"
        />

        <div className="relative z-10 flex flex-wrap items-end justify-between gap-6">
          <div>
            <Link
              href="/matches"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-400 hover:text-emerald-400 transition"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back to Match Lobby</span>
            </Link>

            <p className="mt-3 text-[11px] font-bold tracking-[0.14em] text-emerald-400 uppercase">
              TOURNAMENT ARENA
            </p>

            <h1 className="mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
              eFootball™ World Cup Brackets
            </h1>

            <p className="mt-1.5 text-xs sm:text-sm text-zinc-400 max-w-2xl">
              1. Pick entry fee · 2. Join a bracket · 3. Enter Match Room &amp; win rewards
            </p>
          </div>

          {/* Entry Fee Selector */}
          <div className="w-full sm:w-auto">
            <span className="block text-[11px] font-semibold tracking-wider text-zinc-400 uppercase mb-2">
              Select Entry Fee
            </span>
            <div className="grid grid-cols-4 gap-2">
              {ENTRY_FEES.map((fee) => {
                const active = selectedFee === fee;
                return (
                  <button
                    key={fee}
                    type="button"
                    onClick={() => setSelectedFee(fee)}
                    className={`rounded-xl border px-3.5 py-2 text-xs font-bold transition ${
                      active
                        ? "border-emerald-400 bg-emerald-500 text-zinc-950 shadow-[0_0_16px_rgba(16,185,129,0.3)]"
                        : "border-zinc-800 bg-zinc-950 text-zinc-300 hover:border-zinc-700 hover:text-white"
                    }`}
                  >
                    {fee} Tk
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* 3 World Cup Cards */}
      <div className="grid gap-6 lg:grid-cols-3">
        {tournaments.map((t) => {
          const joinedCount = t.joinedPlayers.length;
          const spotsLeft = Math.max(0, t.participants - joinedCount);
          const totalPool = t.participants * selectedFee;
          const totalPrizePool = t.payoutShares.reduce(
            (sum, share) => sum + Math.round(totalPool * share),
            0
          );
          const isFull = joinedCount >= t.participants;
          const fillPercent = Math.round((joinedCount / t.participants) * 100);

          return (
            <div
              key={t.id}
              className="flex flex-col justify-between rounded-2xl border border-zinc-800/90 bg-[#0c0e0d] p-6 hover:border-emerald-500/35 transition"
            >
              <div>
                {/* Top Badge & Spots Left */}
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="inline-flex items-center gap-1.5 rounded-md border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-1 text-[10px] font-bold tracking-wider text-emerald-400 uppercase">
                    <Crown className="h-3 w-3" />
                    {t.badge}
                  </span>
                  <span className="text-xs font-semibold text-amber-400">
                    {isFull ? "Full" : `${spotsLeft} spots left`}
                  </span>
                </div>

                {/* Slot Progress Bar */}
                <div className="flex items-center justify-between text-[11px] text-zinc-400 mb-1.5">
                  <span>Bracket Filling</span>
                  <span>
                    {joinedCount}/{t.participants} Joined
                  </span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-zinc-900 mb-4">
                  <div
                    className="h-full rounded-full bg-emerald-500 transition-all duration-300"
                    style={{ width: `${fillPercent}%` }}
                  />
                </div>

                {/* Title & Flow */}
                <h2 className="text-lg font-extrabold text-white">{t.title}</h2>
                <p className="mt-1 text-xs text-zinc-400 leading-relaxed">
                  {t.subtitle}
                </p>

                {/* Bracket Rounds + Quick Preview Trigger */}
                <div className="mt-4 flex flex-wrap items-center gap-1.5">
                  {t.stages.map((stage) => (
                    <span
                      key={stage}
                      className="rounded-md border border-zinc-800 bg-zinc-950 px-2.5 py-1 text-[11px] text-zinc-300"
                    >
                      {stage}
                    </span>
                  ))}
                  <button
                    type="button"
                    onClick={() => setBracketModal(t)}
                    className="inline-flex items-center gap-1 rounded-md border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 text-[11px] font-semibold text-emerald-400 hover:bg-emerald-500/20 transition"
                  >
                    <Eye className="h-3 w-3" />
                    <span>View Slots</span>
                  </button>
                </div>

                {/* Entry & Total Prize Summary */}
                <div className="mt-5 rounded-xl border border-zinc-800/80 bg-zinc-950/90 p-3.5 space-y-2 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-zinc-400">Entry Fee</span>
                    <span className="font-mono font-bold text-white">
                      {selectedFee} Tk
                    </span>
                  </div>
                  <div className="flex items-center justify-between border-t border-zinc-800/70 pt-2">
                    <span className="text-zinc-400">Total Prize Pool</span>
                    <span className="font-mono text-sm font-extrabold text-emerald-400">
                      {totalPrizePool} Tk
                    </span>
                  </div>
                </div>

                {/* Winner Payouts */}
                <div className="mt-4 space-y-1.5">
                  <p className="text-[11px] font-semibold tracking-wider text-zinc-400 uppercase">
                    Winner Payouts ({t.payoutShares.length}{" "}
                    {t.payoutShares.length === 1 ? "Winner" : "Winners"})
                  </p>
                  <div className="rounded-xl border border-zinc-800/80 bg-zinc-950/60 p-3 space-y-1.5 text-xs">
                    {t.payoutShares.map((share, idx) => {
                      const prizeTk = Math.round(totalPool * share);
                      return (
                        <div
                          key={t.rankLabels[idx]}
                          className="flex items-center justify-between"
                        >
                          <span className="text-zinc-300">
                            {t.rankLabels[idx]}
                          </span>
                          <span className="font-mono font-bold text-emerald-400">
                            {prizeTk} Tk
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Footer: Escrow Trust + Join Button */}
              <div className="mt-6 pt-4 border-t border-zinc-800/80 flex items-center justify-between gap-3">
                <div className="flex items-center gap-1.5 text-xs text-zinc-400">
                  <ShieldCheck className="h-4 w-4 text-emerald-400 shrink-0" />
                  <span>Escrow Protected</span>
                </div>

                {t.joined ? (
                  <Link
                    href="/match-room"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/40 bg-emerald-500/15 px-3.5 py-2 text-xs font-bold text-emerald-300 hover:bg-emerald-500 hover:text-zinc-950 transition"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    <span>Go to Room</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                ) : (
                  <button
                    type="button"
                    disabled={isFull}
                    onClick={() => openJoinModal(t)}
                    className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-bold transition ${
                      isFull
                        ? "bg-zinc-800 text-zinc-500 cursor-not-allowed"
                        : "bg-emerald-500 text-zinc-950 hover:bg-emerald-400"
                    }`}
                  >
                    {t.participants === 16 ? (
                      <Users className="h-3.5 w-3.5" />
                    ) : (
                      <Swords className="h-3.5 w-3.5" />
                    )}
                    <span>{isFull ? "Bracket Full" : "Join Bracket"}</span>
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Live Slots & Matchups Preview Modal */}
      {bracketModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm px-4">
          <div className="w-full max-w-lg rounded-2xl border border-zinc-800 bg-zinc-900 p-6 max-h-[85vh] overflow-y-auto">
            <div className="flex items-start justify-between gap-3 mb-4">
              <div>
                <h3 className="text-lg font-bold text-white">
                  {bracketModal.title} — Live Slots
                </h3>
                <p className="text-xs text-zinc-400 mt-0.5">
                  {bracketModal.subtitle}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setBracketModal(null)}
                aria-label="Close slots modal"
                className="rounded-lg border border-zinc-800 bg-zinc-950 p-1.5 text-zinc-400 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              {Array.from({ length: bracketModal.participants }).map((_, i) => {
                const name = bracketModal.joinedPlayers[i];
                const isYou = name === (playerTag.trim() || "Player_A");
                return (
                  <div
                    key={i}
                    className={`flex items-center justify-between rounded-xl border px-3 py-2.5 text-xs ${
                      name
                        ? isYou
                          ? "border-emerald-500/45 bg-emerald-950/50 text-emerald-300 font-bold"
                          : "border-zinc-800 bg-zinc-950 text-zinc-200"
                        : "border-dashed border-zinc-800 bg-zinc-950/40 text-zinc-500"
                    }`}
                  >
                    <span className="truncate">
                      #{i + 1} · {name || "Open Slot"}
                    </span>
                    <span className="text-[10px] uppercase tracking-wider">
                      {name ? (isYou ? "You" : "Locked") : "Free"}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="mt-5 flex justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setBracketModal(null)}
                className="rounded-lg border border-zinc-800 px-4 py-2 text-xs font-medium text-zinc-300 hover:bg-zinc-800"
              >
                Close
              </button>
              {!bracketModal.joined &&
                bracketModal.joinedPlayers.length <
                  bracketModal.participants && (
                  <button
                    type="button"
                    onClick={() => {
                      const target = bracketModal;
                      setBracketModal(null);
                      openJoinModal(target);
                    }}
                    className="rounded-lg bg-emerald-500 px-4 py-2 text-xs font-bold text-zinc-950 hover:bg-emerald-400"
                  >
                    Claim Open Slot ({selectedFee} Tk)
                  </button>
                )}
            </div>
          </div>
        </div>
      )}

      {/* Two-Step Join Modal: Step 1 (Lock & Join) -> Step 2 (Go to Match Room) */}
      {activeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm px-4">
          <div className="w-full max-w-md rounded-2xl border border-zinc-800 bg-zinc-900 p-6 shadow-2xl">
            {!joinedSuccess ? (
              <>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-lg font-bold text-white">
                      {activeModal.title}
                    </h3>
                    <p className="mt-1 text-xs text-zinc-400">
                      Entry Fee:{" "}
                      <span className="font-bold text-emerald-400">
                        {selectedFee} Tk
                      </span>{" "}
                      · Open Slots:{" "}
                      <span className="font-bold text-white">
                        {activeModal.participants -
                          activeModal.joinedPlayers.length}{" "}
                        left
                      </span>
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={closeJoinModal}
                    aria-label="Close join modal"
                    className="rounded-lg border border-zinc-800 bg-zinc-950 p-1.5 text-zinc-400 hover:text-white"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <form onSubmit={handleJoinTournament} className="mt-4 space-y-4">
                  <div>
                    <label className="block text-xs font-medium text-zinc-300 mb-1">
                      Your Player / Squad Name
                    </label>
                    <input
                      type="text"
                      required
                      value={playerTag}
                      onChange={(e) => setPlayerTag(e.target.value)}
                      className="w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3.5 py-2 text-xs text-white focus:border-emerald-500 focus:outline-none"
                    />
                  </div>

                  <div className="rounded-xl border border-emerald-500/25 bg-emerald-500/10 p-3 text-xs text-emerald-300 flex items-center gap-2.5">
                    <ShieldCheck className="h-4 w-4 text-emerald-400 shrink-0" />
                    <span>
                      {selectedFee} Tk locks in Escrow until the bracket finishes.
                    </span>
                  </div>

                  <div className="flex justify-end gap-2.5 pt-2">
                    <button
                      type="button"
                      onClick={closeJoinModal}
                      className="rounded-lg border border-zinc-800 px-4 py-2 text-xs font-medium text-zinc-300 hover:bg-zinc-800 transition"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500 px-4 py-2 text-xs font-bold text-zinc-950 hover:bg-emerald-400 transition"
                    >
                      <Trophy className="h-3.5 w-3.5" />
                      <span>Lock {selectedFee} Tk &amp; Join</span>
                    </button>
                  </div>
                </form>
              </>
            ) : (
              /* Step 2: Instant Confirmation & Go to Match Room inside the same modal */
              <div className="text-center space-y-4">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-emerald-500/35 bg-emerald-500/15 text-emerald-400">
                  <CheckCircle2 className="h-6 w-6" />
                </div>

                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-400">
                    Slot #{joinedSuccess.slotNumber} Confirmed
                  </p>
                  <h3 className="mt-1 text-lg font-extrabold text-white">
                    {joinedSuccess.player} is In!
                  </h3>
                  <p className="mt-1 text-xs text-zinc-400">
                    <span className="font-semibold text-zinc-200">
                      {joinedSuccess.tournamentTitle}
                    </span>{" "}
                    · {joinedSuccess.fee} Tk locked in Escrow
                  </p>
                </div>

                {/* Room Code Copy Box */}
                <div className="flex items-center justify-between rounded-xl border border-zinc-800 bg-zinc-950 px-4 py-3 text-left">
                  <div>
                    <span className="block text-[10px] font-semibold uppercase tracking-wider text-zinc-500">
                      Tournament Room Code
                    </span>
                    <span className="font-mono text-sm font-bold tracking-wider text-emerald-400">
                      {joinedSuccess.roomCode}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopyRoom(joinedSuccess.roomCode)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-1.5 text-xs font-semibold text-zinc-200 hover:border-emerald-500/40 hover:text-emerald-400 transition"
                  >
                    {copiedCode ? (
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                    <span>{copiedCode ? "Copied" : "Copy"}</span>
                  </button>
                </div>

                {/* Primary CTA: Go to Match Room */}
                <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
                  <button
                    type="button"
                    onClick={closeJoinModal}
                    className="w-full sm:w-auto rounded-xl border border-zinc-800 px-4 py-2.5 text-xs font-semibold text-zinc-300 hover:bg-zinc-800 transition"
                  >
                    Stay Here
                  </button>
                  <Link
                    href="/match-room"
                    className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-500 px-4 py-2.5 text-xs font-extrabold text-zinc-950 hover:bg-emerald-400 transition"
                  >
                    <span>Go to Match Room</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}