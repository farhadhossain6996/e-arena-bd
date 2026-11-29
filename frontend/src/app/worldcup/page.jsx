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
  Play,
  Radio,
  Sparkles,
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
    activeRoomId: "ACTIVE ROOM ID",
    syncedReady: "SYNCED · READY IN eFOOTBALL",
    copyRoomId: "Copy ID",
    saveAndStart: "Save & Start",
    startGameBtn: "Start Game",
    gameStartedBtn: "Signal Sent",
    matchLiveTag: "SIGNAL SENT · GAME STARTED",
    forOpponentLabel: "OPPONENT",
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
    roomCodePlaceholder: "e.g. EFB-482910",
    roomCodeHint:
      "Enter Room ID & click Save & Start — or tap Start Game below to send an instant chat signal.",
    waitingHostRoom: "Waiting for host to create & submit the Room ID...",
    noMessages: "No messages yet. Host will share Room ID & start alert here.",
    typeMessage: "Type a message to your opponent...",
    quickReplyOpp: ["Joining Room Now!", "Got Room ID!", "Ready to play!"],
    switchTagHint: "Switch your Active Player Tag at the top to",
    toTestChat: "or",
    testChatEnd: "to test sending messages in this match.",
    lockedAndJoined: "Slot Locked & Joined!",
    goToRoomChat: "Go to Room & Chat",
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
    activeRoomId: "অ্যাক্টিভ রুম আইডি",
    syncedReady: "সিঙ্কড · eFOOTBALL-এ যুক্ত হোন",
    copyRoomId: "আইডি কপি",
    saveAndStart: "সেভ ও শুরু করুন",
    startGameBtn: "Start Game",
    gameStartedBtn: "সিগন্যাল গেছে",
    matchLiveTag: "সিগন্যাল পাঠানো হয়েছে · গেম শুরু",
    forOpponentLabel: "প্রতিপক্ষ",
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
    roomCodePlaceholder: "যেমন: EFB-482910",
    roomCodeHint:
      "রুম আইডি লিখে Save & Start চাপুন—অথবা নিচে Start Game চাপলে চ্যাটে সাথে সাথে সিগন্যাল যাবে।",
    waitingHostRoom: "হোস্ট রুম আইডি তৈরি ও জমা দেওয়ার অপেক্ষায়...",
    noMessages: "এখনো কোনো মেসেজ নেই। হোস্ট রুম আইডি দিলে এখানে অ্যালার্ট আসবে।",
    typeMessage: "প্রতিপক্ষকে মেসেজ লিখুন...",
    quickReplyOpp: ["রুমে ঢুকছি!", "কোড পেয়েছি!", "আমি রেডি!"],
    switchTagHint: "এই ম্যাচে মেসেজ পাঠাতে উপরে Active Player Tag বদলে",
    toTestChat: "বা",
    testChatEnd: "দিন।",
    lockedAndJoined: "স্লট লক ও জয়েন সম্পন্ন!",
    goToRoomChat: "রুম ও চ্যাটে যান",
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
  const [hostOverride, setHostOverride] = useState(false);
  const [startedMatches, setStartedMatches] = useState({});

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
    setHostOverride(false);
  }, [matchKey, roomCodesByMatch]);

  const isHostInActiveMatch = useMemo(() => {
    if (!activeMatch) return false;
    return activeMatch.p1 === currentUser || hostOverride;
  }, [activeMatch, currentUser, hostOverride]);

  const isParticipantInActiveMatch = useMemo(() => {
    if (!activeMatch) return false;
    return (
      activeMatch.p1 === currentUser ||
      activeMatch.p2 === currentUser ||
      hostOverride
    );
  }, [activeMatch, currentUser, hostOverride]);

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

  const pushStartSignalToChat = (customCode = "") => {
    if (!matchKey) return;
    const initiator = hostOverride
      ? activeMatch?.p1 || currentUser
      : currentUser;
    const secondPlayer =
      initiator === activeMatch?.p1
        ? activeMatch?.p2 || t.oppRole
        : activeMatch?.p1 || t.oppRole;
    const activeCode = (customCode || roomCodesByMatch[matchKey] || "")
      .trim()
      .toUpperCase();

    const alertText =
      lang === "bn"
        ? activeCode
          ? `${initiator} গেম শুরু করার সিগন্যাল পাঠিয়েছেন! রুম কোড: ${activeCode} — ${secondPlayer}, এখনই রুমে জয়েন করুন।`
          : `${initiator} গেম শুরু করার সিগন্যাল পাঠিয়েছেন! ${secondPlayer}, এখনই ম্যাচের জন্য রেডি হোন।`
        : activeCode
          ? `${initiator} sent a Start Game signal! Room ID: ${activeCode} — ${secondPlayer}, join the room now!`
          : `${initiator} sent a Start Game signal! ${secondPlayer}, get ready for the match now!`;

    setStartedMatches((prev) => ({ ...prev, [matchKey]: true }));
    setChatsByMatch((prev) => ({
      ...prev,
      [matchKey]: [
        ...(prev[matchKey] || []),
        {
          id: `kickoff-${Date.now()}`,
          sender: "System",
          type: "kickoff",
          roomCode: activeCode,
          opponentName: secondPlayer,
          text: alertText,
          time: lang === "bn" ? "এইমাত্র" : "Just now",
        },
      ],
    }));
  };

  const handleSaveAndStart = (e) => {
    e.preventDefault();
    if (!matchKey || !isHostInActiveMatch) return;
    const rawCode =
      roomCodeDraft.trim() || (roomCodesByMatch[matchKey] || "").trim();
    const clean = rawCode.toUpperCase();
    if (!clean) return;

    setRoomCodesByMatch((prev) => ({ ...prev, [matchKey]: clean }));
    setRoomCodeDraft(clean);
    pushStartSignalToChat(clean);
  };

  const handleCopyCode = (code) => {
    if (!code) return;
    navigator.clipboard?.writeText(code);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 1500);
  };

  const appendChatText = (rawText) => {
    if (!matchKey) return;
    const text = rawText.trim();
    if (!text) return;
    const senderName = hostOverride
      ? activeMatch?.p1 || currentUser
      : currentUser;
    setChatsByMatch((prev) => ({
      ...prev,
      [matchKey]: [
        ...(prev[matchKey] || []),
        {
          id: `msg-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          sender: senderName,
          text,
          time: lang === "bn" ? "এইমাত্র" : "Just now",
        },
      ],
    }));
  };

  const handleSendChat = (e) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    appendChatText(chatInput);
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

  const savedRoomCode = matchKey ? roomCodesByMatch[matchKey] || "" : "";
  const isMatchStarted = matchKey ? Boolean(startedMatches[matchKey]) : false;
  const effectiveCodeForDisplay = (
    isHostInActiveMatch ? roomCodeDraft || savedRoomCode : savedRoomCode
  )
    .trim()
    .toUpperCase();
  const activeMessages = matchKey ? chatsByMatch[matchKey] || [] : [];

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
                    className="inline-flex items-center gap-1 rounded-md border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1.5 text-[11px] font-semibold text-emerald-300 hover:bg-emerald-500/20 transition"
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
                      : "bg-zinc-950 text-zinc-300 hover:text-white"
                  }`}
                >
                  {t.slotsBtn} ({liveBracketTournament.joinedPlayers.length}/
                  {liveBracketTournament.participants})
                </button>
                <button
                  type="button"
                  onClick={() => setModalTab("bracket")}
                  className={`rounded-lg px-3.5 py-1.5 text-xs font-bold transition ${
                    modalTab === "bracket"
                      ? "bg-emerald-500 text-zinc-950"
                      : "bg-zinc-950 text-zinc-300 hover:text-white"
                  }`}
                >
                  {t.bracketBtn}
                </button>
              </div>

              {modalTab === "bracket" && (
                <button
                  type="button"
                  onClick={handleResetPicks}
                  className="inline-flex items-center gap-1 rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-1.5 text-xs font-semibold text-zinc-300 hover:text-white"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>{t.resetPicks}</span>
                </button>
              )}
            </div>

            {modalTab === "slots" ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {Array.from(
                  { length: liveBracketTournament.participants },
                  (_, idx) => {
                    const playerName = liveBracketTournament.joinedPlayers[idx];
                    const isYou = playerName === currentUser;
                    const isHostSlot = idx % 2 === 0;
                    return (
                      <div
                        key={idx}
                        className={`flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-xs ${
                          playerName
                            ? isYou
                              ? "border-emerald-500/40 bg-emerald-950/30 text-white"
                              : "border-zinc-800 bg-zinc-950 text-zinc-200"
                            : "border-dashed border-zinc-800 bg-zinc-950/40 text-zinc-500"
                        }`}
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          <span className="font-mono text-[11px] text-zinc-500">
                            #{idx + 1}
                          </span>
                          <span className="font-semibold truncate">
                            {playerName || t.openSlot}
                          </span>
                          {isHostSlot && (
                            <span className="rounded bg-emerald-500/15 px-1.5 py-0.5 text-[10px] font-bold text-emerald-300">
                              {t.roomHostBadge}
                            </span>
                          )}
                        </div>
                        {playerName ? (
                          <span
                            className={`text-[11px] font-bold ${
                              isYou ? "text-emerald-400" : "text-zinc-400"
                            }`}
                          >
                            {isYou ? t.youTag : t.joined}
                          </span>
                        ) : (
                          <span className="text-[11px]">{t.freeSlot}</span>
                        )}
                      </div>
                    );
                  }
                )}
              </div>
            ) : (
              <div className="space-y-4">
                <p className="text-xs text-zinc-400">{t.previewHint}</p>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {bracketTree.rounds.map((round) => (
                    <div
                      key={round.roundNumber}
                      className="rounded-xl border border-zinc-800 bg-zinc-950/80 p-3.5 space-y-3"
                    >
                      <div className="flex items-center justify-between border-b border-zinc-800/80 pb-2">
                        <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-400">
                          {round.title}
                        </span>
                        <span className="text-[11px] text-zinc-500">
                          R{round.roundNumber}
                        </span>
                      </div>

                      <div className="space-y-2.5">
                        {round.matches.map((m) => (
                          <div
                            key={m.id}
                            className="rounded-lg border border-zinc-800/90 bg-zinc-900/70 p-2.5 space-y-1.5"
                          >
                            <div className="flex items-center justify-between gap-1 text-[10px] text-zinc-400">
                              <span>{m.label}</span>
                              {(m.p1 || m.p2) && (
                                <button
                                  type="button"
                                  onClick={() => {
                                    const tObj = liveBracketTournament;
                                    setBracketModal(null);
                                    openRoomDrawerForTournament(tObj, m.id);
                                  }}
                                  className="text-emerald-400 hover:underline font-semibold"
                                >
                                  {t.roomChatBtn} →
                                </button>
                              )}
                            </div>

                            {[m.p1, m.p2].map((p, pIdx) => {
                              const isWinner = p && m.winner === p;
                              return (
                                <button
                                  key={`${m.id}-p${pIdx}`}
                                  type="button"
                                  disabled={!p}
                                  onClick={() => handleSelectWinner(m.id, p)}
                                  className={`w-full flex items-center justify-between rounded-md px-2.5 py-1.5 text-xs font-semibold transition ${
                                    !p
                                      ? "bg-zinc-950/60 text-zinc-600 cursor-not-allowed"
                                      : isWinner
                                        ? "bg-emerald-500/20 border border-emerald-500/40 text-emerald-300"
                                        : "bg-zinc-950 text-zinc-200 hover:border-zinc-700 border border-transparent"
                                  }`}
                                >
                                  <span className="truncate">
                                    {p || t.waitingSlot}
                                  </span>
                                  {isWinner && (
                                    <Trophy className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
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

                {bracketTree.champion && (
                  <div className="flex items-center justify-between rounded-xl border border-emerald-500/40 bg-emerald-950/35 px-4 py-3">
                    <div className="flex items-center gap-2.5">
                      <Crown className="h-5 w-5 text-amber-400" />
                      <div>
                        <p className="text-[11px] uppercase tracking-wider text-emerald-300 font-bold">
                          {t.champion}
                        </p>
                        <p className="text-sm font-extrabold text-white">
                          {bracketTree.champion}
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setBracketModal(null)}
                className="rounded-lg bg-emerald-500 px-4 py-2 text-xs font-bold text-zinc-950 hover:bg-emerald-400"
              >
                {t.close}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Join Tournament Modal */}
      {activeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm px-4">
          <div className="w-full max-w-md rounded-2xl border border-zinc-800 bg-zinc-900 p-6">
            <div className="flex items-start justify-between gap-3 mb-4">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400">
                  {getText(activeModal.badge)}
                </span>
                <h3 className="text-lg font-bold text-white mt-0.5">
                  {getText(activeModal.title)}
                </h3>
              </div>
              <button
                type="button"
                onClick={closeJoinModal}
                aria-label="Close join tournament modal"
                className="rounded-lg border border-zinc-800 bg-zinc-950 p-1.5 text-zinc-400 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {joinedSuccess ? (
              <div className="space-y-4">
                <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-xs text-emerald-200 space-y-1.5">
                  <p className="font-bold text-emerald-300 text-sm">
                    {t.lockedAndJoined}
                  </p>
                  <p>
                    {t.youTag}: <strong>{joinedSuccess.player}</strong> (#
                    {joinedSuccess.slotNumber})
                  </p>
                  <p>
                    {t.selectFee}:{" "}
                    <strong>
                      {joinedSuccess.fee} {t.currency}
                    </strong>
                  </p>
                </div>

                <div className="flex items-center justify-end gap-2.5">
                  <button
                    type="button"
                    onClick={closeJoinModal}
                    className="rounded-lg border border-zinc-700 px-4 py-2 text-xs font-semibold text-zinc-300 hover:text-white"
                  >
                    {t.stayHere}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const tId = joinedSuccess.tournamentId;
                      const mId = joinedSuccess.matchId;
                      closeJoinModal();
                      const found = tournaments.find((x) => x.id === tId);
                      if (found) openRoomDrawerForTournament(found, mId);
                    }}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500 px-4 py-2 text-xs font-bold text-zinc-950 hover:bg-emerald-400"
                  >
                    <MessageSquare className="h-3.5 w-3.5" />
                    <span>{t.goToRoomChat}</span>
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleJoinTournament} className="space-y-4">
                <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-3.5 text-xs space-y-1.5">
                  <div className="flex justify-between">
                    <span className="text-zinc-400">{t.openSlot}</span>
                    <span className="font-semibold text-emerald-400">
                      #{activeModal.joinedPlayers.length + 1} /{" "}
                      {activeModal.participants}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-zinc-400">{t.selectFee}</span>
                    <span className="font-mono font-bold text-white">
                      {selectedFee} {t.currency}
                    </span>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                    {t.yourName}
                  </label>
                  <input
                    type="text"
                    required
                    value={playerTag}
                    onChange={(e) => setPlayerTag(e.target.value)}
                    className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-3.5 py-2.5 text-sm text-white focus:border-emerald-500 focus:outline-none"
                  />
                </div>

                <div className="flex items-center justify-end gap-2.5 pt-2">
                  <button
                    type="button"
                    onClick={closeJoinModal}
                    className="rounded-lg border border-zinc-700 px-4 py-2 text-xs font-semibold text-zinc-300 hover:text-white"
                  >
                    {t.cancel}
                  </button>
                  <button
                    type="submit"
                    className="rounded-lg bg-emerald-500 px-4 py-2 text-xs font-bold text-zinc-950 hover:bg-emerald-400"
                  >
                    {t.claimSlot}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* Private Match Room & Chat Modal */}
      {roomDrawerTournament && activeMatch && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm px-4">
          <div className="w-full max-w-2xl rounded-2xl border border-emerald-500/30 bg-[#0b0e0d] p-5 sm:p-6 max-h-[90vh] overflow-y-auto space-y-4 shadow-[0_0_40px_rgba(16,185,129,0.12)]">
            {/* Clean Header */}
            <div className="flex items-start justify-between gap-3 border-b border-zinc-800/90 pb-3.5">
              <div>
                <p className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-400">
                  {getText(roomDrawerTournament.title)} ·{" "}
                  {activeMatch.roundTitle}
                </p>
                <h3 className="text-lg sm:text-xl font-extrabold text-white mt-0.5">
                  {activeMatch.p1 || t.pendingBadge}{" "}
                  <span className="text-xs font-bold text-emerald-400 mx-1">
                    vs
                  </span>{" "}
                  {activeMatch.p2 || t.pendingBadge}
                </h3>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {activeMatch.p1 && (
                  <button
                    type="button"
                    onClick={() => setHostOverride((prev) => !prev)}
                    className={`rounded-lg border px-2.5 py-1.5 text-[11px] font-bold transition ${
                      hostOverride
                        ? "border-emerald-400 bg-emerald-500 text-zinc-950"
                        : "border-emerald-500/35 bg-emerald-950/60 text-emerald-300 hover:bg-emerald-500/20"
                    }`}
                  >
                    {hostOverride
                      ? `${t.roomHostBadge}: ${activeMatch.p1}`
                      : `Act as ${activeMatch.p1}`}
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => setRoomDrawerTournamentId(null)}
                  aria-label="Close room chat"
                  className="rounded-lg border border-zinc-800 bg-zinc-950 p-1.5 text-zinc-400 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Match Selector Pills */}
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
                        ? "border-emerald-400 bg-emerald-500/15 text-emerald-300"
                        : "border-zinc-800 bg-zinc-950 text-zinc-400 hover:text-white"
                    }`}
                  >
                    {m.label}: {m.p1 || t.pendingBadge} vs{" "}
                    {m.p2 || t.pendingBadge}
                  </button>
                );
              })}
            </div>

            {/* ACTIVE ROOM ID + Save & Start Bar */}
            <div className="rounded-2xl border border-emerald-500/30 bg-gradient-to-b from-[#0d1914] to-zinc-950 p-4 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-emerald-400 text-xs font-extrabold uppercase tracking-wider">
                  <KeyRound className="h-3.5 w-3.5" />
                  <span>{t.activeRoomId}</span>
                </div>

                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-md border border-emerald-500/35 bg-emerald-950/75 px-2.5 py-0.5 text-[10px] font-bold text-emerald-300">
                    <Radio className="h-3 w-3 text-emerald-400" />
                    <span>{t.syncedReady}</span>
                  </span>
                  <span className="text-[11px] text-zinc-400">
                    :{" "}
                    <strong className="text-zinc-200">
                      {activeMatch.p1 || t.pendingBadge}
                    </strong>
                  </span>
                </div>
              </div>

              {isHostInActiveMatch ? (
                <>
                  <form
                    onSubmit={handleSaveAndStart}
                    className="grid grid-cols-1 sm:grid-cols-[1fr_auto_auto] gap-2"
                  >
                    <input
                      type="text"
                      value={roomCodeDraft}
                      onChange={(e) => setRoomCodeDraft(e.target.value)}
                      placeholder={t.roomCodePlaceholder}
                      className="min-w-0 w-full rounded-xl border border-zinc-800 bg-[#080a09] px-3.5 py-2.5 text-sm font-mono font-bold tracking-wider text-emerald-400 placeholder:font-sans placeholder:font-normal placeholder:tracking-normal placeholder:text-zinc-500 focus:border-emerald-500 focus:outline-none"
                    />

                    <button
                      type="button"
                      onClick={() => handleCopyCode(effectiveCodeForDisplay)}
                      className={`inline-flex items-center justify-center gap-1.5 rounded-xl border px-3 py-2.5 text-xs font-bold transition whitespace-nowrap ${
                        copiedCode
                          ? "border-emerald-400 bg-emerald-500/20 text-emerald-300"
                          : "border-zinc-700 bg-zinc-900 text-zinc-200 hover:border-emerald-500/40 hover:text-emerald-400"
                      }`}
                    >
                      {copiedCode ? (
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                      <span>{copiedCode ? t.copied : t.copyRoomId}</span>
                    </button>

                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-500 px-4 py-2.5 text-xs font-extrabold text-zinc-950 shadow-[0_0_18px_rgba(16,185,129,0.28)] hover:bg-emerald-400 transition whitespace-nowrap"
                    >
                      <Play className="h-3.5 w-3.5 fill-current" />
                      <span>{t.saveAndStart}</span>
                    </button>
                  </form>

                  <p className="text-[11px] text-zinc-400 flex items-center gap-1.5">
                    <Sparkles className="h-3 w-3 text-emerald-400 shrink-0" />
                    <span>{t.roomCodeHint}</span>
                  </p>
                </>
              ) : (
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 rounded-xl border border-zinc-800 bg-[#080a09] px-3.5 py-2.5">
                  {savedRoomCode ? (
                    <>
                      <span className="font-mono text-sm font-bold tracking-wider text-emerald-400">
                        {savedRoomCode}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleCopyCode(savedRoomCode)}
                        className="self-start sm:self-center inline-flex items-center gap-1.5 rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-1.5 text-xs font-bold text-zinc-200 hover:border-emerald-500/40 hover:text-emerald-400 transition"
                      >
                        {copiedCode ? (
                          <Check className="h-3.5 w-3.5 text-emerald-400" />
                        ) : (
                          <Copy className="h-3.5 w-3.5" />
                        )}
                        <span>{copiedCode ? t.copied : t.copyRoomId}</span>
                      </button>
                    </>
                  ) : (
                    <span className="text-xs text-amber-300">
                      {t.waitingHostRoom}
                    </span>
                  )}
                </div>
              )}
            </div>

            {/* Private Match Chat with Start Game Signal Button */}
            <div className="rounded-2xl border border-zinc-800/90 bg-zinc-950/90 p-4 space-y-3">
              <div className="flex items-center justify-between text-xs font-bold text-emerald-300">
                <span className="inline-flex items-center gap-1.5">
                  <MessageSquare className="h-3.5 w-3.5 text-emerald-400" />
                  <span>{t.privateChat}</span>
                </span>
                <span className="text-[11px] text-zinc-400 font-normal">
                  {activeMatch.p1 || t.pendingBadge} &{" "}
                  {activeMatch.p2 || t.pendingBadge}
                </span>
              </div>

              <div className="h-48 overflow-y-auto rounded-xl border border-zinc-800 bg-[#070908] p-3 space-y-2.5">
                {activeMessages.length === 0 ? (
                  <p className="text-xs text-zinc-500 text-center py-10">
                    {t.noMessages}
                  </p>
                ) : (
                  activeMessages.map((msg) => {
                    if (msg.sender === "System" && msg.type === "kickoff") {
                      return (
                        <div
                          key={msg.id}
                          className="rounded-xl border border-emerald-400/45 bg-gradient-to-r from-emerald-950/90 via-emerald-900/40 to-zinc-950 p-3 text-left shadow-[0_0_20px_rgba(16,185,129,0.14)]"
                        >
                          <div className="flex items-center justify-between gap-2 text-[10px] font-extrabold uppercase tracking-wider text-emerald-300 mb-1">
                            <span className="inline-flex items-center gap-1.5">
                              <Radio className="h-3.5 w-3.5 text-emerald-400 animate-pulse" />
                              <span>{t.matchLiveTag}</span>
                            </span>
                            <span className="text-zinc-400 font-normal">
                              {msg.time}
                            </span>
                          </div>
                          <p className="text-xs font-semibold text-white leading-relaxed">
                            {msg.text}
                          </p>
                          <div className="mt-2 flex flex-wrap items-center gap-2">
                            {msg.roomCode && (
                              <span className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/35 bg-zinc-950/95 px-2.5 py-1 font-mono text-xs font-extrabold text-emerald-400">
                                {msg.roomCode}
                              </span>
                            )}
                            {msg.opponentName && (
                              <span className="rounded-md bg-emerald-500/15 px-2 py-0.5 text-[10px] font-bold text-emerald-200">
                                {t.forOpponentLabel}: {msg.opponentName}
                              </span>
                            )}
                          </div>
                        </div>
                      );
                    }

                    if (msg.sender === "System") {
                      return (
                        <div
                          key={msg.id}
                          className="mx-auto max-w-[92%] rounded-full border border-emerald-500/25 bg-emerald-950/40 px-3 py-1 text-[11px] text-emerald-300 text-center"
                        >
                          {msg.text}
                        </div>
                      );
                    }

                    const activeSenderName = hostOverride
                      ? activeMatch.p1
                      : currentUser;
                    const isMine = msg.sender === activeSenderName;

                    return (
                      <div
                        key={msg.id}
                        className={`flex flex-col max-w-[82%] rounded-xl px-3 py-2 text-xs ${
                          isMine
                            ? "ml-auto bg-emerald-500/15 border border-emerald-500/30 text-emerald-100"
                            : "bg-zinc-900 border border-zinc-800 text-zinc-200"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 text-[10px] text-zinc-400 mb-0.5">
                          <span className="font-bold text-emerald-300">
                            {msg.sender}
                          </span>
                          <span>{msg.time}</span>
                        </div>
                        <p className="break-words">{msg.text}</p>
                      </div>
                    );
                  })
                )}
              </div>

              {isParticipantInActiveMatch ? (
                <>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap gap-1.5">
                      {t.quickReplyOpp.map((chip) => (
                        <button
                          key={chip}
                          type="button"
                          onClick={() => appendChatText(chip)}
                          className="rounded-full border border-emerald-500/25 bg-emerald-950/40 px-3 py-1 text-[11px] font-semibold text-emerald-200 hover:border-emerald-400/50 hover:bg-emerald-500/20 transition"
                        >
                          {chip}
                        </button>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => pushStartSignalToChat(effectiveCodeForDisplay)}
                      className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-[11px] font-extrabold transition ${
                        isMatchStarted
                          ? "border border-emerald-400/50 bg-emerald-950 text-emerald-300"
                          : "bg-emerald-500 text-zinc-950 shadow-[0_0_14px_rgba(16,185,129,0.28)] hover:bg-emerald-400"
                      }`}
                    >
                      <Play className="h-3 w-3 fill-current" />
                      <span>
                        {isMatchStarted ? t.gameStartedBtn : t.startGameBtn}
                      </span>
                    </button>
                  </div>

                  <form onSubmit={handleSendChat} className="flex gap-2">
                    <input
                      type="text"
                      value={chatInput}
                      onChange={(e) => setChatInput(e.target.value)}
                      placeholder={t.typeMessage}
                      className="min-w-0 flex-1 rounded-xl border border-zinc-800 bg-[#080a09] px-3.5 py-2 text-xs text-white focus:border-emerald-500 focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-500 px-4 py-2 text-xs font-extrabold text-zinc-950 hover:bg-emerald-400 transition shrink-0"
                    >
                      <Send className="h-3.5 w-3.5" />
                      <span>{t.send}</span>
                    </button>
                  </form>
                </>
              ) : (
                <p className="text-[11px] text-zinc-500">
                  {t.switchTagHint}{" "}
                  <strong className="text-zinc-300">
                    {activeMatch.p1 || "Player 1"}
                  </strong>{" "}
                  {t.toTestChat}{" "}
                  <strong className="text-zinc-300">
                    {activeMatch.p2 || "Player 2"}
                  </strong>{" "}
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