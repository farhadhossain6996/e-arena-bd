"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  HelpCircle,
  ShieldCheck,
  Wallet,
  Camera,
  Swords,
  Search,
  ChevronDown,
  Send,
  CheckCircle2,
  LifeBuoy,
  Clock,
  X,
  Copy,
  Check,
  Sparkles,
} from "lucide-react";

const SUPPORT_CATEGORIES = [
  {
    id: "escrow",
    title: "Escrow & Prize Payouts",
    desc: "How entry fees stay locked and how winner Tk payouts are released.",
    Icon: ShieldCheck,
    badge: "Fast Payout",
    defaultTopic: "Escrow & Prize Payouts",
  },
  {
    id: "dispute",
    title: "Match Disputes & Proof",
    desc: "Submit score screenshots, handle disconnects, or report unfair play.",
    Icon: Camera,
    badge: "Proof Helpful",
    defaultTopic: "Match Disputes & Proof",
  },
  {
    id: "wallet",
    title: "Wallet & Tk Balance",
    desc: "Deposit funds, check pending balances, and withdraw winnings safely.",
    Icon: Wallet,
    badge: "Escrow Safe",
    defaultTopic: "Wallet & Tk Balance",
  },
  {
    id: "rules",
    title: "1v1 & World Cup Rules",
    desc: "10 min halves off, normal condition, no extra time, and room etiquette.",
    Icon: Swords,
    badge: "eFootball™",
    defaultTopic: "1v1 & World Cup Rules",
  },
];

const FAQS = [
  {
    id: "f1",
    category: "escrow",
    q: "How is my match entry fee protected before the match starts?",
    a: "When a challenge is created or joined, the entry amount stays safely held in escrow until the match concludes and result verification is completed.",
  },
  {
    id: "f2",
    category: "dispute",
    q: "What should I do if my opponent disputes the final score?",
    a: "Keep your post-match final score and stats screenshot ready, choose 'Match Disputes & Proof' in the form with your Match/Room ID, and share the exact score and time.",
  },
  {
    id: "f3",
    category: "rules",
    q: "What are the standard match settings for eFootball™ Mobile lobbies?",
    a: "Standard lobby rules follow 10 min halves off, normal player condition, no extra time, and clear result proof when requested.",
  },
  {
    id: "f4",
    category: "wallet",
    q: "Why is part of my balance locked during an active challenge?",
    a: "Active 1v1 challenges, tournament slots, or open matches lock only the required entry fee in escrow and release or award it once settled.",
  },
  {
    id: "f5",
    category: "dispute",
    q: "What if the opponent disconnects or never joins the room?",
    a: "Note the room code, waiting time, and opponent username, then submit a ticket under Match Disputes & Proof so the match status can be reviewed fairly.",
  },
];

const QUICK_SAMPLE_IDS = ["ROOM-1042", "CH-8821", "WC-GROUP-04"];

