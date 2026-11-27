"use client";
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Crown,
  Plus,
  Trophy,
  Swords,
  Users,
  CheckCircle2,
  Sparkles,
  ExternalLink,
  Clock,
  ShieldCheck,
  Camera,
  Zap,
  Search,
  X,
} from "lucide-react";

const COPY = {
  en: {
    backToHub: "Back to hub",
    challengeLobby: "CHALLENGE LOBBY",
    activeRooms: "Active Match Rooms",
    matchLobby: "Match Lobby",
    lobbyDesc:
      "Play 1v1 duels, Group vs Group battles, or join a World Cup bracket. Funds stay locked in escrow until verified.",
    wcBrackets: "World Cup Brackets",
    createChallenge: "Create Challenge",
    wcTitle: "eFootball™ World Cup Tournaments",
    wcDesc:
      "Entry fees from 50–300 Tk · 15% platform fee · Live slot preview & escrow payouts.",
    openWc: "Open World Cup",
    searchPlaceholder: "Search player, squad, Tk...",
    noMatches: "No matching challenges found",
    noMatchesHint:
      "Try clearing your search or switch to All to view open lobbies.",
    resetFilters: "Reset filters",
    escrowFooter:
      "All match entry fees are held safely in escrow and released to the verified winner immediately after match completion.",
    rules: [
      "10 min halves off",
      "Normal condition",
      "No extra time",
      "Screenshot proof",
    ],
    all: "All",
    groupVsGroup: "Group vs Group",
    activeSettled: "Active & Settled",
    selected: "Selected",
    join: "Join",
    accept: "Accept",
    oppFb: "Opponent Facebook",
    modalTag: "NEW ESCROW MATCH",
    modalSub:
      "Set match mode and entry fee. Your fee locks in escrow until settled.",
    matchMode: "Match Mode",
    modes: [
      { id: "1v1-open", label: "1v1 Open" },
      { id: "1v1-direct", label: "1v1 Direct" },
      { id: "2v2-group", label: "2v2 Group" },
    ],
    yourName: "Your In-Game / Player Name",
    squadName: "Squad / Group Name",
    oppName: "Opponent Username",
    oppFbOptional: "Opponent Facebook Link (Optional)",
    entryFeeLabel: "Entry Fee per Player",
    totalPool: "Total Prize Pool",
    cancel: "Cancel",
    goToRoom: "Open Match Room",
    currency: "Tk",
  },
  bn: {
    backToHub: "হাবে ফিরে যান",
    challengeLobby: "চ্যালেঞ্জ লবি",
    activeRooms: "চলমান ম্যাচ রুম",
    matchLobby: "ম্যাচ লবি",
    lobbyDesc:
      "১v১ ডুয়েল, গ্রুপ বনাম গ্রুপ ম্যাচ খেলুন অথবা ওয়ার্ল্ড কাপ ব্র্যাকেটে যোগ দিন। রেজাল্ট ভেরিফাই না হওয়া পর্যন্ত টাকা এসক্রোতে সুরক্ষিত থাকে।",
    wcBrackets: "ওয়ার্ল্ড কাপ ব্র্যাকেট",
    createChallenge: "চ্যালেঞ্জ তৈরি করুন",
    wcTitle: "eFootball™ ওয়ার্ল্ড কাপ টুর্নামেন্ট",
    wcDesc:
      "এন্ট্রি ফি ৫০–৩০০ টাকা · ১৫% প্ল্যাটফর্ম ফি · লাইভ স্লট প্রিভিউ ও এসক্রো পেআউট।",
    openWc: "ওয়ার্ল্ড কাপ খুলুন",
    searchPlaceholder: "প্লেয়ার, স্কোয়াড বা টাকা খুঁজুন...",
    noMatches: "কোনো চ্যালেঞ্জ পাওয়া যায়নি",
    noMatchesHint:
      "সার্চ ক্লিয়ার করুন অথবা সব লবি দেখতে 'সবগুলো' ট্যাবে ক্লিক করুন।",
    resetFilters: "ফিল্টার রিসেট",
    escrowFooter:
      "সব ম্যাচের এন্ট্রি ফি এসক্রোতে নিরাপদে জমা থাকে এবং ম্যাচ শেষে ভেরিফাইড বিজয়ীকে সাথে সাথে প্রদান করা হয়।",
    rules: [
      "১০ মিনিট হাফ অফ",
      "নরমাল কন্ডিশন",
      "এক্সট্রা টাইম নেই",
      "স্ক্রিনশট প্রমাণ",
    ],
    all: "সবগুলো",
    groupVsGroup: "গ্রুপ বনাম গ্রুপ",
    activeSettled: "চলমান ও সম্পন্ন",
    selected: "সিলেক্টেড",
    join: "জয়েন",
    accept: "অ্যাক্সেপ্ট",
    oppFb: "প্রতিপক্ষের ফেসবুক",
    modalTag: "নতুন এসক্রো ম্যাচ",
    modalSub:
      "ম্যাচ মোড ও এন্ট্রি ফি সেট করুন। ম্যাচ শেষ না হওয়া পর্যন্ত ফি এসক্রোতে লক থাকবে।",
    matchMode: "ম্যাচ মোড",
    modes: [
      { id: "1v1-open", label: "১v১ ওপেন" },
      { id: "1v1-direct", label: "১v১ ডাইরেক্ট" },
      { id: "2v2-group", label: "২v২ গ্রুপ" },
    ],
    yourName: "আপনার ইন-গেম / প্লেয়ার নাম",
    squadName: "স্কোয়াড / গ্রুপের নাম",
    oppName: "প্রতিপক্ষের ইউজারনেম",
    oppFbOptional: "প্রতিপক্ষের ফেসবুক লিংক (ঐচ্ছিক)",
    entryFeeLabel: "প্রতি প্লেয়ার এন্ট্রি ফি",
    totalPool: "মোট প্রাইজ পুল",
    cancel: "বাতিল",
    goToRoom: "ম্যাচ রুমে যান",
    currency: "টাকা",
  },
};

