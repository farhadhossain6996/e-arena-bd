"use client";
import { useState, useEffect, useMemo, useRef } from "react";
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
  MessageSquare,
  Send,
  KeyRound,
  Percent,
  Sparkles,
  Plus,
  Minus,
  CornerDownRight,
  CornerUpLeft,
  Play,
  CheckCircle2,
  Radio,
} from "lucide-react";

const PLATFORM_FEE_RATE = 0.15;

const COPY = {
  en: {
    back: "Back",
    lobbyLink: "Match Lobby →",
    arenaTag: "LIVE ESCROW ARENA",
    title: "Match Room",
    subtitle:
      "1. Get or set room & chat · 2. Submit score & proof · 3. Claim rewards",
    steps: ["1. Room & Chat", "2. Score & Proof", "3. Claim Rewards"],
    worldCup: "World Cup",
    rewards: "Rewards",
    switchLabel: "Your Active Rooms (Click to switch)",
    lobbySetupTitle: "MATCH LOBBY & ROOM SETUP",
    youTag: "YOU",
    roomHost: "Room Host",
    hostPrefix: "Host",
    roomIdLabel: "ACTIVE ROOM ID",
    copyRoomId: "Copy Room ID",
    copied: "Copied",
    syncedBadge: "SYNCED · READY IN eFOOTBALL",
    roomPlaceholder: "Enter eFootball Room Code",
    saveCode: "Save Code",
    gameStartedBtn: "Game Started",
    matchLiveTag: "MATCH LIVE · GAME STARTED",
    codeBadgeLabel: "ROOM CODE",
    roomCodeBy: "Room Code by",
    waitingHost: "Waiting for host...",
    rulesLabel: "Match Rules",
    submitTitle: "Submit Final Score & Proof",
    submitDesc:
      "Enter final goals and attach a match result screenshot once the match ends.",
    liveOutcome: "Projected Outcome",
    drawOutcome: "Match Draw",
    winsOutcome: "Leads / Wins",
    screenshotAttached: "Screenshot attached",
    uploadPrompt: "Upload result screenshot (Optional in demo)",
    browse: "Browse",
    submitBtn: "Submit Match Result",
    acceptResultBtn: "Accept & Confirm",
    disputeProofBtn: "Dispute / Upload Proof",
    oppChatTitle: "Private Match Chat",
    liveChatBadge: "Live Room",
    quickReplies: ["Room ready!", "Joining in 1m", "GG well played!"],
    emptyChat: "Start chatting with your matched opponent here.",
    msgPlaceholder: "Type a message to opponent...",
    send: "Send",
    escrowTitle: "Escrow Vault Summary",
    mode: "Mode",
    entryStake: "Entry Stake",
    grossPool: "Gross Pool",
    platformFee: "Platform Fee (15%)",
    winnerPayout: "Winner Payout (85%)",
    escrowNote:
      "Funds stay locked in escrow until the match result is verified. Winners can claim payouts from the Rewards tab.",
    disputeTitle: "Need Match Help or Dispute?",
    report: "Report",
    close: "Close",
    disputePlaceholder: "Describe disconnect, wrong score, or room issue...",
    disputeBtn: "Hold Escrow & Flag Review",
    currency: "Tk",
    justNow: "Just now",
    systemSender: "System",
  },
  bn: {
    back: "পেছনে যান",
    lobbyLink: "ম্যাচ লবি →",
    arenaTag: "লাইভ এসক্রো এরিনা",
    title: "ম্যাচ রুম",
    subtitle:
      "১. রুম কোড নিন/দিন ও চ্যাট করুন · ২. স্কোর ও স্ক্রিনশট দিন · ৩. পুরস্কার নিন",
    steps: ["১. রুম ও চ্যাট", "২. স্কোর ও প্রমাণ", "৩. পুরস্কার নিন"],
    worldCup: "ওয়ার্ল্ড কাপ",
    rewards: "রিওয়ার্ডস",
    switchLabel: "আপনার অ্যাক্টিভ রুমসমূহ (সুইচ করতে ক্লিক করুন)",
    lobbySetupTitle: "ম্যাচ লবি ও রুম সেটআপ",
    youTag: "আপনি",
    roomHost: "রুম হোস্ট",
    hostPrefix: "হোস্ট",
    roomIdLabel: "অ্যাক্টিভ রুম আইডি",
    copyRoomId: "রুম আইডি কপি",
    copied: "কপি হয়েছে",
    syncedBadge: "সিঙ্কড · eFOOTBALL-এ যুক্ত হোন",
    roomPlaceholder: "eFootball রুম কোড লিখুন",
    saveCode: "কোড সেভ করুন",
    gameStartedBtn: "গেম শুরু হয়েছে",
    matchLiveTag: "ম্যাচ লাইভ · গেম শুরু হয়েছে",
    codeBadgeLabel: "রুম কোড",
    roomCodeBy: "রুম কোড দিয়েছেন",
    waitingHost: "হোস্টের কোডের অপেক্ষায়...",
    rulesLabel: "ম্যাচের নিয়মাবলি",
    submitTitle: "ফাইনাল স্কোর ও স্ক্রিনশট জমা দিন",
    submitDesc:
      "ম্যাচ শেষ হলে ফাইনাল গোল সংখ্যা লিখুন এবং ম্যাচ রেজাল্টের স্ক্রিনশট যুক্ত করুন।",
    liveOutcome: "সম্ভাব্য ফলাফল",
    drawOutcome: "ম্যাচ ড্র",
    winsOutcome: "এগিয়ে / বিজয়ী",
    screenshotAttached: "স্ক্রিনশট যুক্ত হয়েছে",
    uploadPrompt: "রেজাল্ট স্ক্রিনশট আপলোড করুন (ডেমোতে ঐচ্ছিক)",
    browse: "ফাইল বাছুন",
    submitBtn: "ম্যাচ রেজাল্ট জমা দিন",
    acceptResultBtn: "রেজাল্ট নিশ্চিত করুন",
    disputeProofBtn: "ডিসপিউট / প্রমাণ দিন",
    oppChatTitle: "প্রাইভেট ম্যাচ চ্যাট",
    liveChatBadge: "লাইভ রুম",
    quickReplies: ["রুম রেডি!", "১ মিনিটে ঢুকছি", "দারুণ খেলেছ!"],
    emptyChat: "আপনার প্রতিপক্ষের সাথে এখানে চ্যাট শুরু করুন।",
    msgPlaceholder: "প্রতিপক্ষকে মেসেজ লিখুন...",
    send: "পাঠান",
    escrowTitle: "এসক্রো ভল্ট সারসংক্ষেপ",
    mode: "মোড",
    entryStake: "এন্ট্রি ফি",
    grossPool: "মোট পুল",
    platformFee: "প্ল্যাটফর্ম ফি (১৫%)",
    winnerPayout: "বিজয়ীর প্রাইজ (৮৫%)",
    escrowNote:
      "ম্যাচ রেজাল্ট ভেরিফাই না হওয়া পর্যন্ত টাকা এসক্রোতে নিরাপদ থাকে। বিজয়ীরা রিওয়ার্ডস ট্যাব থেকে টাকা ক্লেইম করতে পারবেন।",
    disputeTitle: "ম্যাচে সমস্যা বা ডিসপিউট?",
    report: "রিপোর্ট",
    close: "বন্ধ",
    disputePlaceholder: "ডিসকানেক্ট, ভুল স্কোর বা রুম সমস্যার বিবরণ লিখুন...",
    disputeBtn: "এসক্রো হোল্ড ও রিভিউ পাঠান",
    currency: "টাকা",
    justNow: "এইমাত্র",
    systemSender: "সিস্টেম",
  },
};

