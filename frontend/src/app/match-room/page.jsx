"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Swords,
  Users,
  Crown,
  ShieldCheck,
  Copy,
  Check,
  Upload,
  Trophy,
  AlertTriangle,
  ArrowRight,
  Clock,
  X,
} from "lucide-react";

const INITIAL_ACTIVE_MATCHES = [
  {
    id: "room-101",
    shortLabel: "One vs One",
    badgeText: "One vs One Duel",
    stageText: "Single One vs One Match",
    format: "1v1",
    game: "eFootball™ Mobile",
    playerA: "Player_A",
    playerB: "RakibFC",
    stake: 50,
    pool: 100,
    roomCode: "EFB-482910",
    status: "In Match",
    rules: [
      "10 min halves off",
      "Normal condition",
      "No extra time",
      "Screenshot proof",
    ],
  },
  {
    id: "room-204",
    shortLabel: "Two vs Two",
    badgeText: "Group vs Group",
    stageText: "Two vs Two Squad Battle",
    format: "Group (2v2)",
    game: "eFootball™ Mobile",
    playerA: "Player_A Squad",
    playerB: "Dhaka Strikers",
    stake: 100,
    pool: 400,
    roomCode: "EFB-917304",
    status: "Ready",
    rules: [
      "2v2 Co-op / Squad",
      "Normal condition",
      "No extra time",
      "Screenshot proof",
    ],
  },
  {
    id: "room-wc-4",
    shortLabel: "World Cup",
    badgeText: "4-Player World Cup",
    stageText: "Semifinal 1 (Winner advances to Final)",
    format: "World Cup",
    game: "eFootball™ Mobile",
    playerA: "Player_A",
    playerB: "Tanvir07",
    stake: 50,
    pool: 200,
    roomCode: "WCP-552190",
    status: "Semifinal Live",
    rules: [
      "Semifinal → Final",
      "1st & 2nd Prize",
      "No extra time",
      "Screenshot proof",
    ],
  },
];

