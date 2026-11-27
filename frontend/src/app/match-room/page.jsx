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
    steps: [
      "1. Room & Chat",
      "2. Score & Proof",
      "3. Claim Rewards",
    ],
    worldCup: "World Cup",
    rewards: "Rewards",
    switchLabel: "Your Active Rooms (Click to switch)",
    roomHost: "Room Host",
    hostPrefix: "Host",
    copyCode: "Copy Code",
    copied: "Copied",
    roomPlaceholder: "Enter eFootball Room Code",
    saveCode: "Save Code",
    roomCodeBy: "Room Code by",
    waitingHost: "Waiting for host...",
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
    oppChatTitle: "Opponent Match Chat",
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
    steps: [
      "১. রুম ও চ্যাট",
      "২. স্কোর ও প্রমাণ",
      "৩. পুরস্কার নিন",
    ],
    worldCup: "ওয়ার্ল্ড কাপ",
    rewards: "রিওয়ার্ডস",
    switchLabel: "আপনার অ্যাক্টিভ রুমসমূহ (সুইচ করতে ক্লিক করুন)",
    roomHost: "রুম হোস্ট",
    hostPrefix: "হোস্ট",
    copyCode: "কোড কপি",
    copied: "কপি হয়েছে",
    roomPlaceholder: "eFootball রুম কোড লিখুন",
    saveCode: "কোড সেভ করুন",
    roomCodeBy: "রুম কোড দিয়েছেন",
    waitingHost: "হোস্টের কোডের অপেক্ষায়...",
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
    oppChatTitle: "প্রতিপক্ষের সাথে ম্যাচ চ্যাট",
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

  const handleUpdateRoomCode = (e) => {
    e.preventDefault();
    if (!isHost) return;
    const clean = roomCodeInput.trim().toUpperCase();
    if (!clean) return;

    setRooms((prev) =>
      prev.map((r) => (r.id === activeRoom.id ? { ...r, roomCode: clean } : r))
    );
    setRoomCodeInput(clean);
    setStatusNotice(
      lang === "bn"
        ? `রুম কোড "${clean}" সেভ এবং প্রতিপক্ষের সাথে শেয়ার করা হয়েছে।`
        : `Room code "${clean}" saved and shared with opponent.`
    );

    setChatsByRoom((prev) => ({
      ...prev,
      [activeRoom.id]: [
        ...(prev[activeRoom.id] || []),
        {
          id: `sys-${Date.now()}`,
          sender: "System",
          text:
            lang === "bn"
              ? `${currentUser} রুম আইডি "${clean}" আপডেট করেছেন।`
              : `${currentUser} updated Room ID to ${clean}.`,
          time: t.justNow,
        },
      ],
    }));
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
      <div className="relative overflow-hidden rounded-2xl border border-emerald-500/20 bg-gradient-to-r from-[#0b1712] via-[#0c0e0d] to-[#0a0c0b] p-5 sm:p-6 mb-6">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-14 -top-14 h-52 w-72 rounded-full bg-emerald-500/12 blur-3xl"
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
            <p className="mt-1 text-xs sm:text-sm text-zinc-400">{t.subtitle}</p>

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
          {/* Room Code Card */}
          <div className="rounded-2xl border border-zinc-800/90 bg-[#0c0e0d] p-4 sm:p-6 hover:border-zinc-700/90 transition">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-4">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-md border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-400">
                    <Clock className="h-3 w-3 shrink-0" />
                    <span>{getText(activeRoom.status)}</span>
                  </span>
                  <span className="rounded-md border border-zinc-800 bg-zinc-950 px-2.5 py-0.5 text-[11px] font-medium text-zinc-300">
                    {getText(activeRoom.badgeText)}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-md border border-cyan-500/30 bg-cyan-500/10 px-2 py-0.5 text-[10px] font-bold text-cyan-300">
                    <KeyRound className="h-3 w-3" />
                    {isHost
                      ? t.roomHost
                      : `${t.hostPrefix}: ${activeRoom.hostPlayer}`}
                  </span>
                </div>

                <h2 className="mt-2.5 text-base sm:text-lg font-extrabold text-white break-words">
                  {activeRoom.playerA}{" "}
                  <span className="mx-1 text-xs font-bold text-emerald-400">
                    VS
                  </span>{" "}
                  {activeRoom.playerB}
                </h2>
                <p className="text-xs text-zinc-400 mt-0.5">
                  {getText(activeRoom.stageText)}
                </p>
              </div>

              <button
                type="button"
                onClick={handleCopyCode}
                className={`self-start inline-flex shrink-0 items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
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
                <span>{copied ? t.copied : t.copyCode}</span>
              </button>
            </div>

            {isHost ? (
              <form
                onSubmit={handleUpdateRoomCode}
                className="flex flex-col sm:flex-row gap-2.5"
              >
                <input
                  type="text"
                  value={roomCodeInput}
                  onChange={(e) => setRoomCodeInput(e.target.value)}
                  placeholder={t.roomPlaceholder}
                  className="min-w-0 flex-1 rounded-xl border border-zinc-800 bg-zinc-950 px-3.5 sm:px-4 py-2.5 text-sm font-mono font-bold tracking-wider text-emerald-400 focus:border-emerald-500 focus:outline-none"
                />
                <button
                  type="submit"
                  className="w-full sm:w-auto rounded-xl bg-emerald-500 px-4 py-2.5 text-xs font-bold text-zinc-950 hover:bg-emerald-400 transition shrink-0"
                >
                  {t.saveCode}
                </button>
              </form>
            ) : (
              <div className="flex items-center justify-between gap-3 rounded-xl border border-zinc-800 bg-zinc-950 px-4 py-3">
                <div>
                  <span className="block text-[10px] font-semibold uppercase tracking-wider text-zinc-500">
                    {t.roomCodeBy} {activeRoom.hostPlayer}
                  </span>
                  <span className="font-mono text-sm sm:text-base font-bold tracking-wider text-emerald-400">
                    {activeRoom.roomCode || t.waitingHost}
                  </span>
                </div>
              </div>
            )}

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

          {/* Score & Screenshot Proof */}
          <div className="rounded-2xl border border-zinc-800/90 bg-[#0c0e0d] p-4 sm:p-6 hover:border-zinc-700/90 transition">
            <h3 className="text-base font-extrabold text-white mb-1">
              {t.submitTitle}
            </h3>
            <p className="text-xs text-zinc-400 mb-4 sm:mb-5">{t.submitDesc}</p>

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
            </form>
          </div>
        </div>

        {/* Right 5 Cols */}
        <div className="min-w-0 lg:col-span-5 space-y-5 sm:space-y-6">
          {/* Enhanced Attractive Opponent Match Chat Box */}
          <div className="relative overflow-hidden rounded-2xl border border-cyan-500/25 bg-gradient-to-b from-[#0b1518] via-[#0c0e0d] to-[#0b0d0c] p-4 sm:p-6 space-y-3.5 shadow-[0_0_28px_rgba(34,211,238,0.05)]">
            <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-zinc-800/80">
              <div className="flex items-center gap-2 text-cyan-300 text-xs font-extrabold uppercase tracking-wider">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-cyan-400/30 bg-cyan-500/10">
                  <MessageSquare className="h-3.5 w-3.5 text-cyan-300 shrink-0" />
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
              <span className="font-mono text-[10px] text-cyan-300/80">
                {roomMessages.length} msgs
              </span>
            </div>

            {/* Chat Stream with Bubble Arrow / Tail */}
            <div
              ref={chatScrollRef}
              className="h-52 overflow-y-auto rounded-xl border border-zinc-800/90 bg-[#070909] p-3.5 space-y-3 scroll-smooth"
            >
              {roomMessages.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center text-zinc-500">
                  <MessageSquare className="h-6 w-6 mb-1.5 text-cyan-400/50" />
                  <p className="text-xs">{t.emptyChat}</p>
                </div>
              ) : (
                roomMessages.map((msg) => {
                  const isMine = msg.sender === currentUser;
                  const isSystem = msg.sender === "System";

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
                      className={`flex flex-col ${
                        isMine ? "items-end" : "items-start"
                      }`}
                    >
                      <div
                        className={`relative max-w-[85%] rounded-2xl px-3.5 py-2 text-xs shadow-sm ${
                          isMine
                            ? "rounded-tr-sm border border-cyan-400/35 bg-gradient-to-br from-cyan-500/20 to-emerald-500/15 text-cyan-50"
                            : "rounded-tl-sm border border-zinc-800 bg-zinc-900/95 text-zinc-200"
                        }`}
                      >
                        {/* Bubble Directional Arrow */}
                        <span
                          aria-hidden="true"
                          className={`hidden sm:block absolute top-2.5 h-2 w-2 rotate-45 ${
                            isMine
                              ? "-right-1 border-r border-t border-cyan-400/35 bg-[#0e2226]"
                              : "-left-1 border-b border-l border-zinc-800 bg-zinc-900"
                          }`}
                        />

                        <div className="flex items-center justify-between gap-3 text-[10px] mb-1">
                          <span
                            className={`font-bold ${
                              isMine ? "text-cyan-300" : "text-amber-300/90"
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
                  className="rounded-full border border-cyan-500/25 bg-cyan-950/35 px-3 py-1 text-[11px] font-semibold text-cyan-200 hover:border-cyan-400/55 hover:bg-cyan-500/20 hover:text-white transition"
                >
                  {chip}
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
                className="min-w-0 flex-1 rounded-xl border border-zinc-800 bg-zinc-950/95 px-3.5 py-2.5 text-xs text-white placeholder:text-zinc-500 focus:border-cyan-400 focus:outline-none transition"
              />
              <button
                type="submit"
                className="group/send inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-cyan-400 px-4 py-2.5 text-xs font-extrabold text-zinc-950 shadow-[0_0_16px_rgba(34,211,238,0.22)] hover:bg-cyan-300 active:scale-[0.98] transition"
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
                  <Percent className="h-3 w-3 text-amber-400" />
                  {t.platformFee}
                </span>
                <span className="font-mono font-semibold text-amber-400">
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
              <div className="flex items-center gap-2 text-amber-400 text-xs font-bold">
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
                  className="w-full rounded-xl border border-zinc-800 bg-zinc-950 p-3 text-xs text-white placeholder:text-zinc-500 focus:border-amber-400 focus:outline-none"
                />
                <button
                  type="submit"
                  className="w-full rounded-xl border border-amber-500/40 bg-amber-500/10 py-2 text-xs font-bold text-amber-300 hover:bg-amber-500 hover:text-zinc-950 transition"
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