const INITIAL_ACTIVE_MATCHES = [
  {
    id: "room-101",
    shortLabel: { en: "One vs One", bn: "ওয়ান ভার্সেস ওয়ান" },
    badgeText: { en: "One vs One Duel", bn: "১v১ ডুয়েল" },
    stageText: {
      en: "Single One vs One Match",
      bn: "সিঙ্গেল ১v১ ম্যাচ",
    },
    format: "1v1",
    game: "eFootball™ Mobile",
    playerA: "Player_A",
    playerB: "RakibFC",
    hostPlayer: "Player_A",
    stake: 50,
    pool: 100,
    roomCode: "EFB-482910",
    status: { en: "In Match", bn: "ম্যাচ চলছে" },
    rules: {
      en: [
        "10 min halves off",
        "Normal condition",
        "No extra time",
        "Screenshot proof",
      ],
      bn: [
        "১০ মিনিট হাফ অফ",
        "নরমাল কন্ডিশন",
        "এক্সট্রা টাইম নেই",
        "স্ক্রিনশট প্রমাণ",
      ],
    },
  },
  {
    id: "room-204",
    shortLabel: { en: "Two vs Two", bn: "টু ভার্সেস টু" },
    badgeText: { en: "Group vs Group", bn: "গ্রুপ বনাম গ্রুপ" },
    stageText: {
      en: "Two vs Two Squad Battle",
      bn: "২v২ স্কোয়াড ব্যাটেল",
    },
    format: "Group (2v2)",
    game: "eFootball™ Mobile",
    playerA: "Player_A Squad",
    playerB: "Dhaka Strikers",
    hostPlayer: "Dhaka Strikers",
    stake: 100,
    pool: 400,
    roomCode: "EFB-917304",
    status: { en: "Ready", bn: "প্রস্তুত" },
    rules: {
      en: [
        "2v2 Co-op / Squad",
        "Normal condition",
        "No extra time",
        "Screenshot proof",
      ],
      bn: [
        "২v২ কো-অপ / স্কোয়াড",
        "নরমাল কন্ডিশন",
        "এক্সট্রা টাইম নেই",
        "স্ক্রিনশট প্রমাণ",
      ],
    },
  },
  {
    id: "room-wc-4",
    shortLabel: { en: "World Cup", bn: "ওয়ার্ল্ড কাপ" },
    badgeText: { en: "4-Player World Cup", bn: "৪-প্লেয়ার ওয়ার্ল্ড কাপ" },
    stageText: {
      en: "Semifinal 1 (Winner advances to Final)",
      bn: "সেমিফাইনাল ১ (বিজয়ী ফাইনালে যাবে)",
    },
    format: "World Cup",
    game: "eFootball™ Mobile",
    playerA: "Player_A",
    playerB: "Tanvir07",
    hostPlayer: "Player_A",
    stake: 50,
    pool: 200,
    roomCode: "WCP-552190",
    status: { en: "Semifinal Live", bn: "সেমিফাইনাল লাইভ" },
    rules: {
      en: [
        "Semifinal → Final",
        "1st & 2nd Prize",
        "No extra time",
        "Screenshot proof",
      ],
      bn: [
        "সেমিফাইনাল → ফাইনাল",
        "১ম ও ২য় পুরস্কার",
        "এক্সট্রা টাইম নেই",
        "স্ক্রিনশট প্রমাণ",
      ],
    },
  },
];

const INITIAL_CHATS = {
  "room-101": [
    {
      id: "m-1",
      sender: "Player_A",
      text: "Room EFB-482910 is open. Ready for 10 min match?",
      time: "2m ago",
    },
    {
      id: "m-2",
      sender: "RakibFC",
      text: "Yes bro, joining in 1 minute.",
      time: "1m ago",
    },
  ],
  "room-204": [
    {
      id: "m-3",
      sender: "Dhaka Strikers",
      text: "Room code EFB-917304 set. Squads ready?",
      time: "5m ago",
    },
  ],
  "room-wc-4": [
    {
      id: "m-4",
      sender: "Player_A",
      text: "Good luck in Semifinal 1! Room WCP-552190 is active.",
      time: "Just now",
    },
  ],
};