export default function SupportCenterPage() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [openFaqId, setOpenFaqId] = useState("f1");
  const [copiedId, setCopiedId] = useState(false);

  const [formData, setFormData] = useState({
    topic: "Match Disputes & Proof",
    matchId: "",
    proofRef: "",
    message: "",
  });
  const [submittedTicket, setSubmittedTicket] = useState(null);

  const filteredFaqs = useMemo(() => {
    const q = search.trim().toLowerCase();
    return FAQS.filter((item) => {
      const matchesCat =
        selectedCategory === "all" || item.category === selectedCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        item.q.toLowerCase().includes(q) || item.a.toLowerCase().includes(q)
      );
    });
  }, [search, selectedCategory]);

  const handleCategoryClick = (cat) => {
    setSelectedCategory((prev) => (prev === cat.id ? "all" : cat.id));
    setFormData((prev) => ({ ...prev, topic: cat.defaultTopic }));
  };

  const handleCopyTicket = async (ticketId) => {
    try {
      await navigator.clipboard.writeText(ticketId);
      setCopiedId(true);
      setTimeout(() => setCopiedId(false), 1800);
    } catch {
      setCopiedId(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.message.trim()) return;

    const randomCode = `EA-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedTicket({
      ticketId: randomCode,
      topic: formData.topic,
      matchId: formData.matchId.trim() || "Not specified",
      proofRef: formData.proofRef.trim() || "None provided",
      createdAt: "Just now",
    });
    setFormData((prev) => ({
      ...prev,
      matchId: "",
      proofRef: "",
      message: "",
    }));
  };

  return (
    <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-10 space-y-8">
      {/* Top Hero Banner */}
      <section className="relative overflow-hidden rounded-2xl border border-emerald-500/25 bg-gradient-to-br from-[#0c1b15] via-[#0b0d0c] to-[#080a09] p-6 sm:p-8 shadow-[0_0_40px_rgba(16,185,129,0.05)]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-6 h-64 w-64 rounded-full bg-emerald-500/15 blur-3xl"
        />

        <div className="relative z-10">
          <Link
            href="/"
            className="group inline-flex items-center gap-1.5 text-xs font-medium text-zinc-400 hover:text-emerald-400 transition"
          >
            <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" />
            <span>Back to Game Hub</span>
          </Link>

          <div className="mt-4 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-950/70 px-3 py-1 text-[11px] font-bold tracking-wider text-emerald-400 uppercase">
                <LifeBuoy className="h-3.5 w-3.5" />
                E-ARENA BD SUPPORT CENTER
              </span>
              <h1 className="mt-3 text-2xl sm:text-4xl font-extrabold tracking-tight text-white">
                How can we help you today?
              </h1>
              <p className="mt-1.5 max-w-2xl text-xs sm:text-sm text-zinc-400 leading-relaxed">
                Quick answers for escrow protection, score disputes, Tk wallet
                transactions, and match rules—plus instant ticket tracking.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <Link
                href="/matches"
                className="rounded-lg border border-zinc-800 bg-[#0b0d0c] px-3.5 py-2 text-xs font-semibold text-zinc-200 hover:border-emerald-500/45 hover:text-emerald-300 transition"
              >
                Match Lobby
              </Link>
              <Link
                href="/match-room"
                className="rounded-lg border border-zinc-800 bg-[#0b0d0c] px-3.5 py-2 text-xs font-semibold text-zinc-200 hover:border-emerald-500/45 hover:text-emerald-300 transition"
              >
                Match Room
              </Link>
              <Link
                href="/wallet"
                className="rounded-lg border border-emerald-500/35 bg-emerald-950/55 px-3.5 py-2 text-xs font-semibold text-emerald-300 hover:bg-emerald-900/50 transition"
              >
                Wallet &amp; Tk
              </Link>
            </div>
          </div>

          {/* Search Bar */}
          <div className="relative mt-6 max-w-xl">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search escrow, dispute, disconnect, wallet, rules..."
              aria-label="Search help articles"
              className="w-full rounded-xl border border-zinc-800 bg-[#080a09]/95 py-3 pl-10 pr-10 text-xs sm:text-sm text-white placeholder:text-zinc-500 focus:border-emerald-500/60 focus:outline-none transition"
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-zinc-400 hover:bg-zinc-800 hover:text-white transition"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Support Category Cards */}
      <section>
        <div className="mb-4 flex items-center justify-between gap-2">
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-white">
              Browse by topic
            </h2>
            <p className="text-[11px] text-zinc-400">
              Click any card to filter FAQs and pre-select the topic in your
              support form.
            </p>
          </div>
          {selectedCategory !== "all" && (
            <button
              type="button"
              onClick={() => setSelectedCategory("all")}
              className="rounded-lg border border-emerald-500/30 bg-emerald-950/40 px-2.5 py-1 text-xs font-semibold text-emerald-400 hover:bg-emerald-950/70 transition"
            >
              Show all topics
            </button>
          )}
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SUPPORT_CATEGORIES.map((cat) => {
            const { id, title, desc, Icon, badge } = cat;
            const active = selectedCategory === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => handleCategoryClick(cat)}
                className={`group flex flex-col justify-between rounded-2xl border p-5 text-left transition-all duration-200 hover:-translate-y-0.5 ${
                  active
                    ? "border-emerald-500/65 bg-[#0d1813] shadow-[0_0_24px_rgba(16,185,129,0.12)]"
                    : "border-zinc-800/90 bg-[#0b0d0c] hover:border-emerald-500/45 hover:bg-[#0c120f]"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`flex h-10 w-10 items-center justify-center rounded-xl border transition-colors ${
                        active
                          ? "border-emerald-400/50 bg-emerald-500/20 text-emerald-300"
                          : "border-emerald-500/25 bg-emerald-950/60 text-emerald-400 group-hover:bg-emerald-950"
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="rounded-md border border-zinc-800 bg-zinc-950 px-2 py-0.5 text-[10px] font-semibold text-zinc-400">
                      {badge}
                    </span>
                  </div>

                  <h3 className="mt-4 text-sm font-bold text-white group-hover:text-emerald-300 transition-colors">
                    {title}
                  </h3>
                  <p className="mt-1.5 text-xs text-zinc-400 leading-relaxed">
                    {desc}
                  </p>
                </div>

                <span className="mt-4 inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-400">
                  {active ? "✓ Selected & Filtered" : "Filter & Select Topic"}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Two-Column: FAQ + Ticket Form */}
      <section className="grid gap-6 lg:grid-cols-12 items-start">
        {/* Left: FAQs */}
        <div className="lg:col-span-7 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-lg sm:text-xl font-bold text-white">
              Frequently Asked Questions
            </h2>
            <span className="rounded-full border border-zinc-800 bg-zinc-950 px-2.5 py-0.5 text-xs text-zinc-400 tabular-nums">
              {filteredFaqs.length}{" "}
              {filteredFaqs.length === 1 ? "answer" : "answers"}
            </span>
          </div>

          {filteredFaqs.length === 0 ? (
            <div className="rounded-2xl border border-zinc-800/90 bg-[#0b0d0c] p-6 text-center">
              <p className="text-sm font-semibold text-zinc-200">
                No matching FAQ found
              </p>
              <p className="mt-1 text-xs text-zinc-400">
                Try another keyword, reset the topic filter, or send a support
                request on the right.
              </p>
            </div>
          ) : (
            <div className="space-y-2.5">
              {filteredFaqs.map((faq) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div
                    key={faq.id}
                    className={`rounded-2xl border bg-[#0b0d0c] px-4 py-3.5 transition ${
                      isOpen
                        ? "border-emerald-500/40 bg-[#0c110f]"
                        : "border-zinc-800/90 hover:border-emerald-500/30"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                      className="flex w-full items-center justify-between gap-3 text-left text-xs sm:text-sm font-semibold text-white hover:text-emerald-300 transition"
                    >
                      <span>{faq.q}</span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-zinc-400 transition-transform duration-200 ${
                          isOpen ? "rotate-180 text-emerald-400" : ""
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <p className="mt-2.5 border-t border-zinc-800/70 pt-2.5 text-xs text-zinc-300/90 leading-relaxed">
                        {faq.a}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Right: Quick Support / Dispute Ticket Form */}
        <div className="lg:col-span-5">
          <div className="rounded-2xl border border-zinc-800/90 bg-[#0b0d0c] p-5 sm:p-6">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-emerald-500/30 bg-emerald-950/60 text-emerald-400">
                <HelpCircle className="h-4 w-4" />
              </span>
              <div>
                <h2 className="text-base font-bold text-white">
                  Submit a Support Request
                </h2>
                <p className="flex items-center gap-1 text-[11px] text-zinc-400">
                  <Clock className="h-3 w-3 text-emerald-400" />
                  <span>Include Match ID for faster verification</span>
                </p>
              </div>
            </div>

            {submittedTicket && (
              <div className="mt-4 rounded-xl border border-emerald-500/40 bg-emerald-950/40 p-3.5 text-xs text-emerald-100">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 font-bold text-emerald-300">
                    <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                    <span>Ticket: {submittedTicket.ticketId}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopyTicket(submittedTicket.ticketId)}
                    className="inline-flex items-center gap-1 rounded-md border border-emerald-500/30 bg-emerald-950/80 px-2 py-1 text-[10px] font-semibold text-emerald-300 hover:bg-emerald-900/70 transition"
                  >
                    {copiedId ? (
                      <>
                        <Check className="h-3 w-3 text-emerald-400" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" />
                        <span>Copy ID</span>
                      </>
                    )}
                  </button>
                </div>
                <p className="mt-1.5 text-[11px] text-emerald-200/85">
                  Topic: {submittedTicket.topic} · Match/Room:{" "}
                  {submittedTicket.matchId}
                </p>
                <p className="mt-0.5 text-[11px] text-emerald-200/70">
                  Proof Ref: {submittedTicket.proofRef}
                </p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-4 space-y-3.5">
              <div>
                <label className="block text-[11px] font-semibold text-zinc-300 mb-1">
                  Support Topic
                </label>
                <select
                  value={formData.topic}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, topic: e.target.value }))
                  }
                  className="w-full rounded-lg border border-zinc-800 bg-[#090b0a] px-3 py-2.5 text-xs text-white focus:border-emerald-500/60 focus:outline-none"
                >
                  <option>Match Disputes &amp; Proof</option>
                  <option>Escrow &amp; Prize Payouts</option>
                  <option>Wallet &amp; Tk Balance</option>
                  <option>1v1 &amp; World Cup Rules</option>
                </select>
              </div>

              <div>
                <div className="flex items-center justify-between gap-2 mb-1">
                  <label className="block text-[11px] font-semibold text-zinc-300">
                    Match / Room ID (Optional)
                  </label>
                  <div className="flex items-center gap-1">
                    {QUICK_SAMPLE_IDS.map((sample) => (
                      <button
                        key={sample}
                        type="button"
                        onClick={() =>
                          setFormData((prev) => ({ ...prev, matchId: sample }))
                        }
                        className="rounded border border-zinc-800 bg-zinc-950 px-1.5 py-0.5 text-[10px] font-medium text-zinc-400 hover:border-emerald-500/40 hover:text-emerald-300 transition"
                      >
                        {sample}
                      </button>
                    ))}
                  </div>
                </div>
                <input
                  type="text"
                  value={formData.matchId}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      matchId: e.target.value,
                    }))
                  }
                  placeholder="e.g. ROOM-1042 or RakibFC 1v1"
                  className="w-full rounded-lg border border-zinc-800 bg-[#090b0a] px-3 py-2.5 text-xs text-white placeholder:text-zinc-500 focus:border-emerald-500/60 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-zinc-300 mb-1">
                  Screenshot File Name or Proof Note (Optional)
                </label>
                <input
                  type="text"
                  value={formData.proofRef}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      proofRef: e.target.value,
                    }))
                  }
                  placeholder="e.g. efootball-final-3-1.png or match ended at 90'"
                  className="w-full rounded-lg border border-zinc-800 bg-[#090b0a] px-3 py-2.5 text-xs text-white placeholder:text-zinc-500 focus:border-emerald-500/60 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-zinc-300 mb-1">
                  Describe Your Issue
                </label>
                <textarea
                  rows={4}
                  required
                  value={formData.message}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      message: e.target.value,
                    }))
                  }
                  placeholder="Share final score, opponent username, or wallet/escrow details..."
                  className="w-full rounded-lg border border-zinc-800 bg-[#090b0a] px-3 py-2.5 text-xs text-white placeholder:text-zinc-500 focus:border-emerald-500/60 focus:outline-none resize-none"
                />
              </div>

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-emerald-500 px-4 py-2.5 text-xs font-extrabold text-zinc-950 hover:bg-emerald-400 transition"
              >
                <Send className="h-3.5 w-3.5" />
                <span>Send Support Request</span>
              </button>

              <p className="flex items-center justify-center gap-1 text-[10px] text-zinc-500">
                <Sparkles className="h-3 w-3 text-emerald-500/70" />
                <span>Escrow records help verify match results faster</span>
              </p>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}