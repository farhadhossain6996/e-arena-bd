"use client";
import { useEffect, useMemo, useState } from "react";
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
  GitBranch,
  RotateCcw,
  MessageSquare,
  Send,
  KeyRound,
  Percent,
} from "lucide-react";

const ENTRY_FEES = [50, 100, 200, 300];
const PLATFORM_FEE_RATE = 0.15;

const COPY = {
  en: {
    backToLobby: "Back to Match Lobby",
    arenaTag: "TOURNAMENT ARENA · 15% PLATFORM FEE",
    title: "eFootball™ World Cup (4 · 8 · 16)",
    subtitle:
      "Odd slot hosts (Player 1, 3, 5...) create & share the Room ID with their opponent in a private match chat.",
    activeTag: "Active Player Tag",
    selectFee: "Select Entry Fee",
    full: "Full",
    spotsLeft: "spots left",
    bracketFilling: "Bracket Filling",
    joined: "Joined",
    slotsBtn: "Slots",
    bracketBtn: "Bracket",
    roomChatBtn: "Room & Chat",
    totalEntry: "Total Entry",
    platformFee: "Platform Fee (15%)",
    winnerPool: "Winner Prize Pool (85%)",
    winnerPayouts: "Winner Payouts",
    escrowProtected: "Escrow Protected",
    openRoomChat: "Open Room & Chat",
    bracketFull: "Bracket Full",
    joinBracket: "Join Bracket",
    currency: "Tk",
    resetPicks: "Reset Simulated Winners",
    previewHint:
      "Click a player name in any match to preview how the winner advances to the next round.",
    close: "Close",
    claimSlot: "Claim Open Slot",
    yourName: "Your Player / Squad Name",
    cancel: "Cancel",
    stayHere: "Stay Here",
    privateChat: "Private Match Chat",
    send: "Send",
    saveRoomId: "Save Room ID",
    copy: "Copy",
    copied: "Copied",
    hostRole: "Room Host",
    oppRole: "Opponent",
    freeSlot: "Free",
    openSlot: "Open Slot",
    youTag: "You",
    champion: "Champion",
    waitingSlot: "Waiting for slot/winner",
    roomHostBadge: "Host",
    pendingBadge: "Pending",
    roomCodePlaceholder: "Create in game & enter Room ID (e.g. EFB-123456)",
    noMessages: "No messages yet. Coordinate your match or Room ID here.",
    typeMessage: "Type a message to your opponent...",
    switchTagHint: "Switch your Active Player Tag at the top to",
    toTestChat: "or",
    testChatEnd: "to test sending messages in this match.",
  },
  bn: {
    backToLobby: "ম্যাচ লবিতে ফিরুন",
    arenaTag: "টুর্নামেন্ট এরিনা · ১৫% প্ল্যাটফর্ম ফি",
    title: "eFootball™ ওয়ার্ল্ড কাপ (৪ · ৮ · ১৬)",
    subtitle:
      "বিজোড় স্লটের হোস্ট (প্লেয়ার ১, ৩, ৫...) রুম আইডি তৈরি করে প্রাইভেট চ্যাটে প্রতিপক্ষকে দেবেন।",
    activeTag: "অ্যাক্টিভ প্লেয়ার ট্যাগ",
    selectFee: "এন্ট্রি ফি নির্বাচন করুন",
    full: "পূর্ণ",
    spotsLeft: "টি স্লট বাকি",
    bracketFilling: "ব্র্যাকেট পূর্ণতা",
    joined: "জয়েন করেছে",
    slotsBtn: "স্লটসমূহ",
    bracketBtn: "ব্র্যাকেট",
    roomChatBtn: "রুম ও চ্যাট",
    totalEntry: "মোট এন্ট্রি",
    platformFee: "প্ল্যাটফর্ম ফি (১৫%)",
    winnerPool: "বিজয়ী প্রাইজ পুল (৮৫%)",
    winnerPayouts: "বিজয়ীদের পুরস্কার",
    escrowProtected: "এসক্রো সুরক্ষিত",
    openRoomChat: "রুম ও চ্যাট খুলুন",
    bracketFull: "ব্র্যাকেট পূর্ণ",
    joinBracket: "ব্র্যাকেটে যোগ দিন",
    currency: "টাকা",
    resetPicks: "সিমুলেটেড উইনার রিসেট",
    previewHint:
      "পরবর্তী রাউন্ডে কে যাবে তা দেখতে যেকোনো ম্যাচের প্লেয়ারের নামে ক্লিক করুন।",
    close: "বন্ধ করুন",
    claimSlot: "স্লট বুক করুন",
    yourName: "আপনার প্লেয়ার / স্কোয়াড নাম",
    cancel: "বাতিল",
    stayHere: "এখানে থাকুন",
    privateChat: "প্রাইভেট ম্যাচ চ্যাট",
    send: "পাঠান",
    saveRoomId: "রুম আইডি সেভ",
    copy: "কপি",
    copied: "কপি হয়েছে",
    hostRole: "রুম হোস্ট",
    oppRole: "প্রতিপক্ষ",
    freeSlot: "খালি",
    openSlot: "খালি স্লট",
    youTag: "আপনি",
    champion: "চ্যাম্পিয়ন",
    waitingSlot: "স্লট/উইনারের অপেক্ষায়",
    roomHostBadge: "হোস্ট",
    pendingBadge: "অপেক্ষমান",
    roomCodePlaceholder: "গেমে রুম বানিয়ে আইডি দিন (যেমন: EFB-123456)",
    noMessages: "এখনো কোনো মেসেজ নেই। রুম আইডি বা ম্যাচ নিয়ে কথা বলুন।",
    typeMessage: "প্রতিপক্ষকে মেসেজ লিখুন...",
    switchTagHint: "এই ম্যাচে মেসেজ পাঠাতে উপরে Active Player Tag বদলে",
    toTestChat: "বা",
    testChatEnd: "দিন।",
  },
};