export default function MatchRoomPage() {
  const router = useRouter();
  const [lang, setLang] = useState("en");
  const [currentUser] = useState("Player_A");
  const [rooms, setRooms] = useState(INITIAL_ACTIVE_MATCHES);
  const [selectedId, setSelectedId] = useState(INITIAL_ACTIVE_MATCHES[0].id);
  const [copied, setCopied] = useState(false);
  const chatScrollRef = useRef(null);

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

  const activeRoom = useMemo(
    () => rooms.find((r) => r.id === selectedId) || rooms[0],
    [rooms, selectedId]
  );

  const isHost = activeRoom.hostPlayer === currentUser;

  const [roomCodeInput, setRoomCodeInput] = useState(activeRoom.roomCode);
  const [myScore, setMyScore] = useState("");
  const [oppScore, setOppScore] = useState("");
  const [proofName, setProofName] = useState("");
  const [proofPreview, setProofPreview] = useState("");
  const [statusNotice, setStatusNotice] = useState("");
  const [disputeOpen, setDisputeOpen] = useState(false);
  const [disputeReason, setDisputeReason] = useState("");
  const [resultConfirmed, setResultConfirmed] = useState(false);

  const [chatsByRoom, setChatsByRoom] = useState(INITIAL_CHATS);
  const [chatInput, setChatInput] = useState("");
  const roomMessages = chatsByRoom[activeRoom.id] || [];

  useEffect(() => {
    if (chatScrollRef.current) {
      chatScrollRef.current.scrollTop = chatScrollRef.current.scrollHeight;
    }
  }, [roomMessages.length, activeRoom.id]);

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
    setResultConfirmed(false);
    clearProof();
    setStatusNotice("");
    setDisputeOpen(false);
    setChatInput("");
  };

  const handleCopyCode = () => {
    const codeToCopy = isHost ? roomCodeInput : activeRoom.roomCode;
    if (!codeToCopy) return;
    navigator.clipboard?.writeText(codeToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const pushGameStartedAlert = (codeToShare) => {
    const cleanCode = (codeToShare || activeRoom.roomCode || "")
      .trim()
      .toUpperCase();
    if (!cleanCode) return;

    const alertText =
      lang === "bn"
        ? `${currentUser} ম্যাচ শুরু করেছেন! এখনই eFootball-এ রুম কোড ${cleanCode} দিয়ে জয়েন করুন।`
        : `${currentUser} started the match! Join in eFootball now with Room Code ${cleanCode}.`;

    setChatsByRoom((prev) => ({
      ...prev,
      [activeRoom.id]: [
        ...(prev[activeRoom.id] || []),
        {
          id: `kickoff-${Date.now()}`,
          sender: "System",
          type: "kickoff",
          roomCode: cleanCode,
          text: alertText,
          time: t.justNow,
        },
      ],
    }));
  };

  const handleUpdateRoomCode = (e) => {
    e.preventDefault();
    if (!isHost) return;
    const clean = roomCodeInput.trim().toUpperCase();
    if (!clean) return;

    setRooms((prev) =>
      prev.map((r) =>
        r.id === activeRoom.id
          ? {
              ...r,
              roomCode: clean,
              status: { en: "In Match", bn: "ম্যাচ চলছে" },
            }
          : r
      )
    );
    setRoomCodeInput(clean);
    pushGameStartedAlert(clean);
    setStatusNotice(
      lang === "bn"
        ? `রুম কোড "${clean}" সেভ হয়েছে এবং গেম শুরু হওয়ার অ্যালার্ট প্রতিপক্ষের চ্যাটে পাঠানো হয়েছে।`
        : `Room code "${clean}" saved and game-started alert sent to opponent chat.`
    );
  };

  const handleGameStartedClick = () => {
    if (!isHost) return;
    const clean = (roomCodeInput || activeRoom.roomCode || "")
      .trim()
      .toUpperCase();
    if (!clean) return;

    setRooms((prev) =>
      prev.map((r) =>
        r.id === activeRoom.id
          ? {
              ...r,
              roomCode: clean,
              status: { en: "In Match", bn: "ম্যাচ চলছে" },
            }
          : r
      )
    );
    setRoomCodeInput(clean);
    pushGameStartedAlert(clean);
    setStatusNotice(
      lang === "bn"
        ? `"গেম শুরু হয়েছে" অ্যালার্ট চ্যাটে পাঠানো হয়েছে (${clean})।`
        : `"Game Started" alert sent to chat (${clean}).`
    );
  };

  const appendChatMessage = (text) => {
    const clean = text.trim();
    if (!clean) return;
    setChatsByRoom((prev) => ({
      ...prev,
      [activeRoom.id]: [
        ...(prev[activeRoom.id] || []),
        {
          id: `msg-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          sender: currentUser,
          text: clean,
          time: t.justNow,
        },
      ],
    }));
  };

  const handleSendChat = (e) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    appendChatMessage(chatInput);
    setChatInput("");
  };

  const adjustScore = (setter, currentVal, delta) => {
    const numeric = currentVal === "" ? 0 : Number(currentVal);
    const next = Math.max(0, Math.min(99, numeric + delta));
    setter(String(next));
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

    setResultConfirmed(true);
    setRooms((prev) =>
      prev.map((r) =>
        r.id === activeRoom.id
          ? {
              ...r,
              status: {
                en: `Submitted · ${a}-${b}`,
                bn: `জমা হয়েছে · ${a}-${b}`,
              },
            }
          : r
      )
    );
    setStatusNotice(
      lang === "bn"
        ? `রেজাল্ট রেকর্ড হয়েছে: ${outcome}। ভেরিফিকেশনের জন্য প্রস্তুত।`
        : `Result recorded: ${outcome}. Ready for verification.`
    );
  };

  const handleAcceptOutcome = () => {
    setResultConfirmed(true);
    setStatusNotice(
      lang === "bn"
        ? "ম্যাচ রেজাল্ট নিশ্চিত করা হয়েছে। রিওয়ার্ডস পেজ থেকে প্রাইজ ক্লেইম করতে পারবেন।"
        : "Match outcome confirmed. You can now claim rewards from the Rewards tab."
    );
  };

  const handleSendDispute = (e) => {
    e.preventDefault();
    if (!disputeReason.trim()) return;
    setRooms((prev) =>
      prev.map((r) =>
        r.id === activeRoom.id
          ? {
              ...r,
              status: { en: "Under Review", bn: "রিভিউ চলছে" },
            }
          : r
      )
    );
    setDisputeReason("");
    setDisputeOpen(false);
    setStatusNotice(
      lang === "bn"
        ? "রিভিউ রিকোয়েস্ট পাঠানো হয়েছে। এসক্রো নিরাপদে লক করা আছে।"
        : "Review request sent. Escrow remains safely locked."
    );
  };

  const renderFormatIcon = (format, isCurrent) => {
    const cls = `h-3.5 w-3.5 shrink-0 ${
      isCurrent ? "text-emerald-400" : "text-zinc-400"
    }`;
    if (format === "World Cup") return <Crown className={cls} />;
    if (format.includes("Group")) return <Users className={cls} />;
    return <Swords className={cls} />;
  };

  const platformFee = Math.round(activeRoom.pool * PLATFORM_FEE_RATE);
  const winnerNetPool = activeRoom.pool - platformFee;
  const activeRules = getArray(activeRoom.rules);

  const hasScores = myScore !== "" && oppScore !== "";
  const numA = Number(myScore);
  const numB = Number(oppScore);
  const liveOutcomeLabel = hasScores
    ? numA === numB
      ? `${t.drawOutcome} (${numA} - ${numB})`
      : numA > numB
        ? `${activeRoom.playerA} ${t.winsOutcome} (${numA} - ${numB})`
        : `${activeRoom.playerB} ${t.winsOutcome} (${numA} - ${numB})`
    : null;

  const isPlayerAYou = activeRoom.playerA.includes(currentUser);
  const isPlayerBYou = activeRoom.playerB.includes(currentUser);
  const displayedCode = (
    isHost ? roomCodeInput || activeRoom.roomCode : activeRoom.roomCode
  )
    .trim()
    .toUpperCase();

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
          <span>{t.back}</span>
        </button>

        <Link
          href="/matches"
          className="inline-flex items-center gap-1 rounded-lg border border-zinc-800/70 bg-zinc-950/70 px-3 py-1.5 text-xs font-semibold text-zinc-400 hover:border-emerald-500/35 hover:text-emerald-400 transition"
        >
          <span>{t.lobbyLink}</span>
        </Link>
      </div>

      {/* Hero Header Banner */}
      <div className="relative overflow-hidden rounded-2xl border border-emerald-500/25 bg-gradient-to-r from-[#0b1914] via-[#0c0e0d] to-[#0a0c0b] p-5 sm:p-6 mb-6">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-14 -top-14 h-52 w-72 rounded-full bg-emerald-500/15 blur-3xl"
        />

        <div className="relative z-10 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="min-w-0">
            <div className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-[0.14em] text-emerald-400 uppercase">
              <Sparkles className="h-3.5 w-3.5" />
              <span>{t.arenaTag}</span>
            </div>
            <h1 className="mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
              {t.title}
            </h1>
            <p className="mt-1 text-xs sm:text-sm text-zinc-400">
              {t.subtitle}
            </p>

            {/* Step Pills */}
            <div className="mt-3.5 flex flex-wrap items-center gap-2">
              {t.steps.map((step, index) => (
                <span
                  key={step}
                  className={`inline-flex items-center rounded-full border px-3 py-1 text-[11px] font-semibold ${
                    index === 0
                      ? "border-emerald-500/40 bg-emerald-500/15 text-emerald-300"
                      : "border-zinc-800 bg-zinc-950/80 text-zinc-400"
                  }`}
                >
                  {step}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 sm:gap-2.5 shrink-0">
            <Link
              href="/worldcup"
              className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-800 bg-zinc-950/90 px-3.5 py-2.5 text-xs sm:text-sm font-semibold text-zinc-200 hover:border-emerald-500/45 hover:text-emerald-400 transition whitespace-nowrap"
            >
              <Crown className="h-4 w-4 text-emerald-400 shrink-0" />
              <span>{t.worldCup}</span>
            </Link>

            <Link
              href="/rewards"
              className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-500 px-4 py-2.5 text-xs sm:text-sm font-extrabold text-zinc-950 shadow-[0_0_20px_rgba(16,185,129,0.25)] hover:bg-emerald-400 transition whitespace-nowrap"
            >
              <Trophy className="h-4 w-4 shrink-0" />
              <span>{t.rewards}</span>
              <ArrowRight className="h-4 w-4 shrink-0" />
            </Link>
          </div>
        </div>
      </div>

      {/* Active Match Switcher with Status Badge */}
      <div className="mb-6">
        <span className="block text-[11px] font-semibold tracking-wider text-zinc-500 uppercase mb-2">
          {t.switchLabel}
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
                    ? "border-emerald-500/55 bg-emerald-950/65 text-emerald-300 shadow-[0_0_16px_rgba(16,185,129,0.12)]"
                    : "border-zinc-800 bg-[#0c0e0d] text-zinc-300 hover:border-emerald-500/35 hover:text-white"
                }`}
              >
                {renderFormatIcon(r.format, isCurrent)}
                <span className="whitespace-nowrap">
                  {getText(r.shortLabel)}
                </span>
                <span
                  className={`rounded-md px-2 py-0.5 text-[10px] sm:text-[11px] font-medium whitespace-nowrap ${
                    isCurrent
                      ? "bg-emerald-500/20 text-emerald-300"
                      : "bg-zinc-950 text-zinc-400"
                  }`}
                >
                  {getText(r.status)}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {statusNotice && (
        <div className="mb-6 flex items-center justify-between gap-3 rounded-xl border border-emerald-500/40 bg-emerald-950/55 px-4 py-3 text-xs sm:text-sm text-emerald-200">
          <span>{statusNotice}</span>
          <button
            type="button"
            onClick={() => setStatusNotice("")}
            aria-label="Dismiss notice"
            className="text-emerald-300/75 hover:text-white transition"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Main 2-Column Workspace */}
      <div className="grid gap-5 sm:gap-6 lg:grid-cols-12 items-start">
        {/* Left 7 Cols */}
        <div className="min-w-0 lg:col-span-7 space-y-5 sm:space-y-6">
          {/* Match Lobby & Room Setup Card (Emerald Theme + Lobby VS & Room ID Sync) */}
          <div className="relative overflow-hidden rounded-2xl border border-emerald-500/30 bg-gradient-to-b from-[#0d1814] via-[#0c0e0d] to-[#0a0c0b] p-4 sm:p-6 shadow-[0_0_32px_rgba(16,185,129,0.08)]">
            {/* Top Bar: Lobby Setup & Badges */}
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-zinc-800/80">
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-md border border-emerald-500/35 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-bold text-emerald-400">
                  <Clock className="h-3 w-3 shrink-0" />
                  <span>{getText(activeRoom.status)}</span>
                </span>
                <span className="text-[11px] font-extrabold tracking-wider text-zinc-300 uppercase">
                  {t.lobbySetupTitle}
                </span>
              </div>

              <div className="flex items-center gap-1.5">
                <span className="rounded-md border border-zinc-800 bg-zinc-950 px-2.5 py-0.5 text-[11px] font-medium text-zinc-300">
                  {getText(activeRoom.badgeText)}
                </span>
                <span className="inline-flex items-center gap-1 rounded-md border border-emerald-500/30 bg-emerald-950/60 px-2 py-0.5 text-[10px] font-bold text-emerald-300">
                  <KeyRound className="h-3 w-3" />
                  {isHost
                    ? t.roomHost
                    : `${t.hostPrefix}: ${activeRoom.hostPlayer}`}
                </span>
              </div>
            </div>

            <p className="mt-2 text-xs text-zinc-400">
              {getText(activeRoom.stageText)}
            </p>

            {/* VS Matchup Strip */}
            <div className="mt-4 grid grid-cols-[1fr_auto_1fr] items-center gap-2 sm:gap-4 rounded-xl border border-emerald-500/20 bg-zinc-950/90 p-3.5 sm:p-4">
              <div className="flex flex-col items-center text-center min-w-0">
                <span className="text-sm sm:text-base font-extrabold text-white truncate max-w-full">
                  {activeRoom.playerA}
                </span>
                <span className="mt-0.5 text-[10px] font-semibold uppercase tracking-wider text-zinc-400">
                  {activeRoom.hostPlayer === activeRoom.playerA
                    ? t.roomHost
                    : "Player 1"}
                </span>
                {isPlayerAYou && (
                  <span className="mt-1 rounded bg-emerald-500/20 px-2 py-0.5 text-[9px] font-extrabold tracking-wider text-emerald-300 uppercase">
                    {t.youTag}
                  </span>
                )}
              </div>

              <div className="flex h-10 w-10 items-center justify-center rounded-full border border-emerald-400/40 bg-emerald-500/15 text-xs font-black text-emerald-300 shadow-[0_0_16px_rgba(16,185,129,0.2)]">
                VS
              </div>

              <div className="flex flex-col items-center text-center min-w-0">
                <span className="text-sm sm:text-base font-extrabold text-white truncate max-w-full">
                  {activeRoom.playerB}
                </span>
                <span className="mt-0.5 text-[10px] font-semibold uppercase tracking-wider text-zinc-400">
                  {activeRoom.hostPlayer === activeRoom.playerB
                    ? t.roomHost
                    : "Player 2"}
                </span>
                {isPlayerBYou && (
                  <span className="mt-1 rounded bg-emerald-500/20 px-2 py-0.5 text-[9px] font-extrabold tracking-wider text-emerald-300 uppercase">
                    {t.youTag}
                  </span>
                )}
              </div>
            </div>

            {/* Room ID & Sync Panel */}
            <div className="mt-4 rounded-xl border border-emerald-500/25 bg-zinc-950/95 p-3.5 sm:p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[10px] font-extrabold tracking-widest text-emerald-400 uppercase">
                  {t.roomIdLabel}
                </span>

                <span className="inline-flex items-center gap-1.5 rounded-md border border-emerald-500/30 bg-emerald-950/70 px-2.5 py-0.5 text-[10px] font-bold text-emerald-300">
                  <Radio className="h-3 w-3 text-emerald-400" />
                  <span>{t.syncedBadge}</span>
                </span>
              </div>

              {isHost ? (
                <form
                  onSubmit={handleUpdateRoomCode}
                  className="flex flex-col sm:flex-row gap-2"
                >
                  <input
                    type="text"
                    value={roomCodeInput}
                    onChange={(e) => setRoomCodeInput(e.target.value)}
                    placeholder={t.roomPlaceholder}
                    className="min-w-0 flex-1 rounded-xl border border-zinc-800 bg-[#090b0a] px-3.5 py-2.5 text-sm font-mono font-bold tracking-wider text-emerald-400 focus:border-emerald-500 focus:outline-none"
                  />
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={handleCopyCode}
                      className={`inline-flex items-center justify-center gap-1.5 rounded-xl border px-3 py-2.5 text-xs font-bold transition whitespace-nowrap ${
                        copied
                          ? "border-emerald-500/50 bg-emerald-500/15 text-emerald-300"
                          : "border-zinc-700 bg-zinc-900 text-zinc-200 hover:border-emerald-500/40 hover:text-emerald-400"
                      }`}
                    >
                      {copied ? (
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                      <span>{copied ? t.copied : t.copyRoomId}</span>
                    </button>

                    <button
                      type="submit"
                      className="rounded-xl bg-emerald-500 px-3.5 py-2.5 text-xs font-extrabold text-zinc-950 hover:bg-emerald-400 transition whitespace-nowrap"
                    >
                      {t.saveCode}
                    </button>

                    <button
                      type="button"
                      onClick={handleGameStartedClick}
                      className="inline-flex items-center justify-center gap-1 rounded-xl border border-emerald-400/45 bg-emerald-500/15 px-3 py-2.5 text-xs font-bold text-emerald-300 hover:bg-emerald-500 hover:text-zinc-950 transition whitespace-nowrap"
                    >
                      <Play className="h-3.5 w-3.5" />
                      <span>{t.gameStartedBtn}</span>
                    </button>
                  </div>
                </form>
              ) : (
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border border-zinc-800 bg-[#090b0a] px-3.5 py-2.5">
                  <div>
                    <span className="block text-[10px] font-semibold uppercase tracking-wider text-zinc-500">
                      {t.roomCodeBy} {activeRoom.hostPlayer}
                    </span>
                    <span className="font-mono text-sm sm:text-base font-bold tracking-wider text-emerald-400">
                      {displayedCode || t.waitingHost}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={handleCopyCode}
                    className={`self-start sm:self-center inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-bold transition ${
                      copied
                        ? "border-emerald-500/50 bg-emerald-500/15 text-emerald-300"
                        : "border-zinc-700 bg-zinc-900 text-zinc-200 hover:border-emerald-500/40 hover:text-emerald-400"
                    }`}
                  >
                    {copied ? (
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                    <span>{copied ? t.copied : t.copyRoomId}</span>
                  </button>
                </div>
              )}
            </div>

            {/* Rules Chips */}
            <div className="mt-4 flex flex-wrap gap-1.5">
              {activeRules.map((rule) => (
                <span
                  key={rule}
                  className="rounded-md border border-zinc-800/90 bg-zinc-950 px-2.5 py-1 text-[11px] text-zinc-400"
                >
                  {rule}
                </span>
              ))}
            </div>
          </div>

          {/* Score & Screenshot Proof + Action Bar */}
          <div className="rounded-2xl border border-zinc-800/90 bg-[#0c0e0d] p-4 sm:p-6 hover:border-zinc-700/90 transition">
            <h3 className="text-base font-extrabold text-white mb-1">
              {t.submitTitle}
            </h3>
            <p className="text-xs text-zinc-400 mb-4 sm:mb-5">
              {t.submitDesc}
            </p>

            <form onSubmit={handleSubmitResult} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-3.5">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <label className="truncate text-[11px] font-semibold text-emerald-400 uppercase">
                      {activeRoom.playerA}
                    </label>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => adjustScore(setMyScore, myScore, -1)}
                        aria-label="Decrease score"
                        className="rounded-md border border-zinc-800 bg-zinc-900 p-1 text-zinc-300 hover:border-emerald-500/40 hover:text-emerald-400"
                      >
                        <Minus className="h-3 w-3" />
                      </button>
                      <button
                        type="button"
                        onClick={() => adjustScore(setMyScore, myScore, 1)}
                        aria-label="Increase score"
                        className="rounded-md border border-zinc-800 bg-zinc-900 p-1 text-zinc-300 hover:border-emerald-500/40 hover:text-emerald-400"
                      >
                        <Plus className="h-3 w-3" />
                      </button>
                    </div>
                  </div>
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
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <label className="truncate text-[11px] font-semibold text-zinc-400 uppercase">
                      {activeRoom.playerB}
                    </label>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => adjustScore(setOppScore, oppScore, -1)}
                        aria-label="Decrease opponent score"
                        className="rounded-md border border-zinc-800 bg-zinc-900 p-1 text-zinc-300 hover:border-emerald-500/40 hover:text-emerald-400"
                      >
                        <Minus className="h-3 w-3" />
                      </button>
                      <button
                        type="button"
                        onClick={() => adjustScore(setOppScore, oppScore, 1)}
                        aria-label="Increase opponent score"
                        className="rounded-md border border-zinc-800 bg-zinc-900 p-1 text-zinc-300 hover:border-emerald-500/40 hover:text-emerald-400"
                      >
                        <Plus className="h-3 w-3" />
                      </button>
                    </div>
                  </div>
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

              {liveOutcomeLabel && (
                <div className="flex items-center justify-between rounded-xl border border-emerald-500/25 bg-emerald-950/30 px-3.5 py-2 text-xs">
                  <span className="text-zinc-400">{t.liveOutcome}:</span>
                  <span className="font-bold text-emerald-300">
                    {liveOutcomeLabel}
                  </span>
                </div>
              )}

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
                        {t.screenshotAttached}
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
                <label className="flex cursor-pointer items-center justify-between gap-3 rounded-xl border border-dashed border-zinc-700 bg-zinc-950/70 px-3.5 sm:px-4 py-3.5 hover:border-emerald-500/45 transition">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <Upload className="h-4 w-4 text-emerald-400 shrink-0" />
                    <span className="text-xs text-zinc-300 truncate">
                      {t.uploadPrompt}
                    </span>
                  </div>
                  <span className="rounded-md bg-zinc-800 px-2.5 py-1 text-[11px] font-semibold text-zinc-200 shrink-0">
                    {t.browse}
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
                className="w-full rounded-xl bg-emerald-500 py-3 text-xs sm:text-sm font-extrabold tracking-wide text-zinc-950 shadow-[0_0_20px_rgba(16,185,129,0.2)] hover:bg-emerald-400 transition"
              >
                {t.submitBtn}
              </button>

              {/* Quick Confirm / Dispute Bar */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={handleAcceptOutcome}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-emerald-500/35 bg-emerald-950/45 py-2.5 px-3 text-xs font-bold text-emerald-300 hover:bg-emerald-500 hover:text-zinc-950 transition"
                >
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                  <span>{t.acceptResultBtn}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setDisputeOpen(true)}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-zinc-800 bg-zinc-950 py-2.5 px-3 text-xs font-bold text-zinc-300 hover:border-emerald-500/40 hover:text-emerald-300 transition"
                >
                  <AlertTriangle className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                  <span>{t.disputeProofBtn}</span>
                </button>
              </div>

              {resultConfirmed && (
                <div className="flex items-center justify-between rounded-xl border border-emerald-500/35 bg-emerald-950/50 px-3.5 py-2 text-xs text-emerald-200">
                  <span>
                    {lang === "bn"
                      ? "রেজাল্ট লক ও ভেরিফিকেশনের জন্য প্রস্তুত।"
                      : "Result locked and ready for payout."}
                  </span>
                  <Link
                    href="/rewards"
                    className="font-extrabold text-emerald-300 hover:underline"
                  >
                    {t.rewards} →
                  </Link>
                </div>
              )}
            </form>
          </div>
        </div>

        {/* Right 5 Cols */}
        <div className="min-w-0 lg:col-span-5 space-y-5 sm:space-y-6">
          {/* Chat Box with Auto Game-Start / Sync Alert */}
          <div className="relative overflow-hidden rounded-2xl border border-emerald-500/25 bg-gradient-to-b from-[#0c1713] via-[#0c0e0d] to-[#0b0d0c] p-4 sm:p-6 space-y-3.5 shadow-[0_0_28px_rgba(16,185,129,0.06)]">
            <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-zinc-800/80">
              <div className="flex items-center gap-2 text-emerald-300 text-xs font-extrabold uppercase tracking-wider">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-emerald-400/30 bg-emerald-500/10">
                  <MessageSquare className="h-3.5 w-3.5 text-emerald-300 shrink-0" />
                </span>
                <span>{t.oppChatTitle}</span>
              </div>

              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-[10px] font-bold text-emerald-300 shrink-0">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span>{t.liveChatBadge}</span>
              </span>
            </div>

            <div className="flex items-center justify-between text-[11px] text-zinc-400 px-0.5">
              <span className="truncate font-medium text-zinc-300">
                {activeRoom.playerA} ↔ {activeRoom.playerB}
              </span>
              <span className="font-mono text-[10px] text-emerald-300/85">
                {roomMessages.length} msgs
              </span>
            </div>

            {/* Chat Stream */}
            <div
              ref={chatScrollRef}
              className="h-52 overflow-y-auto rounded-xl border border-zinc-800/90 bg-[#070909] p-3.5 space-y-3 scroll-smooth"
            >
              {roomMessages.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center text-zinc-500">
                  <MessageSquare className="h-6 w-6 mb-1.5 text-emerald-400/50" />
                  <p className="text-xs">{t.emptyChat}</p>
                </div>
              ) : (
                roomMessages.map((msg) => {
                  const isMine = msg.sender === currentUser;
                  const isSystem = msg.sender === "System";

                  if (isSystem && msg.type === "kickoff") {
                    return (
                      <div
                        key={msg.id}
                        className="rounded-xl border border-emerald-400/45 bg-gradient-to-r from-emerald-950/90 via-emerald-900/40 to-zinc-950 p-3 text-left shadow-[0_0_20px_rgba(16,185,129,0.14)]"
                      >
                        <div className="flex items-center justify-between gap-2 text-[10px] font-extrabold uppercase tracking-wider text-emerald-300 mb-1">
                          <span className="inline-flex items-center gap-1.5">
                            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-ping" />
                            <span>{t.matchLiveTag}</span>
                          </span>
                          <span className="text-zinc-400 font-normal">
                            {msg.time}
                          </span>
                        </div>
                        <p className="text-xs font-semibold text-white leading-relaxed">
                          {msg.text}
                        </p>
                        {msg.roomCode && (
                          <div className="mt-2 inline-flex items-center gap-2 rounded-lg border border-emerald-500/35 bg-zinc-950/95 px-2.5 py-1">
                            <span className="text-[10px] text-zinc-400">
                              {t.codeBadgeLabel}:
                            </span>
                            <span className="font-mono text-xs font-extrabold text-emerald-400">
                              {msg.roomCode}
                            </span>
                          </div>
                        )}
                      </div>
                    );
                  }

                  if (isSystem) {
                    return (
                      <div
                        key={msg.id}
                        className="mx-auto max-w-[92%] rounded-full border border-emerald-500/25 bg-emerald-950/40 px-3 py-1 text-[11px] text-emerald-300 text-center"
                      >
                        <span className="font-bold">{t.systemSender}: </span>
                        <span>{msg.text}</span>
                      </div>
                    );
                  }

                  return (
                    <div
                      key={msg.id}
                      className={`flex items-start gap-1.5 ${
                        isMine ? "justify-end" : "justify-start"
                      }`}
                    >
                      {!isMine && (
                        <CornerDownRight className="mt-2 h-3.5 w-3.5 shrink-0 text-emerald-400/75" />
                      )}

                      <div
                        className={`relative max-w-[82%] rounded-2xl px-3.5 py-2 text-xs shadow-sm ${
                          isMine
                            ? "rounded-tr-sm border border-emerald-400/35 bg-gradient-to-br from-emerald-500/20 to-emerald-900/20 text-emerald-50"
                            : "rounded-tl-sm border border-zinc-800 bg-zinc-900/95 text-zinc-200"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-3 text-[10px] mb-1">
                          <span
                            className={`font-bold ${
                              isMine ? "text-emerald-300" : "text-zinc-300"
                            }`}
                          >
                            {msg.sender}
                          </span>
                          <span className="text-zinc-400 text-[10px]">
                            {msg.time}
                          </span>
                        </div>
                        <p className="break-words leading-relaxed text-zinc-100">
                          {msg.text}
                        </p>
                      </div>

                      {isMine && (
                        <CornerUpLeft className="mt-2 h-3.5 w-3.5 shrink-0 text-emerald-400/75" />
                      )}
                    </div>
                  );
                })
              )}
            </div>

            {/* Quick Reply Chips */}
            <div className="flex flex-wrap gap-1.5">
              {t.quickReplies.map((chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() => appendChatMessage(chip)}
                  className="inline-flex items-center gap-1 rounded-full border border-emerald-500/25 bg-emerald-950/35 px-3 py-1 text-[11px] font-semibold text-emerald-200 hover:border-emerald-400/55 hover:bg-emerald-500/20 hover:text-white transition"
                >
                  <span>{chip}</span>
                  <ArrowRight className="h-2.5 w-2.5 opacity-75" />
                </button>
              ))}
            </div>

            {/* Chat Input Form */}
            <form onSubmit={handleSendChat} className="flex items-center gap-2">
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder={t.msgPlaceholder}
                className="min-w-0 flex-1 rounded-xl border border-zinc-800 bg-zinc-950/95 px-3.5 py-2.5 text-xs text-white placeholder:text-zinc-500 focus:border-emerald-400 focus:outline-none transition"
              />
              <button
                type="submit"
                className="group/send inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-emerald-500 px-4 py-2.5 text-xs font-extrabold text-zinc-950 shadow-[0_0_16px_rgba(16,185,129,0.22)] hover:bg-emerald-400 active:scale-[0.98] transition"
              >
                <span>{t.send}</span>
                <Send className="h-3.5 w-3.5 transition-transform group-hover/send:translate-x-0.5" />
              </button>
            </form>
          </div>

          {/* Escrow Vault Summary */}
          <div className="rounded-2xl border border-zinc-800/90 bg-[#0c0e0d] p-4 sm:p-6 space-y-4 hover:border-zinc-700/90 transition">
            <div className="flex items-center gap-2 text-emerald-400 text-xs font-bold uppercase tracking-wider">
              <ShieldCheck className="h-4 w-4 shrink-0" />
              <span>{t.escrowTitle}</span>
            </div>

            <div className="rounded-xl border border-zinc-800/80 bg-zinc-950 p-3.5 sm:p-4 space-y-2.5 text-xs">
              <div className="flex items-center justify-between gap-2">
                <span className="text-zinc-400">{t.mode}</span>
                <span className="font-semibold text-white">
                  {activeRoom.format}
                </span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-zinc-400">{t.entryStake}</span>
                <span className="font-mono font-bold text-white">
                  {activeRoom.stake}.00 {t.currency}
                </span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-zinc-400">{t.grossPool}</span>
                <span className="font-mono font-bold text-white">
                  {activeRoom.pool}.00 {t.currency}
                </span>
              </div>
              <div className="flex items-center justify-between gap-2 text-[11px]">
                <span className="inline-flex items-center gap-1 text-zinc-400">
                  <Percent className="h-3 w-3 text-emerald-400" />
                  {t.platformFee}
                </span>
                <span className="font-mono font-semibold text-zinc-300">
                  {platformFee}.00 {t.currency}
                </span>
              </div>
              <div className="flex items-center justify-between gap-2 border-t border-zinc-800/70 pt-2.5">
                <span className="font-semibold text-zinc-200">
                  {t.winnerPayout}
                </span>
                <span className="font-mono text-sm font-extrabold text-emerald-400">
                  {winnerNetPool}.00 {t.currency}
                </span>
              </div>
            </div>

            <p className="text-xs text-zinc-400 leading-relaxed">
              {t.escrowNote}
            </p>
          </div>

          {/* Dispute Box */}
          <div className="rounded-2xl border border-zinc-800/90 bg-[#0c0e0d] p-4 sm:p-6 hover:border-zinc-700/90 transition">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-emerald-400 text-xs font-bold">
                <AlertTriangle className="h-4 w-4 shrink-0" />
                <span>{t.disputeTitle}</span>
              </div>
              <button
                type="button"
                onClick={() => setDisputeOpen(!disputeOpen)}
                className="text-xs font-semibold text-zinc-300 hover:text-white underline underline-offset-4 shrink-0"
              >
                {disputeOpen ? t.close : t.report}
              </button>
            </div>

            {disputeOpen && (
              <form onSubmit={handleSendDispute} className="mt-4 space-y-3">
                <textarea
                  rows={3}
                  required
                  value={disputeReason}
                  onChange={(e) => setDisputeReason(e.target.value)}
                  placeholder={t.disputePlaceholder}
                  className="w-full rounded-xl border border-zinc-800 bg-zinc-950 p-3 text-xs text-white placeholder:text-zinc-500 focus:border-emerald-400 focus:outline-none"
                />
                <button
                  type="submit"
                  className="w-full rounded-xl border border-emerald-500/40 bg-emerald-500/15 py-2 text-xs font-bold text-emerald-300 hover:bg-emerald-500 hover:text-zinc-950 transition"
                >
                  {t.disputeBtn}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}