export default function MatchRoomPage() {
  const router = useRouter();
  const [rooms, setRooms] = useState(INITIAL_ACTIVE_MATCHES);
  const [selectedId, setSelectedId] = useState(INITIAL_ACTIVE_MATCHES[0].id);
  const [copied, setCopied] = useState(false);

  const activeRoom = rooms.find((r) => r.id === selectedId) || rooms[0];

  const [roomCodeInput, setRoomCodeInput] = useState(activeRoom.roomCode);
  const [myScore, setMyScore] = useState("");
  const [oppScore, setOppScore] = useState("");
  const [proofName, setProofName] = useState("");
  const [proofPreview, setProofPreview] = useState("");
  const [statusNotice, setStatusNotice] = useState("");
  const [disputeOpen, setDisputeOpen] = useState(false);
  const [disputeReason, setDisputeReason] = useState("");

  useEffect(() => {
    return () => {
      if (proofPreview) URL.revokeObjectURL(proofPreview);
    };
  }, [proofPreview]);

  const clearProof = () => {
    if (proofPreview) URL.revokeObjectURL(proofPreview);
    setProofName("");
    setProofPreview("");
  };

  const handleBack = () => {
    if (typeof window !== "undefined" && window.history.length > 1) {
      router.back();
    } else {
      router.push("/matches");
    }
  };

  const handleSelectRoom = (room) => {
    setSelectedId(room.id);
    setRoomCodeInput(room.roomCode);
    setMyScore("");
    setOppScore("");
    clearProof();
    setStatusNotice("");
    setDisputeOpen(false);
  };

  const handleCopyCode = () => {
    if (!roomCodeInput) return;
    navigator.clipboard?.writeText(roomCodeInput);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const handleUpdateRoomCode = (e) => {
    e.preventDefault();
    const clean = roomCodeInput.trim().toUpperCase();
    if (!clean) return;

    setRooms((prev) =>
      prev.map((r) => (r.id === activeRoom.id ? { ...r, roomCode: clean } : r))
    );
    setRoomCodeInput(clean);
    setStatusNotice(`Room code "${clean}" saved.`);
  };

  const handleProofChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      if (proofPreview) URL.revokeObjectURL(proofPreview);
      setProofName(file.name);
      setProofPreview(URL.createObjectURL(file));
    }
  };

  const handleSubmitResult = (e) => {
    e.preventDefault();
    const a = Number(myScore);
    const b = Number(oppScore);
    const outcome =
      a > b
        ? `${activeRoom.playerA} won (${a}-${b})`
        : b > a
        ? `${activeRoom.playerB} won (${a}-${b})`
        : `Draw (${a}-${b})`;

    setRooms((prev) =>
      prev.map((r) =>
        r.id === activeRoom.id ? { ...r, status: `Submitted · ${a}-${b}` } : r
      )
    );
    setStatusNotice(`Result recorded: ${outcome}. Ready for verification.`);
  };

  const handleSendDispute = (e) => {
    e.preventDefault();
    if (!disputeReason.trim()) return;
    setRooms((prev) =>
      prev.map((r) =>
        r.id === activeRoom.id ? { ...r, status: "Under Review" } : r
      )
    );
    setDisputeReason("");
    setDisputeOpen(false);
    setStatusNotice("Review request sent. Escrow remains safely locked.");
  };

  const renderFormatIcon = (format, isCurrent) => {
    const cls = `h-3.5 w-3.5 shrink-0 ${
      isCurrent ? "text-emerald-400" : "text-zinc-400"
    }`;
    if (format === "World Cup") return <Crown className={cls} />;
    if (format.includes("Group")) return <Users className={cls} />;
    return <Swords className={cls} />;
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8 bg-[#09090b] text-zinc-100 overflow-x-clip">
      {/* Top Back Bar */}
      <div className="mb-4 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={handleBack}
          className="group inline-flex items-center gap-1.5 rounded-lg border border-zinc-800/90 bg-zinc-950/90 px-3 py-1.5 text-xs font-semibold text-zinc-300 hover:border-emerald-500/45 hover:text-emerald-400 transition"
        >
          <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" />
          <span>Back</span>
        </button>

        <Link
          href="/matches"
          className="text-xs font-medium text-zinc-400 hover:text-emerald-400 transition"
        >
          Match Lobby →
        </Link>
      </div>

      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-zinc-800/80 pb-5 sm:pb-6 mb-6">
        <div className="min-w-0">
          <p className="text-[11px] font-bold tracking-[0.14em] text-emerald-400 uppercase">
            LIVE ESCROW ARENA
          </p>
          <h1 className="mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
            Match Room
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-zinc-400">
            1. Copy room &amp; play · 2. Submit score &amp; proof · 3. Claim
            rewards
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 sm:gap-2.5 shrink-0">
          <Link
            href="/worldcup"
            className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-800 bg-zinc-900/80 px-3.5 py-2 text-xs sm:text-sm font-semibold text-zinc-200 hover:border-emerald-500/40 hover:text-emerald-400 transition whitespace-nowrap"
          >
            <Crown className="h-4 w-4 text-emerald-400 shrink-0" />
            <span>World Cup</span>
          </Link>

          <Link
            href="/rewards"
            className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-500/35 bg-emerald-500/10 px-3.5 sm:px-4 py-2 text-xs sm:text-sm font-bold text-emerald-400 hover:bg-emerald-500 hover:text-zinc-950 transition whitespace-nowrap"
          >
            <Trophy className="h-4 w-4 shrink-0" />
            <span>Rewards</span>
            <ArrowRight className="h-4 w-4 shrink-0" />
          </Link>
        </div>
      </div>

      {/* Active Match Switcher with Status Badge */}
      <div className="mb-6">
        <span className="block text-[11px] font-semibold tracking-wider text-zinc-500 uppercase mb-2">
          Your Active Rooms (Click to switch)
        </span>
        <div className="flex flex-wrap items-center gap-2">
          {rooms.map((r) => {
            const isCurrent = r.id === activeRoom.id;
            return (
              <button
                key={r.id}
                type="button"
                onClick={() => handleSelectRoom(r)}
                className={`inline-flex max-w-full items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold transition ${
                  isCurrent
                    ? "border-emerald-500/45 bg-emerald-950/60 text-emerald-400 shadow-[inset_0_0_12px_rgba(16,185,129,0.08)]"
                    : "border-zinc-800 bg-zinc-900/60 text-zinc-300 hover:border-zinc-700 hover:text-white"
                }`}
              >
                {renderFormatIcon(r.format, isCurrent)}
                <span className="whitespace-nowrap">{r.shortLabel}</span>
                <span
                  className={`rounded-md px-2 py-0.5 text-[10px] sm:text-[11px] font-medium whitespace-nowrap ${
                    isCurrent
                      ? "bg-emerald-500/15 text-emerald-300"
                      : "bg-zinc-950 text-zinc-400"
                  }`}
                >
                  {r.status}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {statusNotice && (
        <div className="mb-6 rounded-xl border border-emerald-500/35 bg-emerald-950/50 px-4 py-3 text-xs sm:text-sm text-emerald-300">
          {statusNotice}
        </div>
      )}

      {/* Main 2-Column Workspace */}
      <div className="grid gap-5 sm:gap-6 lg:grid-cols-12 items-start">
        {/* Left 7 Cols */}
        <div className="min-w-0 lg:col-span-7 space-y-5 sm:space-y-6">
          {/* Room Code Card */}
          <div className="rounded-2xl border border-zinc-800/90 bg-[#0c0e0d] p-4 sm:p-6">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-4">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-md border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-400">
                    <Clock className="h-3 w-3 shrink-0" />
                    <span>{activeRoom.status}</span>
                  </span>
                  <span className="rounded-md border border-zinc-800 bg-zinc-950 px-2.5 py-0.5 text-[11px] font-medium text-zinc-300">
                    {activeRoom.badgeText}
                  </span>
                </div>

                <h2 className="mt-2.5 text-base sm:text-lg font-extrabold text-white break-words">
                  {activeRoom.playerA} vs {activeRoom.playerB}
                </h2>
                <p className="text-xs text-zinc-400 mt-0.5">
                  {activeRoom.stageText}
                </p>
              </div>

              <button
                type="button"
                onClick={handleCopyCode}
                className="self-start inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-1.5 text-xs font-semibold text-zinc-200 hover:border-emerald-500/40 hover:text-emerald-400 transition"
              >
                {copied ? (
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                ) : (
                  <Copy className="h-3.5 w-3.5" />
                )}
                <span>{copied ? "Copied" : "Copy Code"}</span>
              </button>
            </div>

            <form
              onSubmit={handleUpdateRoomCode}
              className="flex flex-col sm:flex-row gap-2.5"
            >
              <input
                type="text"
                value={roomCodeInput}
                onChange={(e) => setRoomCodeInput(e.target.value)}
                placeholder="Enter eFootball Room Code"
                className="min-w-0 flex-1 rounded-xl border border-zinc-800 bg-zinc-950 px-3.5 sm:px-4 py-2.5 text-sm font-mono font-bold tracking-wider text-emerald-400 focus:border-emerald-500 focus:outline-none"
              />
              <button
                type="submit"
                className="w-full sm:w-auto rounded-xl bg-emerald-500 px-4 py-2.5 text-xs font-bold text-zinc-950 hover:bg-emerald-400 transition shrink-0"
              >
                Save Code
              </button>
            </form>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {activeRoom.rules.map((rule) => (
                <span
                  key={rule}
                  className="rounded-md border border-zinc-800 bg-zinc-950 px-2.5 py-1 text-[11px] text-zinc-400"
                >
                  {rule}
                </span>
              ))}
            </div>
          </div>

          {/* Score & Screenshot Proof */}
          <div className="rounded-2xl border border-zinc-800/90 bg-[#0c0e0d] p-4 sm:p-6">
            <h3 className="text-base font-extrabold text-white mb-1">
              Submit Final Score &amp; Proof
            </h3>
            <p className="text-xs text-zinc-400 mb-4 sm:mb-5">
              Enter final goals and attach a match result screenshot once the
              match ends.
            </p>

            <form onSubmit={handleSubmitResult} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-3.5">
                  <label className="block truncate text-[11px] font-semibold text-emerald-400 uppercase mb-1.5">
                    {activeRoom.playerA}
                  </label>
                  <input
                    type="number"
                    min="0"
                    max="99"
                    placeholder="0"
                    required
                    value={myScore}
                    onChange={(e) => setMyScore(e.target.value)}
                    className="w-full rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-2 text-lg font-mono font-bold text-white placeholder:text-zinc-600 focus:border-emerald-500 focus:outline-none"
                  />
                </div>

                <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-3.5">
                  <label className="block truncate text-[11px] font-semibold text-zinc-400 uppercase mb-1.5">
                    {activeRoom.playerB}
                  </label>
                  <input
                    type="number"
                    min="0"
                    max="99"
                    placeholder="0"
                    required
                    value={oppScore}
                    onChange={(e) => setOppScore(e.target.value)}
                    className="w-full rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-2 text-lg font-mono font-bold text-white placeholder:text-zinc-600 focus:border-emerald-500 focus:outline-none"
                  />
                </div>
              </div>

              {proofPreview ? (
                <div className="flex items-center justify-between gap-3 rounded-xl border border-emerald-500/30 bg-zinc-950 p-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <img
                      src={proofPreview}
                      alt="Match proof preview"
                      className="h-12 w-12 rounded-lg object-cover border border-zinc-800 shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-white truncate">
                        {proofName}
                      </p>
                      <p className="text-[11px] text-emerald-400">
                        Screenshot attached
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={clearProof}
                    aria-label="Remove screenshot"
                    className="rounded-lg border border-zinc-800 bg-zinc-900 p-2 text-zinc-400 hover:text-white transition shrink-0"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              ) : (
                <label className="flex cursor-pointer items-center justify-between gap-3 rounded-xl border border-dashed border-zinc-700 bg-zinc-950/70 px-3.5 sm:px-4 py-3.5 hover:border-emerald-500/40 transition">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <Upload className="h-4 w-4 text-emerald-400 shrink-0" />
                    <span className="text-xs text-zinc-300 truncate">
                      Upload result screenshot (Optional in demo)
                    </span>
                  </div>
                  <span className="rounded-md bg-zinc-800 px-2.5 py-1 text-[11px] font-semibold text-zinc-200 shrink-0">
                    Browse
                  </span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleProofChange}
                    className="hidden"
                  />
                </label>
              )}

              <button
                type="submit"
                className="w-full rounded-xl bg-emerald-500 py-3 text-xs sm:text-sm font-extrabold tracking-wide text-zinc-950 hover:bg-emerald-400 transition"
              >
                Submit Match Result
              </button>
            </form>
          </div>
        </div>

        {/* Right 5 Cols */}
        <div className="min-w-0 lg:col-span-5 space-y-5 sm:space-y-6">
          <div className="rounded-2xl border border-zinc-800/90 bg-[#0c0e0d] p-4 sm:p-6 space-y-4">
            <div className="flex items-center gap-2 text-emerald-400 text-xs font-bold uppercase tracking-wider">
              <ShieldCheck className="h-4 w-4 shrink-0" />
              <span>Escrow Vault Summary</span>
            </div>

            <div className="rounded-xl border border-zinc-800/80 bg-zinc-950 p-3.5 sm:p-4 space-y-2.5 text-xs">
              <div className="flex items-center justify-between gap-2">
                <span className="text-zinc-400">Mode</span>
                <span className="font-semibold text-white">
                  {activeRoom.format}
                </span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-zinc-400">Entry Stake</span>
                <span className="font-mono font-bold text-white">
                  {activeRoom.stake}.00 Tk
                </span>
              </div>
              <div className="flex items-center justify-between gap-2 border-t border-zinc-800/70 pt-2.5">
                <span className="font-semibold text-zinc-200">Total Pool</span>
                <span className="font-mono text-sm font-extrabold text-emerald-400">
                  {activeRoom.pool}.00 Tk
                </span>
              </div>
            </div>

            <p className="text-xs text-zinc-400 leading-relaxed">
              Funds stay locked in escrow until the match result is verified.
              Winners can claim payouts from the Rewards tab.
            </p>
          </div>

          <div className="rounded-2xl border border-zinc-800/90 bg-[#0c0e0d] p-4 sm:p-6">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-amber-400 text-xs font-bold">
                <AlertTriangle className="h-4 w-4 shrink-0" />
                <span>Need Match Help or Dispute?</span>
              </div>
              <button
                type="button"
                onClick={() => setDisputeOpen(!disputeOpen)}
                className="text-xs font-semibold text-zinc-300 hover:text-white underline underline-offset-4 shrink-0"
              >
                {disputeOpen ? "Close" : "Report"}
              </button>
            </div>

            {disputeOpen && (
              <form onSubmit={handleSendDispute} className="mt-4 space-y-3">
                <textarea
                  rows={3}
                  required
                  value={disputeReason}
                  onChange={(e) => setDisputeReason(e.target.value)}
                  placeholder="Describe disconnect, wrong score, or room issue..."
                  className="w-full rounded-xl border border-zinc-800 bg-zinc-950 p-3 text-xs text-white placeholder:text-zinc-500 focus:border-amber-400 focus:outline-none"
                />
                <button
                  type="submit"
                  className="w-full rounded-xl border border-amber-500/40 bg-amber-500/10 py-2 text-xs font-bold text-amber-300 hover:bg-amber-500 hover:text-zinc-950 transition"
                >
                  Hold Escrow &amp; Flag Review
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}