const RULE_ICONS = [Clock, Zap, Swords, Camera];
const ENTRY_FEES = [50, 100, 200, 300];

const INITIAL_CHALLENGES = [
  {
    id: "ch-1",
    game: "eFootball™ Mobile",
    mode: "1V1",
    modeType: "1v1",
    status: "Waiting",
    statusTone: "live",
    initials: "RA",
    roleLabel: "Host Player",
    playerName: "RakibFC",
    prizeMeta: "PRIZE POOL (50 TK/P)",
    prizeAmount: "100 Tk",
    actionLabel: "Join",
    actionType: "join",
  },
  {
    id: "ch-2",
    game: "eFootball™ Mobile",
    mode: "2V2 GROUP",
    modeType: "group",
    status: "Waiting (2v2)",
    statusTone: "group",
    initials: "DH",
    roleLabel: "Group: Dhaka Strikers · Host DhakaKing",
    playerName: "Dhaka Strikers",
    prizeMeta: "PRIZE POOL (100 TK/P)",
    prizeAmount: "400 Tk",
    actionLabel: "Join",
    actionType: "join",
  },
  {
    id: "ch-3",
    game: "eFootball™ Mobile",
    mode: "1V1",
    modeLabelExtra: "Direct",
    modeType: "1v1",
    status: "Challenge Sent",
    statusTone: "sent",
    initials: "TA",
    roleLabel: "Tanvir07 → @Player_A",
    playerName: "Tanvir07",
    opponentLink: "https://facebook.com",
    prizeMeta: "PRIZE POOL (200 TK/P)",
    prizeAmount: "400 Tk",
    actionLabel: "Accept",
    actionType: "accept",
  },
];