const TOURNAMENTS = [
  {
    id: "wc-4",
    title: {
      en: "4-Player Mini World Cup",
      bn: "৪-প্লেয়ার মিনি ওয়ার্ল্ড কাপ",
    },
    badge: {
      en: "4 PLAYERS · TOP 2 PRIZE",
      bn: "৪ প্লেয়ার · সেরা ২ পুরস্কার",
    },
    subtitle: {
      en: "2 Semifinals → 1 Final · 15% Platform Fee · Top 2 Win",
      bn: "২ সেমিফাইনাল → ১ ফাইনাল · ১৫% প্ল্যাটফর্ম ফি · সেরা ২ জন পাবে",
    },
    participants: 4,
    joinedPlayers: ["RakibFC"],
    stages: {
      en: ["Semifinal 1", "Semifinal 2", "Final"],
      bn: ["সেমিফাইনাল ১", "সেমিফাইনাল ২", "ফাইনাল"],
    },
    payoutShares: [0.55, 0.3],
    rankLabels: {
      en: ["1st · Champion", "2nd · Runner-up"],
      bn: ["১ম · চ্যাম্পিয়ন", "২য় · রানার-আপ"],
    },
    joined: false,
  },
  {
    id: "wc-8",
    title: {
      en: "8-Player Knockout World Cup",
      bn: "৮-প্লেয়ার নকআউট ওয়ার্ল্ড কাপ",
    },
    badge: {
      en: "8 PLAYERS · TOP 3 PRIZE",
      bn: "৮ প্লেয়ার · সেরা ৩ পুরস্কার",
    },
    subtitle: {
      en: "QF → SF → Final · 15% Platform Fee · Top 3 Win",
      bn: "কোয়ার্টার → সেমি → ফাইনাল · ১৫% প্ল্যাটফর্ম ফি · সেরা ৩ জন পাবে",
    },
    participants: 8,
    joinedPlayers: ["Nayeem99", "SajibPRO", "Hasib_BD", "ArifGaming", "Mahi01"],
    stages: {
      en: ["Quarterfinals", "Semifinals", "Final"],
      bn: ["কোয়ার্টারফাইনাল", "সেমিফাইনাল", "ফাইনাল"],
    },
    payoutShares: [0.45, 0.25, 0.15],
    rankLabels: {
      en: ["1st · Champion", "2nd · Runner-up", "3rd Place"],
      bn: ["১ম · চ্যাম্পিয়ন", "২য় · রানার-আপ", "৩য় স্থান"],
    },
    joined: false,
  },
  {
    id: "wc-16",
    title: {
      en: "16-Squad World Cup",
      bn: "১৬-স্কোয়াড ওয়ার্ল্ড কাপ",
    },
    badge: {
      en: "16 SQUADS · TOP 5 PRIZE",
      bn: "১৬ স্কোয়াড · সেরা ৫ পুরস্কার",
    },
    subtitle: {
      en: "R16 → QF → SF → Final · 15% Platform Fee · Top 5 Win",
      bn: "রাউন্ড অব ১৬ → কোয়ার্টার → সেমি → ফাইনাল · সেরা ৫ জন পাবে",
    },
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
    stages: {
      en: ["Round of 16", "Quarterfinals", "Semifinals", "Final"],
      bn: ["রাউন্ড অব ১৬", "কোয়ার্টারফাইনাল", "সেমিফাইনাল", "ফাইনাল"],
    },
    payoutShares: [0.35, 0.2, 0.125, 0.1, 0.075],
    rankLabels: {
      en: ["1st Place", "2nd Place", "3rd Place", "4th Place", "5th Place"],
      bn: ["১ম স্থান", "২য় স্থান", "৩য় স্থান", "৪র্থ স্থান", "৫ম স্থান"],
    },
    joined: false,
  },
];

function buildBracketRounds(participants, joinedPlayers, picksMap) {
  const rounds = [];
  let currentEntrants = Array.from({ length: participants }, (_, idx) =>
    joinedPlayers[idx] ? joinedPlayers[idx] : null
  );

  let roundNum = 1;
  while (currentEntrants.length >= 2) {
    const matches = [];
    const nextEntrants = [];

    for (let i = 0; i < currentEntrants.length; i += 2) {
      const p1 = currentEntrants[i] || null;
      const p2 = currentEntrants[i + 1] || null;
      const matchId = `r${roundNum}-m${i / 2 + 1}`;
      const picked = picksMap[matchId];
      const winner =
        picked && (picked === p1 || picked === p2) ? picked : null;

      matches.push({
        id: matchId,
        label:
          currentEntrants.length === 2
            ? "Final"
            : currentEntrants.length === 4
              ? `Semifinal ${i / 2 + 1}`
              : currentEntrants.length === 8
                ? `Quarterfinal ${i / 2 + 1}`
                : `Match ${i / 2 + 1}`,
        p1,
        p2,
        winner,
      });

      nextEntrants.push(winner);
    }

    rounds.push({
      roundNumber: roundNum,
      title:
        currentEntrants.length === 2
          ? "Final"
          : currentEntrants.length === 4
            ? "Semifinals"
            : currentEntrants.length === 8
              ? "Quarterfinals"
              : `Round of ${currentEntrants.length}`,
      matches,
    });

    currentEntrants = nextEntrants;
    roundNum += 1;
  }

  const champion = currentEntrants[0] || null;
  return { rounds, champion };
}

export default function WorldCupPage() {
  const [lang, setLang] = useState("en");
  const [selectedFee, setSelectedFee] = useState(50);
  const [tournaments, setTournaments] = useState(TOURNAMENTS);
  const [playerTag, setPlayerTag] = useState("Player_A");

  const [activeModal, setActiveModal] = useState(null);
  const [joinedSuccess, setJoinedSuccess] = useState(null);

  const [bracketModal, setBracketModal] = useState(null);
  const [modalTab, setModalTab] = useState("slots");
  const [bracketPicksByTournament, setBracketPicksByTournament] = useState({});

  const [roomDrawerTournamentId, setRoomDrawerTournamentId] = useState(null);
  const [selectedMatchId, setSelectedMatchId] = useState(null);
  const [roomCodesByMatch, setRoomCodesByMatch] = useState({
    "wc-4:r1-m1": "EFB-401928",
  });
  const [roomCodeDraft, setRoomCodeDraft] = useState("");
  const [copiedCode, setCopiedCode] = useState(false);
  const [chatsByMatch, setChatsByMatch] = useState({
    "wc-4:r1-m1": [
      {
        id: "m-1",
        sender: "RakibFC",
        text: "Room ID ready! Join when you lock your slot.",
        time: "Now",
      },
    ],
  });
  const [chatInput, setChatInput] = useState("");

  useEffect(() => {
    const syncLang = () => {
      try {
        const saved = window.localStorage.getItem("earena_lang");
        if (saved === "bn" || saved === "en") {
          setLang((prev) => (prev !== saved ? saved : prev));
        }
      } catch {
        // Ignore storage error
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
  const currentUser = playerTag.trim() || "Player_A";

  const getText = (field) => {
    if (!field) return "";
    if (typeof field === "string") return field;
    return field[lang] || field.en || "";
  };

  const getArray = (field) => {
    if (!field) return [];
    if (Array.isArray(field)) return field;
    return field[lang] || field.en || [];
  };

  const liveBracketTournament = useMemo(() => {
    if (!bracketModal) return null;
    return (
      tournaments.find((item) => item.id === bracketModal.id) || bracketModal
    );
  }, [bracketModal, tournaments]);

  const activePicks = useMemo(() => {
    if (!liveBracketTournament) return {};
    return bracketPicksByTournament[liveBracketTournament.id] || {};
  }, [bracketPicksByTournament, liveBracketTournament]);

  const bracketTree = useMemo(() => {
    if (!liveBracketTournament) return { rounds: [], champion: null };
    return buildBracketRounds(
      liveBracketTournament.participants,
      liveBracketTournament.joinedPlayers,
      activePicks
    );
  }, [liveBracketTournament, activePicks]);

  useEffect(() => {
    if (
      liveBracketTournament &&
      liveBracketTournament.joinedPlayers.length ===
        liveBracketTournament.participants
    ) {
      setModalTab("bracket");
    }
  }, [liveBracketTournament]);

  const roomDrawerTournament = useMemo(() => {
    if (!roomDrawerTournamentId) return null;
    return tournaments.find((item) => item.id === roomDrawerTournamentId) || null;
  }, [roomDrawerTournamentId, tournaments]);

  const drawerMatches = useMemo(() => {
    if (!roomDrawerTournament) return [];
    const { rounds } = buildBracketRounds(
      roomDrawerTournament.participants,
      roomDrawerTournament.joinedPlayers,
      bracketPicksByTournament[roomDrawerTournament.id] || {}
    );
    return rounds.flatMap((r) =>
      r.matches.map((m) => ({ ...m, roundTitle: r.title }))
    );
  }, [roomDrawerTournament, bracketPicksByTournament]);

  const activeMatch = useMemo(() => {
    if (!drawerMatches.length) return null;
    return (
      drawerMatches.find((m) => m.id === selectedMatchId) || drawerMatches[0]
    );
  }, [drawerMatches, selectedMatchId]);

  const matchKey =
    roomDrawerTournament && activeMatch
      ? `${roomDrawerTournament.id}:${activeMatch.id}`
      : null;

  useEffect(() => {
    if (!matchKey) return;
    setRoomCodeDraft(roomCodesByMatch[matchKey] || "");
    setCopiedCode(false);
  }, [matchKey, roomCodesByMatch]);

  const isHostInActiveMatch = useMemo(() => {
    if (!activeMatch) return false;
    return activeMatch.p1 === currentUser;
  }, [activeMatch, currentUser]);

  const isParticipantInActiveMatch = useMemo(() => {
    if (!activeMatch) return false;
    return activeMatch.p1 === currentUser || activeMatch.p2 === currentUser;
  }, [activeMatch, currentUser]);

  const openRoomDrawerForTournament = (tournament, preferredMatchId = null) => {
    const { rounds } = buildBracketRounds(
      tournament.participants,
      tournament.joinedPlayers,
      bracketPicksByTournament[tournament.id] || {}
    );
    const allMatches = rounds.flatMap((r) => r.matches);
    const userMatch =
      allMatches.find((m) => m.p1 === currentUser || m.p2 === currentUser) ||
      allMatches[0];

    setRoomDrawerTournamentId(tournament.id);
    setSelectedMatchId(preferredMatchId || userMatch?.id || null);
  };

  const handleSaveRoomCode = (e) => {
    e.preventDefault();
    if (!matchKey || !isHostInActiveMatch) return;
    const clean = roomCodeDraft.trim().toUpperCase();
    if (!clean) return;

    setRoomCodesByMatch((prev) => ({ ...prev, [matchKey]: clean }));

    const opponent = activeMatch.p2 || t.oppRole;
    setChatsByMatch((prev) => ({
      ...prev,
      [matchKey]: [
        ...(prev[matchKey] || []),
        {
          id: `sys-${Date.now()}`,
          sender: "System",
          text:
            lang === "bn"
              ? `${currentUser} রুম আইডি "${clean}" সেট করেছেন (${opponent})-এর জন্য।`
              : `${currentUser} set Room ID "${clean}" for ${opponent}.`,
          time: lang === "bn" ? "এইমাত্র" : "Just now",
        },
      ],
    }));
  };

  const handleCopyCode = (code) => {
    if (!code) return;
    navigator.clipboard?.writeText(code);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 1500);
  };

  const handleSendChat = (e) => {
    e.preventDefault();
    if (!matchKey || !chatInput.trim()) return;
    const text = chatInput.trim();
    setChatsByMatch((prev) => ({
      ...prev,
      [matchKey]: [
        ...(prev[matchKey] || []),
        {
          id: `msg-${Date.now()}`,
          sender: currentUser,
          text,
          time: lang === "bn" ? "এইমাত্র" : "Just now",
        },
      ],
    }));
    setChatInput("");
  };

  const openBracketPreview = (tournament, initialTab = "slots") => {
    setModalTab(initialTab);
    setBracketModal(tournament);
  };

  const handleSelectWinner = (matchId, winnerName) => {
    if (!liveBracketTournament || !winnerName) return;
    setBracketPicksByTournament((prev) => {
      const current = { ...(prev[liveBracketTournament.id] || {}) };
      if (current[matchId] === winnerName) {
        delete current[matchId];
      } else {
        current[matchId] = winnerName;
      }
      return {
        ...prev,
        [liveBracketTournament.id]: current,
      };
    });
  };

  const handleResetPicks = () => {
    if (!liveBracketTournament) return;
    setBracketPicksByTournament((prev) => ({
      ...prev,
      [liveBracketTournament.id]: {},
    }));
  };

  const openJoinModal = (tournament) => {
    setJoinedSuccess(null);
    setActiveModal(tournament);
  };

  const closeJoinModal = () => {
    setActiveModal(null);
    setJoinedSuccess(null);
  };

  const handleJoinTournament = (e) => {
    e.preventDefault();
    if (!activeModal) return;

    const cleanName = currentUser;
    const slotNumber = activeModal.joinedPlayers.length + 1;
    const isOddSlotHost = slotNumber % 2 === 1;

    setTournaments((prev) =>
      prev.map((item) => {
        if (item.id !== activeModal.id) return item;
        if (item.joinedPlayers.includes(cleanName)) {
          return { ...item, joined: true };
        }
        if (item.joinedPlayers.length >= item.participants) return item;
        return {
          ...item,
          joined: true,
          joinedPlayers: [...item.joinedPlayers, cleanName],
        };
      })
    );

    const pairedMatchIndex = Math.ceil(slotNumber / 2);
    const defaultMatchId = `r1-m${pairedMatchIndex}`;
    const existingRoomCode =
      roomCodesByMatch[`${activeModal.id}:${defaultMatchId}`] || "";

    setJoinedSuccess({
      tournamentId: activeModal.id,
      matchId: defaultMatchId,
      player: cleanName,
      slotNumber,
      isOddSlotHost,
      tournamentTitle: getText(activeModal.title),
      fee: selectedFee,
      roomCode: existingRoomCode,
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

        <div className="relative z-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Link
              href="/matches"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-400 hover:text-emerald-400 transition"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>{t.backToLobby}</span>
            </Link>

            <p className="mt-3 text-[11px] font-bold tracking-[0.14em] text-emerald-400 uppercase">
              {t.arenaTag}
            </p>

            <h1 className="mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
              {t.title}
            </h1>

            <p className="mt-1.5 text-xs sm:text-sm text-zinc-400 max-w-2xl">
              {t.subtitle}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-4 w-full lg:w-auto">
            <div className="w-full sm:w-44">
              <label className="block text-[11px] font-semibold tracking-wider text-zinc-400 uppercase mb-2">
                {t.activeTag}
              </label>
              <input
                type="text"
                value={playerTag}
                onChange={(e) => setPlayerTag(e.target.value)}
                placeholder="Player_A"
                className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-3 py-2 text-xs font-semibold text-white focus:border-emerald-500 focus:outline-none"
              />
            </div>

            <div className="w-full sm:w-auto">
              <span className="block text-[11px] font-semibold tracking-wider text-zinc-400 uppercase mb-2">
                {t.selectFee}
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
                      {fee} {t.currency}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 4, 8, 16 World Cup Cards */}
      <div className="grid gap-6 lg:grid-cols-3">
        {tournaments.map((item) => {
          const joinedCount = item.joinedPlayers.length;
          const spotsLeft = Math.max(0, item.participants - joinedCount);
          const totalPool = item.participants * selectedFee;
          const platformProfit = Math.round(totalPool * PLATFORM_FEE_RATE);
          const totalPrizePool = item.payoutShares.reduce(
            (sum, share) => sum + Math.round(totalPool * share),
            0
          );
          const isFull = joinedCount >= item.participants;
          const fillPercent = Math.round(
            (joinedCount / item.participants) * 100
          );
          const hasJoined =
            item.joined || item.joinedPlayers.includes(currentUser);

          const titleText = getText(item.title);
          const badgeText = getText(item.badge);
          const subtitleText = getText(item.subtitle);
          const stagesList = getArray(item.stages);
          const rankLabelsList = getArray(item.rankLabels);

          return (
            <div
              key={item.id}
              className="flex flex-col justify-between rounded-2xl border border-zinc-800/90 bg-[#0c0e0d] p-6 hover:border-emerald-500/35 transition"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="inline-flex items-center gap-1.5 rounded-md border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-1 text-[10px] font-bold tracking-wider text-emerald-400 uppercase">
                    <Crown className="h-3 w-3" />
                    {badgeText}
                  </span>
                  <span className="text-xs font-semibold text-amber-400">
                    {isFull ? t.full : `${spotsLeft} ${t.spotsLeft}`}
                  </span>
                </div>

                <div className="flex items-center justify-between text-[11px] text-zinc-400 mb-1.5">
                  <span>{t.bracketFilling}</span>
                  <span>
                    {joinedCount}/{item.participants} {t.joined}
                  </span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-zinc-900 mb-4">
                  <div
                    className="h-full rounded-full bg-emerald-500 transition-all duration-300"
                    style={{ width: `${fillPercent}%` }}
                  />
                </div>

                <h2 className="text-lg font-extrabold text-white">
                  {titleText}
                </h2>
                <p className="mt-1 text-xs text-zinc-400 leading-relaxed">
                  {subtitleText}
                </p>

                <div className="mt-4 flex flex-wrap items-center gap-1.5">
                  {stagesList.map((stage) => (
                    <span
                      key={stage}
                      className="rounded-md border border-zinc-800 bg-zinc-950 px-2.5 py-1 text-[11px] text-zinc-300"
                    >
                      {stage}
                    </span>
                  ))}
                </div>

                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => openBracketPreview(item, "slots")}
                    className="inline-flex items-center gap-1 rounded-md border border-zinc-800 bg-zinc-950 px-2.5 py-1.5 text-[11px] font-semibold text-zinc-300 hover:border-emerald-500/35 hover:text-emerald-400 transition"
                  >
                    <Eye className="h-3 w-3" />
                    <span>{t.slotsBtn}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => openBracketPreview(item, "bracket")}
                    className="inline-flex items-center gap-1 rounded-md border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1.5 text-[11px] font-semibold text-emerald-400 hover:bg-emerald-500/20 transition"
                  >
                    <GitBranch className="h-3 w-3" />
                    <span>{t.bracketBtn}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => openRoomDrawerForTournament(item)}
                    className="inline-flex items-center gap-1 rounded-md border border-cyan-500/30 bg-cyan-500/10 px-2.5 py-1.5 text-[11px] font-semibold text-cyan-300 hover:bg-cyan-500/20 transition"
                  >
                    <MessageSquare className="h-3 w-3" />
                    <span>{t.roomChatBtn}</span>
                  </button>
                </div>

                <div className="mt-5 rounded-xl border border-zinc-800/80 bg-zinc-950/90 p-3.5 space-y-2 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-zinc-400">
                      {t.totalEntry} ({item.participants} × {selectedFee}{" "}
                      {t.currency})
                    </span>
                    <span className="font-mono font-bold text-white">
                      {totalPool} {t.currency}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="inline-flex items-center gap-1 text-zinc-400">
                      <Percent className="h-3 w-3 text-amber-400" />
                      {t.platformFee}
                    </span>
                    <span className="font-mono font-semibold text-amber-400">
                      {platformProfit} {t.currency}
                    </span>
                  </div>
                  <div className="flex items-center justify-between border-t border-zinc-800/70 pt-2">
                    <span className="text-zinc-300 font-semibold">
                      {t.winnerPool}
                    </span>
                    <span className="font-mono text-sm font-extrabold text-emerald-400">
                      {totalPrizePool} {t.currency}
                    </span>
                  </div>
                </div>

                <div className="mt-4 space-y-1.5">
                  <p className="text-[11px] font-semibold tracking-wider text-zinc-400 uppercase">
                    {t.winnerPayouts} ({item.payoutShares.length})
                  </p>
                  <div className="rounded-xl border border-zinc-800/80 bg-zinc-950/60 p-3 space-y-1.5 text-xs">
                    {item.payoutShares.map((share, idx) => {
                      const prizeTk = Math.round(totalPool * share);
                      return (
                        <div
                          key={rankLabelsList[idx] || idx}
                          className="flex items-center justify-between"
                        >
                          <span className="text-zinc-300">
                            {rankLabelsList[idx]}
                          </span>
                          <span className="font-mono font-bold text-emerald-400">
                            {prizeTk} {t.currency}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-zinc-800/80 flex items-center justify-between gap-3">
                <div className="flex items-center gap-1.5 text-xs text-zinc-400">
                  <ShieldCheck className="h-4 w-4 text-emerald-400 shrink-0" />
                  <span>{t.escrowProtected}</span>
                </div>

                {hasJoined ? (
                  <button
                    type="button"
                    onClick={() => openRoomDrawerForTournament(item)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/40 bg-emerald-500/15 px-3.5 py-2 text-xs font-bold text-emerald-300 hover:bg-emerald-500 hover:text-zinc-950 transition"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    <span>{t.openRoomChat}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                ) : (
                  <button
                    type="button"
                    disabled={isFull}
                    onClick={() => openJoinModal(item)}
                    className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-bold transition ${
                      isFull
                        ? "bg-zinc-800 text-zinc-500 cursor-not-allowed"
                        : "bg-emerald-500 text-zinc-950 hover:bg-emerald-400"
                    }`}
                  >
                    {item.participants === 16 ? (
                      <Users className="h-3.5 w-3.5" />
                    ) : (
                      <Swords className="h-3.5 w-3.5" />
                    )}
                    <span>{isFull ? t.bracketFull : t.joinBracket}</span>
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Live Slots & Knockout Bracket Modal */}
      {liveBracketTournament && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm px-4">
          <div className="w-full max-w-4xl rounded-2xl border border-zinc-800 bg-zinc-900 p-6 max-h-[88vh] overflow-y-auto">
            <div className="flex items-start justify-between gap-3 mb-4">
              <div>
                <h3 className="text-lg font-bold text-white">
                  {getText(liveBracketTournament.title)} —{" "}
                  {liveBracketTournament.joinedPlayers.length}/
                  {liveBracketTournament.participants} {t.joined}
                </h3>
                <p className="text-xs text-zinc-400 mt-0.5">
                  {getText(liveBracketTournament.subtitle)}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setBracketModal(null)}
                aria-label="Close slots and bracket modal"
                className="rounded-lg border border-zinc-800 bg-zinc-950 p-1.5 text-zinc-400 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 mb-5 border-b border-zinc-800 pb-3">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setModalTab("slots")}
                  className={`rounded-lg px-3.5 py-1.5 text-xs font-bold transition ${
                    modalTab === "slots"
                      ? "bg-emerald-500 text-zinc-950"
                      : "border border-zinc-800 bg-zinc-950 text-zinc-300 hover:text-white"
                  }`}
                >
                  {t.slotsBtn} ({liveBracketTournament.joinedPlayers.length}/
                  {liveBracketTournament.participants})
                </button>
                <button
                  type="button"
                  onClick={() => setModalTab("bracket")}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-bold transition ${
                    modalTab === "bracket"
                      ? "bg-emerald-500 text-zinc-950"
                      : "border border-zinc-800 bg-zinc-950 text-zinc-300 hover:text-white"
                  }`}
                >
                  <GitBranch className="h-3.5 w-3.5" />
                  <span>{t.bracketBtn}</span>
                </button>
              </div>

              {modalTab === "bracket" && (
                <button
                  type="button"
                  onClick={handleResetPicks}
                  className="inline-flex items-center gap-1 rounded-lg border border-zinc-800 bg-zinc-950 px-2.5 py-1.5 text-[11px] font-semibold text-zinc-300 hover:border-zinc-700 hover:text-white transition"
                >
                  <RotateCcw className="h-3 w-3" />
                  <span>{t.resetPicks}</span>
                </button>
              )}
            </div>

            {modalTab === "slots" ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {Array.from({ length: liveBracketTournament.participants }).map(
                  (_, i) => {
                    const name = liveBracketTournament.joinedPlayers[i];
                    const isYou = name === currentUser;
                    const slotRole = i % 2 === 0 ? t.hostRole : t.oppRole;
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
                          #{i + 1} · {name || t.openSlot}
                        </span>
                        <span className="text-[10px] uppercase tracking-wider shrink-0 ml-2">
                          {name
                            ? `${isYou ? `${t.youTag} · ` : ""}${slotRole}`
                            : t.freeSlot}
                        </span>
                      </div>
                    );
                  }
                )}
              </div>
            ) : (
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-emerald-500/20 bg-emerald-950/25 px-4 py-2.5 text-xs text-zinc-300">
                  <span>{t.previewHint}</span>
                  {bracketTree.champion && (
                    <span className="inline-flex items-center gap-1.5 rounded-md bg-emerald-500/20 px-2.5 py-1 font-bold text-emerald-300">
                      <Crown className="h-3.5 w-3.5 text-emerald-400" />
                      {t.champion}: {bracketTree.champion}
                    </span>
                  )}
                </div>

                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                  {bracketTree.rounds.map((round) => (
                    <div
                      key={round.title}
                      className="rounded-xl border border-zinc-800 bg-zinc-950/80 p-3 space-y-2.5"
                    >
                      <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-400 border-b border-zinc-800/80 pb-1.5">
                        {round.title}
                      </p>

                      <div className="space-y-2.5">
                        {round.matches.map((m) => (
                          <div
                            key={m.id}
                            className="rounded-lg border border-zinc-800/90 bg-[#0c0e0d] p-2.5 space-y-1.5"
                          >
                            <div className="flex items-center justify-between text-[10px] font-semibold text-zinc-500 uppercase">
                              <span>{m.label}</span>
                              <button
                                type="button"
                                onClick={() => {
                                  const target = liveBracketTournament;
                                  setBracketModal(null);
                                  openRoomDrawerForTournament(target, m.id);
                                }}
                                className="text-cyan-400 hover:underline"
                              >
                                {t.roomChatBtn}
                              </button>
                            </div>

                            {[m.p1, m.p2].map((playerName, pIdx) => {
                              const canPick = Boolean(playerName);
                              const isWinner =
                                Boolean(playerName) && m.winner === playerName;
                              return (
                                <button
                                  key={`${m.id}-p${pIdx}`}
                                  type="button"
                                  disabled={!canPick}
                                  onClick={() =>
                                    handleSelectWinner(m.id, playerName)
                                  }
                                  className={`flex w-full items-center justify-between rounded-md border px-2.5 py-1.5 text-left text-xs transition ${
                                    isWinner
                                      ? "border-emerald-500/60 bg-emerald-950/60 font-bold text-emerald-300"
                                      : canPick
                                        ? "border-zinc-800 bg-zinc-950 text-zinc-200 hover:border-emerald-500/35 hover:text-white"
                                        : "border-dashed border-zinc-800/70 bg-zinc-950/40 text-zinc-500 cursor-default"
                                  }`}
                                >
                                  <span className="truncate">
                                    {playerName || t.waitingSlot}
                                  </span>
                                  {isWinner && (
                                    <Check className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
                                  )}
                                </button>
                              );
                            })}
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-5 flex justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setBracketModal(null)}
                className="rounded-lg border border-zinc-800 px-4 py-2 text-xs font-medium text-zinc-300 hover:bg-zinc-800"
              >
                {t.close}
              </button>
              {!liveBracketTournament.joined &&
                liveBracketTournament.joinedPlayers.length <
                  liveBracketTournament.participants && (
                  <button
                    type="button"
                    onClick={() => {
                      const target = liveBracketTournament;
                      setBracketModal(null);
                      openJoinModal(target);
                    }}
                    className="rounded-lg bg-emerald-500 px-4 py-2 text-xs font-bold text-zinc-950 hover:bg-emerald-400"
                  >
                    {t.claimSlot} ({selectedFee} {t.currency})
                  </button>
                )}
            </div>
          </div>
        </div>
      )}

      {/* Two-Step Join Modal */}
      {activeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm px-4">
          <div className="w-full max-w-md rounded-2xl border border-zinc-800 bg-zinc-900 p-6 shadow-2xl">
            {!joinedSuccess ? (
              <>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-lg font-bold text-white">
                      {getText(activeModal.title)}
                    </h3>
                    <p className="mt-1 text-xs text-zinc-400">
                      {t.selectFee}:{" "}
                      <span className="font-bold text-emerald-400">
                        {selectedFee} {t.currency}
                      </span>{" "}
                      ·{" "}
                      <span className="font-bold text-white">
                        {activeModal.participants -
                          activeModal.joinedPlayers.length}{" "}
                        {t.spotsLeft}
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
                      {t.yourName}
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
                      {(activeModal.joinedPlayers.length + 1) % 2 === 1
                        ? lang === "bn"
                          ? "আপনি বিজোড় স্লট (রুম হোস্ট) পাবেন এবং রুম আইডি তৈরি করে শেয়ার করবেন।"
                          : "You will get an odd slot (Room Host) to create & share the Room ID."
                        : lang === "bn"
                          ? "আপনি জোড় স্লট পাবেন এবং আপনার ম্যাচ হোস্টের দেওয়া রুম আইডি সাথে সাথে পাবেন।"
                          : "You will get an even slot and receive the Room ID set by your match host."}
                    </span>
                  </div>

                  <div className="flex justify-end gap-2.5 pt-2">
                    <button
                      type="button"
                      onClick={closeJoinModal}
                      className="rounded-lg border border-zinc-800 px-4 py-2 text-xs font-medium text-zinc-300 hover:bg-zinc-800 transition"
                    >
                      {t.cancel}
                    </button>
                    <button
                      type="submit"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500 px-4 py-2 text-xs font-bold text-zinc-950 hover:bg-emerald-400 transition"
                    >
                      <Trophy className="h-3.5 w-3.5" />
                      <span>
                        {lang === "bn"
                          ? `${selectedFee} টাকা লক ও জয়েন`
                          : `Lock ${selectedFee} Tk & Join`}
                      </span>
                    </button>
                  </div>
                </form>
              </>
            ) : (
              <div className="text-center space-y-4">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-emerald-500/35 bg-emerald-500/15 text-emerald-400">
                  <CheckCircle2 className="h-6 w-6" />
                </div>

                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-400">
                    Slot #{joinedSuccess.slotNumber} ·{" "}
                    {joinedSuccess.isOddSlotHost ? t.hostRole : t.oppRole}
                  </p>
                  <h3 className="mt-1 text-lg font-extrabold text-white">
                    {joinedSuccess.player}
                  </h3>
                  <p className="mt-1 text-xs text-zinc-400">
                    {joinedSuccess.isOddSlotHost
                      ? lang === "bn"
                        ? "ম্যাচ রুমে গিয়ে eFootball রুম আইডি তৈরি ও সাবমিট করুন।"
                        : "Go to your Match Room to create & submit the eFootball Room ID."
                      : joinedSuccess.roomCode
                        ? `Room ID: ${joinedSuccess.roomCode}`
                        : lang === "bn"
                          ? "হোস্ট রুম আইডি দেওয়ার জন্য অপেক্ষা করুন।"
                          : "Waiting for your match host to set the Room ID."}
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
                  <button
                    type="button"
                    onClick={closeJoinModal}
                    className="w-full sm:w-auto rounded-xl border border-zinc-800 px-4 py-2.5 text-xs font-semibold text-zinc-300 hover:bg-zinc-800 transition"
                  >
                    {t.stayHere}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const tId = joinedSuccess.tournamentId;
                      const mId = joinedSuccess.matchId;
                      closeJoinModal();
                      setRoomDrawerTournamentId(tId);
                      setSelectedMatchId(mId);
                    }}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-500 px-4 py-2.5 text-xs font-extrabold text-zinc-950 hover:bg-emerald-400 transition"
                  >
                    <MessageSquare className="h-4 w-4" />
                    <span>{t.openRoomChat}</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Match Room ID & Private Opponent Chat Modal */}
      {roomDrawerTournament && activeMatch && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm px-4">
          <div className="w-full max-w-2xl rounded-2xl border border-zinc-800 bg-[#0c0e0d] p-5 sm:p-6 shadow-2xl max-h-[90vh] overflow-y-auto space-y-5">
            <div className="flex items-start justify-between gap-3 border-b border-zinc-800 pb-4">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-cyan-400">
                  {getText(roomDrawerTournament.title)} · {activeMatch.roundTitle}
                </p>
                <h3 className="mt-1 text-lg font-extrabold text-white">
                  {activeMatch.p1 || t.roomHostBadge} vs{" "}
                  {activeMatch.p2 || t.oppRole}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setRoomDrawerTournamentId(null)}
                aria-label="Close room and chat modal"
                className="rounded-lg border border-zinc-800 bg-zinc-950 p-1.5 text-zinc-400 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {drawerMatches.length > 1 && (
              <div className="flex flex-wrap gap-1.5">
                {drawerMatches.map((m) => {
                  const selected = m.id === activeMatch.id;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setSelectedMatchId(m.id)}
                      className={`rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition ${
                        selected
                          ? "border-emerald-500/50 bg-emerald-950/60 text-emerald-300"
                          : "border-zinc-800 bg-zinc-950 text-zinc-400 hover:text-white"
                      }`}
                    >
                      {m.label}: {m.p1 || t.pendingBadge} vs{" "}
                      {m.p2 || t.pendingBadge}
                    </button>
                  );
                })}
              </div>
            )}

            <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-4 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-400">
                  <KeyRound className="h-3.5 w-3.5" />
                  <span>eFootball™ Room ID</span>
                </span>
                <span className="text-[11px] text-zinc-400">
                  {t.roomHostBadge}: {activeMatch.p1 || t.pendingBadge}
                </span>
              </div>

              {isHostInActiveMatch ? (
                <form
                  onSubmit={handleSaveRoomCode}
                  className="flex flex-col sm:flex-row gap-2"
                >
                  <input
                    type="text"
                    value={roomCodeDraft}
                    onChange={(e) => setRoomCodeDraft(e.target.value)}
                    placeholder={t.roomCodePlaceholder}
                    className="flex-1 rounded-xl border border-zinc-800 bg-[#0c0e0d] px-3.5 py-2 text-xs font-mono font-bold tracking-wider text-emerald-400 focus:border-emerald-500 focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="rounded-xl bg-emerald-500 px-4 py-2 text-xs font-bold text-zinc-950 hover:bg-emerald-400 transition shrink-0"
                  >
                    {t.saveRoomId}
                  </button>
                </form>
              ) : (
                <div className="flex items-center justify-between gap-3 rounded-xl border border-zinc-800 bg-[#0c0e0d] px-3.5 py-2.5">
                  {roomCodesByMatch[matchKey] ? (
                    <>
                      <span className="font-mono text-sm font-bold tracking-wider text-emerald-400">
                        {roomCodesByMatch[matchKey]}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          handleCopyCode(roomCodesByMatch[matchKey])
                        }
                        className="inline-flex items-center gap-1 rounded-lg border border-zinc-700 bg-zinc-900 px-2.5 py-1 text-xs font-semibold text-zinc-200 hover:border-emerald-500/40 hover:text-emerald-400"
                      >
                        {copiedCode ? (
                          <Check className="h-3.5 w-3.5 text-emerald-400" />
                        ) : (
                          <Copy className="h-3.5 w-3.5" />
                        )}
                        <span>{copiedCode ? t.copied : t.copy}</span>
                      </button>
                    </>
                  ) : (
                    <span className="text-xs text-amber-400">
                      {lang === "bn"
                        ? `${activeMatch.p1 || t.roomHostBadge} রুম আইডি দেওয়ার জন্য অপেক্ষা করা হচ্ছে...`
                        : `Waiting for ${activeMatch.p1 || "Host"} to create & submit the Room ID...`}
                    </span>
                  )}
                </div>
              )}
            </div>

            <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-cyan-300">
                  <MessageSquare className="h-3.5 w-3.5" />
                  <span>{t.privateChat}</span>
                </span>
                <span className="text-[11px] text-zinc-500">
                  {activeMatch.p1 || "P1"} &amp; {activeMatch.p2 || "P2"}
                </span>
              </div>

              <div className="h-44 overflow-y-auto rounded-xl border border-zinc-800/80 bg-[#0c0e0d] p-3 space-y-2">
                {(chatsByMatch[matchKey] || []).length === 0 ? (
                  <p className="text-xs text-zinc-500 text-center py-10">
                    {t.noMessages}
                  </p>
                ) : (
                  (chatsByMatch[matchKey] || []).map((msg) => {
                    const isMine = msg.sender === currentUser;
                    return (
                      <div
                        key={msg.id}
                        className={`flex flex-col rounded-lg px-3 py-2 text-xs ${
                          msg.sender === "System"
                            ? "bg-emerald-950/35 border border-emerald-500/20 text-emerald-300"
                            : isMine
                              ? "bg-cyan-950/40 border border-cyan-500/25 text-cyan-100 ml-6"
                              : "bg-zinc-900 border border-zinc-800 text-zinc-200 mr-6"
                        }`}
                      >
                        <div className="flex items-center justify-between text-[10px] opacity-75 mb-0.5">
                          <span className="font-bold">{msg.sender}</span>
                          <span>{msg.time}</span>
                        </div>
                        <p>{msg.text}</p>
                      </div>
                    );
                  })
                )}
              </div>

              {isParticipantInActiveMatch ? (
                <form onSubmit={handleSendChat} className="flex gap-2">
                  <input
                    type="text"
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    placeholder={t.typeMessage}
                    className="flex-1 rounded-xl border border-zinc-800 bg-[#0c0e0d] px-3.5 py-2 text-xs text-white focus:border-cyan-400 focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="inline-flex items-center gap-1 rounded-xl bg-cyan-400 px-3.5 py-2 text-xs font-bold text-zinc-950 hover:bg-cyan-300 transition shrink-0"
                  >
                    <Send className="h-3.5 w-3.5" />
                    <span>{t.send}</span>
                  </button>
                </form>
              ) : (
                <p className="text-[11px] text-zinc-500">
                  {t.switchTagHint}{" "}
                  <span className="text-zinc-300 font-semibold">
                    {activeMatch.p1}
                  </span>{" "}
                  {t.toTestChat}{" "}
                  <span className="text-zinc-300 font-semibold">
                    {activeMatch.p2}
                  </span>{" "}
                  {t.testChatEnd}
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}