export default function MatchLobby({
  challenges = INITIAL_CHALLENGES,
  onCreateChallenge,
  onChallengeAction,
}) {
  const [lang, setLang] = useState("en");
  const [lobbyChallenges, setLobbyChallenges] = useState(challenges);
  const [activeTab, setActiveTab] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedIds, setSelectedIds] = useState({});
  const [bannerNotice, setBannerNotice] = useState(null);

  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [challengeForm, setChallengeForm] = useState({
    modeOption: "1v1-open",
    hostName: "Player_A",
    squadName: "",
    opponentName: "",
    facebookLink: "",
    entryFee: 50,
  });

  useEffect(() => {
    const syncLang = () => {
      try {
        const saved = window.localStorage.getItem("earena_lang");
        if (saved === "bn" || saved === "en") {
          setLang((prev) => (prev !== saved ? saved : prev));
        }
      } catch {
        // Ignore storage errors
      }
    };

    syncLang();

    const onCustomLang = (e) => {
      if (e?.detail === "bn" || e?.detail === "en") {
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

  const counts = useMemo(() => {
    const oneVsOne = lobbyChallenges.filter((c) => c.modeType === "1v1").length;
    const group = lobbyChallenges.filter((c) => c.modeType === "group").length;
    const settled = lobbyChallenges.filter(
      (c) => c.statusTone === "settled"
    ).length;
    return {
      all: lobbyChallenges.length,
      "1v1": oneVsOne,
      group,
      settled,
    };
  }, [lobbyChallenges]);

  const filteredChallenges = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    return lobbyChallenges.filter((c) => {
      const matchesTab =
        activeTab === "all" ||
        (activeTab === "1v1" && c.modeType === "1v1") ||
        (activeTab === "group" && c.modeType === "group") ||
        (activeTab === "settled" && c.statusTone === "settled");

      if (!matchesTab) return false;
      if (!q) return true;

      return (
        c.playerName.toLowerCase().includes(q) ||
        c.roleLabel.toLowerCase().includes(q) ||
        c.mode.toLowerCase().includes(q) ||
        c.prizeAmount.toLowerCase().includes(q)
      );
    });
  }, [lobbyChallenges, activeTab, searchQuery]);

  const tabs = [
    { id: "all", label: `${t.all} (${counts.all})`, Icon: Sparkles },
    { id: "1v1", label: `1v1 (${counts["1v1"]})`, Icon: Swords },
    { id: "group", label: `${t.groupVsGroup} (${counts.group})`, Icon: Users },
    {
      id: "settled",
      label:
        counts.settled > 0
          ? `${t.activeSettled} (${counts.settled})`
          : t.activeSettled,
      Icon: CheckCircle2,
    },
  ];

  const handleOpenCreateModal = () => {
    setIsCreateOpen(true);
    if (onCreateChallenge) onCreateChallenge();
  };

  const handleCreateSubmit = (e) => {
    e.preventDefault();
    const host = challengeForm.hostName.trim() || "Player_A";
    const fee = Number(challengeForm.entryFee) || 50;
    const isGroup = challengeForm.modeOption === "2v2-group";
    const isDirect = challengeForm.modeOption === "1v1-direct";

    const displayName = isGroup
      ? challengeForm.squadName.trim() || `${host} Squad`
      : host;

    const initials = displayName.slice(0, 2).toUpperCase();
    const totalPlayers = isGroup ? 4 : 2;
    const totalPool = fee * totalPlayers;

    const newChallenge = {
      id: `ch-${Date.now()}`,
      game: "eFootball™ Mobile",
      mode: isGroup ? "2V2 GROUP" : "1V1",
      modeLabelExtra: isDirect ? "Direct" : undefined,
      modeType: isGroup ? "group" : "1v1",
      status: isGroup
        ? "Waiting (2v2)"
        : isDirect
          ? "Challenge Sent"
          : "Waiting",
      statusTone: isGroup ? "group" : isDirect ? "sent" : "live",
      initials,
      roleLabel: isGroup
        ? `Group: ${displayName} · Host ${host}`
        : isDirect
          ? `${host} → @${challengeForm.opponentName.trim() || "Opponent"}`
          : "Host Player",
      playerName: displayName,
      opponentLink: challengeForm.facebookLink.trim() || undefined,
      prizeMeta: `PRIZE POOL (${fee} TK/P)`,
      prizeAmount: `${totalPool} ${lang === "bn" ? "টাকা" : "Tk"}`,
      actionLabel: isDirect ? "Accept" : "Join",
      actionType: isDirect ? "accept" : "join",
    };

    setLobbyChallenges((prev) => [newChallenge, ...prev]);
    setActiveTab("all");
    setIsCreateOpen(false);
    setBannerNotice({
      id: newChallenge.id,
      text:
        lang === "bn"
          ? `চ্যালেঞ্জ তৈরি হয়েছে! ${fee} টাকা এসক্রোতে লক করা হয়েছে (${totalPool} টাকা প্রাইজ পুল)।`
          : `Challenge created! ${fee} Tk locked in escrow (${totalPool} Tk prize pool).`,
    });
  };

  const handleCardAction = (item) => {
    const nextSelected = !selectedIds[item.id];
    setSelectedIds((prev) => ({ ...prev, [item.id]: nextSelected }));

    setBannerNotice({
      id: item.id,
      text: nextSelected
        ? lang === "bn"
          ? `${item.playerName}-এর সাথে চ্যালেঞ্জ যুক্ত হয়েছে (${item.prizeAmount} প্রাইজ পুল)।`
          : `${item.actionLabel === "Accept" ? "Accepted" : "Joined"} challenge with ${item.playerName} (${item.prizeAmount} prize pool).`
        : lang === "bn"
          ? `${item.playerName}-এর সিলেকশন বাতিল করা হয়েছে।`
          : `Selection cleared for ${item.playerName}.`,
    });

    if (onChallengeAction) onChallengeAction(item);
  };

  const previewMultiplier = challengeForm.modeOption === "2v2-group" ? 4 : 2;
  const previewPool = challengeForm.entryFee * previewMultiplier;

  return (
    <section className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8 space-y-6">
      {/* Top Game Lobby Banner */}
      <div className="group relative overflow-hidden rounded-2xl border border-emerald-500/20 bg-gradient-to-r from-[#0b1712] via-[#0a0e0c] to-[#090b0a] p-5 sm:p-7 hover:border-emerald-500/45 transition-all duration-200">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 right-10 h-56 w-56 rounded-full bg-emerald-500/12 blur-3xl group-hover:bg-emerald-500/18 transition-colors duration-300"
        />

        <div className="relative z-10 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <Link
              href="/"
              className="group/back inline-flex items-center gap-1.5 text-xs font-medium text-zinc-400 hover:text-emerald-400 transition"
            >
              <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover/back:-translate-x-0.5" />
              <span>{t.backToHub}</span>
            </Link>

            <p className="mt-3 text-[10px] font-bold tracking-widest text-emerald-400 uppercase">
              {t.challengeLobby}
            </p>
            <h1 className="mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
              eFootball™ Mobile
            </h1>

            <div className="mt-4 flex flex-wrap items-center gap-2">
              {t.rules.map((label, idx) => {
                const Icon = RULE_ICONS[idx];
                return (
                  <span
                    key={label}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-800/90 bg-zinc-950/85 px-2.5 py-1 text-[11px] font-medium text-zinc-300 hover:border-emerald-500/30 transition"
                  >
                    <Icon className="h-3 w-3 text-emerald-400/90" />
                    <span>{label}</span>
                  </span>
                );
              })}
            </div>
          </div>

          <div className="shrink-0">
            <Link
              href="/match-room"
              className="group/rooms inline-flex items-center gap-2 rounded-xl border border-zinc-700/80 bg-zinc-950/90 px-4 py-2.5 text-xs font-semibold text-zinc-100 hover:border-emerald-500/50 hover:bg-emerald-950/40 hover:text-emerald-300 transition-all"
            >
              <span>{t.activeRooms}</span>
              <ArrowRight className="h-3.5 w-3.5 text-emerald-400 transition-transform group-hover/rooms:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </div>

      {/* Match Lobby Title & Primary Actions */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
            {t.matchLobby}
          </h2>
          <p className="mt-1 text-xs sm:text-sm text-zinc-400">{t.lobbyDesc}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <Link
            href="/worldcup"
            className="inline-flex items-center gap-2 rounded-lg border border-zinc-800 bg-[#0b0d0c] px-4 py-2.5 text-xs font-semibold text-zinc-200 hover:border-emerald-500/45 hover:bg-[#0c120f] hover:text-emerald-300 transition-all"
          >
            <Crown className="h-3.5 w-3.5 text-emerald-400" />
            <span>{t.wcBrackets}</span>
          </Link>

          <button
            type="button"
            onClick={handleOpenCreateModal}
            className="group/btn inline-flex items-center gap-1.5 rounded-lg bg-emerald-500 px-4 py-2.5 text-xs font-bold text-zinc-950 shadow-[0_0_20px_rgba(16,185,129,0.22)] hover:bg-emerald-400 active:scale-[0.99] transition-all"
          >
            <Plus className="h-3.5 w-3.5 stroke-[2.5] transition-transform group-hover/btn:rotate-90" />
            <span>{t.createChallenge}</span>
          </button>
        </div>
      </div>

      {/* World Cup Tournaments Banner */}
      <div className="group/wc flex flex-col gap-4 rounded-2xl border border-emerald-500/20 bg-gradient-to-r from-[#0a1410] via-[#0b0d0c] to-[#0b0d0c] p-4 sm:flex-row sm:items-center sm:justify-between sm:px-5 hover:border-emerald-500/45 hover:shadow-[0_0_24px_rgba(16,185,129,0.07)] transition-all duration-200">
        <div className="flex items-start sm:items-center gap-3.5">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-emerald-500/25 bg-emerald-950/60 text-emerald-400 group-hover/wc:border-emerald-400/45 transition">
            <Trophy className="h-4 w-4" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-sm font-bold text-white">{t.wcTitle}</span>
              <span className="rounded-md border border-emerald-500/30 bg-emerald-950/70 px-2 py-0.5 text-[10px] font-bold tracking-wider text-emerald-300 uppercase">
                4P · 8P · 16-SQUAD
              </span>
            </div>
            <p className="mt-0.5 text-xs text-zinc-400">{t.wcDesc}</p>
          </div>
        </div>

        <Link
          href="/worldcup"
          className="group/wclink inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg bg-emerald-500 px-4 py-2 text-xs font-bold text-zinc-950 hover:bg-emerald-400 transition"
        >
          <span>{t.openWc}</span>
          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover/wclink:translate-x-0.5" />
        </Link>
      </div>

      {/* Filter Tabs + Quick Search */}
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div
          role="tablist"
          aria-label="Filter lobby matches"
          className="flex flex-wrap items-center gap-2"
        >
          {tabs.map(({ id, label, Icon }) => {
            const isActive = activeTab === id;
            return (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(id)}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-semibold transition-all duration-200 tabular-nums ${
                  isActive
                    ? "border-emerald-500/60 bg-emerald-500/15 text-emerald-300 shadow-[0_0_18px_rgba(16,185,129,0.12)]"
                    : "border-zinc-800/90 bg-[#0b0d0c] text-zinc-400 hover:border-emerald-500/40 hover:text-zinc-200"
                }`}
              >
                <Icon
                  className={`h-3.5 w-3.5 ${
                    isActive ? "text-emerald-400" : "text-zinc-500"
                  }`}
                />
                <span>{label}</span>
              </button>
            );
          })}
        </div>

        <div className="relative w-full md:w-64">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-zinc-500" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t.searchPlaceholder}
            aria-label="Search challenges"
            className="w-full rounded-lg border border-zinc-800/90 bg-[#0b0d0c] py-2 pl-8 pr-8 text-xs text-zinc-100 placeholder:text-zinc-500 focus:border-emerald-500/50 focus:outline-none transition"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-white transition"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Interactive Feedback Notice */}
      {bannerNotice && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-emerald-500/35 bg-emerald-950/40 px-4 py-2.5 text-xs text-emerald-200">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
            <span>{bannerNotice.text}</span>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/match-room"
              className="font-bold text-emerald-300 underline underline-offset-4 hover:text-white"
            >
              {t.goToRoom} →
            </Link>
            <button
              type="button"
              onClick={() => setBannerNotice(null)}
              aria-label="Dismiss notice"
              className="text-emerald-300/70 hover:text-emerald-200 transition"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* Challenge Cards Grid */}
      {filteredChallenges.length === 0 ? (
        <div className="rounded-2xl border border-zinc-800/90 bg-[#0b0d0c] p-8 text-center">
          <p className="text-sm font-semibold text-zinc-200">{t.noMatches}</p>
          <p className="mt-1 text-xs text-zinc-400">{t.noMatchesHint}</p>
          <button
            type="button"
            onClick={() => {
              setActiveTab("all");
              setSearchQuery("");
            }}
            className="mt-4 inline-flex items-center rounded-lg border border-emerald-500/40 bg-emerald-950/50 px-3.5 py-1.5 text-xs font-semibold text-emerald-300 hover:bg-emerald-900/50 transition"
          >
            {t.resetFilters}
          </button>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-3">
          {filteredChallenges.map((item) => {
            const isSelected = Boolean(selectedIds[item.id]);
            const isAccept = item.actionType === "accept";
            const actionText = isSelected
              ? t.selected
              : item.actionType === "accept"
                ? t.accept
                : t.join;

            return (
              <article
                key={item.id}
                className={`group flex flex-col justify-between rounded-2xl border bg-[#0b0d0c] p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-500/50 hover:bg-[#0c110e] hover:shadow-[0_0_24px_rgba(16,185,129,0.08)] ${
                  isSelected
                    ? "border-emerald-500/65 bg-[#0c1410] ring-1 ring-emerald-500/25"
                    : "border-zinc-800/90"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="rounded-md border border-emerald-500/25 bg-emerald-950/60 px-2 py-0.5 text-[10px] font-semibold text-emerald-300">
                        {item.game}
                      </span>
                      <span className="rounded-md border border-zinc-700/80 bg-zinc-900/90 px-2 py-0.5 text-[10px] font-bold tracking-wider text-zinc-200 uppercase">
                        {item.mode}
                      </span>
                      {item.modeLabelExtra && (
                        <span className="rounded-md border border-zinc-800 bg-zinc-950 px-2 py-0.5 text-[10px] font-medium text-zinc-400">
                          {item.modeLabelExtra}
                        </span>
                      )}
                    </div>

                    <span className="inline-flex shrink-0 items-center gap-1 text-[11px] font-semibold text-amber-400">
                      <span className="h-1.5 w-1.5 rounded-full bg-amber-400 animate-pulse" />
                      {item.status}
                    </span>
                  </div>

                  <div className="mt-4 flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-zinc-800 bg-[#090a09] text-xs font-bold tracking-wider text-zinc-200 group-hover:border-emerald-500/45 group-hover:text-emerald-300 transition-colors">
                      {item.initials}
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-[11px] text-zinc-400">
                        {item.roleLabel}
                      </p>
                      <h3 className="truncate text-sm font-bold text-white">
                        {item.playerName}
                      </h3>
                    </div>
                  </div>

                  {item.opponentLink && (
                    <a
                      href={item.opponentLink}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-3 inline-flex items-center gap-1 text-[11px] font-medium text-zinc-400 hover:text-emerald-400 transition"
                    >
                      <span>{t.oppFb}</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                </div>

                <div className="mt-6 flex items-end justify-between gap-3 border-t border-zinc-800/70 pt-4">
                  <div>
                    <p className="text-[9px] font-semibold tracking-wider text-zinc-400 uppercase">
                      {item.prizeMeta}
                    </p>
                    <p className="mt-0.5 text-base font-extrabold text-emerald-400 tabular-nums">
                      {item.prizeAmount}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleCardAction(item)}
                    className={`group/act inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-bold transition-all duration-200 active:scale-[0.98] ${
                      isSelected
                        ? "border-emerald-400 bg-emerald-500 text-zinc-950"
                        : isAccept
                          ? "border-emerald-500/40 bg-emerald-950/60 text-emerald-300 hover:border-emerald-400 hover:bg-emerald-500 hover:text-zinc-950"
                          : "border-zinc-700/90 bg-[#0d100e] text-zinc-100 hover:border-emerald-500/50 hover:bg-emerald-500/15 hover:text-emerald-300"
                    }`}
                  >
                    {item.actionType === "join" && !isSelected && (
                      <Swords className="h-3.5 w-3.5 text-emerald-400 group-hover/act:text-inherit transition-colors" />
                    )}
                    {isSelected && <CheckCircle2 className="h-3.5 w-3.5" />}
                    <span>{actionText}</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Subtle Escrow Footer Note */}
      <div className="flex items-center gap-2 text-[11px] text-zinc-500 pt-1">
        <ShieldCheck className="h-3.5 w-3.5 text-emerald-400/80 shrink-0" />
        <span>{t.escrowFooter}</span>
      </div>

      {/* Create Challenge Modal */}
      {isCreateOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm px-4">
          <div className="w-full max-w-md rounded-2xl border border-zinc-800 bg-[#0c0e0d] p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[10px] font-bold tracking-widest text-emerald-400 uppercase">
                  {t.modalTag}
                </p>
                <h3 className="mt-0.5 text-lg font-extrabold text-white">
                  {t.createChallenge}
                </h3>
                <p className="mt-0.5 text-xs text-zinc-400">{t.modalSub}</p>
              </div>
              <button
                type="button"
                onClick={() => setIsCreateOpen(false)}
                aria-label="Close modal"
                className="rounded-lg border border-zinc-800 bg-zinc-950 p-1.5 text-zinc-400 hover:text-white transition"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleCreateSubmit} className="mt-4 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-zinc-300 mb-1.5">
                  {t.matchMode}
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {t.modes.map((opt) => {
                    const active = challengeForm.modeOption === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() =>
                          setChallengeForm((prev) => ({
                            ...prev,
                            modeOption: opt.id,
                          }))
                        }
                        className={`rounded-lg border py-2 px-2.5 text-xs font-bold transition ${
                          active
                            ? "border-emerald-400 bg-emerald-500/15 text-emerald-300"
                            : "border-zinc-800 bg-zinc-950 text-zinc-400 hover:border-zinc-700 hover:text-white"
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-300 mb-1">
                  {t.yourName}
                </label>
                <input
                  type="text"
                  required
                  value={challengeForm.hostName}
                  onChange={(e) =>
                    setChallengeForm((prev) => ({
                      ...prev,
                      hostName: e.target.value,
                    }))
                  }
                  placeholder="e.g. Player_A"
                  className="w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3.5 py-2 text-xs text-white focus:border-emerald-500 focus:outline-none"
                />
              </div>

              {challengeForm.modeOption === "2v2-group" && (
                <div>
                  <label className="block text-xs font-semibold text-zinc-300 mb-1">
                    {t.squadName}
                  </label>
                  <input
                    type="text"
                    required
                    value={challengeForm.squadName}
                    onChange={(e) =>
                      setChallengeForm((prev) => ({
                        ...prev,
                        squadName: e.target.value,
                      }))
                    }
                    placeholder="e.g. Dhaka Strikers"
                    className="w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3.5 py-2 text-xs text-white focus:border-emerald-500 focus:outline-none"
                  />
                </div>
              )}

              {challengeForm.modeOption === "1v1-direct" && (
                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-semibold text-zinc-300 mb-1">
                      {t.oppName}
                    </label>
                    <input
                      type="text"
                      required
                      value={challengeForm.opponentName}
                      onChange={(e) =>
                        setChallengeForm((prev) => ({
                          ...prev,
                          opponentName: e.target.value,
                        }))
                      }
                      placeholder="e.g. RakibFC"
                      className="w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3.5 py-2 text-xs text-white focus:border-emerald-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-zinc-300 mb-1">
                      {t.oppFbOptional}
                    </label>
                    <input
                      type="url"
                      value={challengeForm.facebookLink}
                      onChange={(e) =>
                        setChallengeForm((prev) => ({
                          ...prev,
                          facebookLink: e.target.value,
                        }))
                      }
                      placeholder="https://facebook.com/..."
                      className="w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3.5 py-2 text-xs text-white focus:border-emerald-500 focus:outline-none"
                    />
                  </div>
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-zinc-300 mb-1.5">
                  {t.entryFeeLabel}
                </label>
                <div className="grid grid-cols-4 gap-2">
                  {ENTRY_FEES.map((fee) => {
                    const active = challengeForm.entryFee === fee;
                    return (
                      <button
                        key={fee}
                        type="button"
                        onClick={() =>
                          setChallengeForm((prev) => ({
                            ...prev,
                            entryFee: fee,
                          }))
                        }
                        className={`rounded-lg border py-2 text-xs font-bold transition ${
                          active
                            ? "border-emerald-400 bg-emerald-500 text-zinc-950"
                            : "border-zinc-800 bg-zinc-950 text-zinc-300 hover:border-zinc-700"
                        }`}
                      >
                        {fee} {t.currency}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="rounded-xl border border-emerald-500/25 bg-emerald-950/35 p-3 text-xs flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-zinc-300">
                  <ShieldCheck className="h-4 w-4 text-emerald-400" />
                  <span>{t.totalPool}</span>
                </span>
                <span className="font-mono font-extrabold text-emerald-400">
                  {previewPool} {t.currency}
                </span>
              </div>

              <div className="flex justify-end gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => setIsCreateOpen(false)}
                  className="rounded-lg border border-zinc-800 px-4 py-2 text-xs font-medium text-zinc-300 hover:bg-zinc-800 transition"
                >
                  {t.cancel}
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500 px-4 py-2 text-xs font-extrabold text-zinc-950 hover:bg-emerald-400 transition"
                >
                  <Plus className="h-3.5 w-3.5 stroke-[2.5]" />
                  <span>
                    {lang === "bn"
                      ? `${challengeForm.entryFee} টাকা লক ও পোস্ট`
                      : `Lock ${challengeForm.entryFee} Tk & Post`}
                  </span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}