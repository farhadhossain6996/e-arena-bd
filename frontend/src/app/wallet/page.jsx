"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Wallet,
  ShieldCheck,
  ArrowDownLeft,
  ArrowUpRight,
  Clock,
  CheckCircle2,
} from "lucide-react";

const COPY = {
  en: {
    back: "Back",
    title: "Wallet & Escrow",
    subtitle:
      "Manage your Taka balance, deposit via bKash/Nagad, and track escrow locks.",
    availBalance: "Available Balance",
    availHint: "Ready for 1v1 & group challenges",
    lockedEscrow: "Locked in Escrow",
    lockedHint: "Released automatically after match result",
    channels: "Payment Channels",
    channelsVal: "bKash · Nagad",
    channelsHint: "Instant BDT wallet flow (Frontend preview)",
    depositTab: "Deposit Tk",
    withdrawTab: "Withdraw",
    selectMethod: "Select Method",
    sendMoneyPrefix: "Send Money to",
    sendMoneySuffix: "Personal) and enter your Transaction ID below.",
    amountLabel: "Amount (Tk)",
    amountPlaceholder: "e.g. 200",
    senderPrefix: "Sender",
    senderSuffix: "Number",
    trxIdLabel: "Transaction ID (TrxID)",
    trxPlaceholder: "e.g. 9B7X4K2M",
    submitDeposit: "Submit Deposit",
    withdrawVia: "Withdraw Via",
    withdrawAmountLabel: "Amount to Withdraw (Tk)",
    withdrawPlaceholder: "Minimum 50 Tk",
    receiverPrefix: "Receiver",
    receiverSuffix: "Number",
    requestWithdraw: "Request Withdrawal",
    recentActivity: "Recent Activity",
    entries: "entries",
    refLabel: "Ref",
    currency: "Tk",
    justNow: "Just now",
    minDepositErr: "Minimum deposit amount is 20 Tk.",
    minWithdrawErr: "Minimum withdrawal amount is 50 Tk.",
    insufficientErr: "Insufficient available wallet balance.",
  },
  bn: {
    back: "পেছনে যান",
    title: "ওয়ালেট ও এসক্রো",
    subtitle:
      "আপনার টাকা ব্যালেন্স পরিচালনা করুন, বিকাশ/নগদে ডিপোজিট করুন এবং এসক্রো লক ট্র্যাক করুন।",
    availBalance: "ব্যবহারযোগ্য ব্যালেন্স",
    availHint: "১v১ ও গ্রুপ চ্যালেঞ্জের জন্য প্রস্তুত",
    lockedEscrow: "এসক্রোতে লক আছে",
    lockedHint: "ম্যাচ রেজাল্টের পর স্বয়ংক্রিয়ভাবে রিলিজ হবে",
    channels: "পেমেন্ট মাধ্যম",
    channelsVal: "বিকাশ · নগদ",
    channelsHint: "তাৎক্ষণিক BDT ওয়ালেট ফ্লো (ফ্রন্টএন্ড প্রিভিউ)",
    depositTab: "টাকা ডিপোজিট",
    withdrawTab: "উইথড্র",
    selectMethod: "মাধ্যম নির্বাচন করুন",
    sendMoneyPrefix: "সেন্ড মানি করুন",
    sendMoneySuffix: "পার্সোনাল) এবং নিচে Transaction ID দিন।",
    amountLabel: "পরিমাণ (টাকা)",
    amountPlaceholder: "যেমন: ২০০",
    senderPrefix: "প্রেরকের",
    senderSuffix: "নম্বর",
    trxIdLabel: "ট্রানজেকশন আইডি (TrxID)",
    trxPlaceholder: "যেমন: 9B7X4K2M",
    submitDeposit: "ডিপোজিট জমা দিন",
    withdrawVia: "উইথড্র মাধ্যম",
    withdrawAmountLabel: "উইথড্র করার পরিমাণ (টাকা)",
    withdrawPlaceholder: "সর্বনিম্ন ৫০ টাকা",
    receiverPrefix: "প্রাপকের",
    receiverSuffix: "নম্বর",
    requestWithdraw: "উইথড্র রিকোয়েস্ট করুন",
    recentActivity: "সাম্প্রতিক কার্যক্রম",
    entries: "টি এন্ট্রি",
    refLabel: "রেফ",
    currency: "টাকা",
    justNow: "এইমাত্র",
    minDepositErr: "সর্বনিম্ন ডিপোজিট ২০ টাকা।",
    minWithdrawErr: "সর্বনিম্ন উইথড্র ৫০ টাকা।",
    insufficientErr: "ওয়ালেটে পর্যাপ্ত ব্যালেন্স নেই।",
  },
};

const INITIAL_TRANSACTIONS = [
  {
    id: 1,
    type: { en: "Deposit", bn: "ডিপোজিট" },
    method: { en: "bKash", bn: "বিকাশ" },
    ref: "TXN8941205",
    amount: 500,
    status: { en: "Completed", bn: "সম্পন্ন" },
    time: { en: "Today, 02:15 PM", bn: "আজ, দুপুর ০২:১৫" },
  },
  {
    id: 2,
    type: { en: "Escrow Lock", bn: "এসক্রো লক" },
    method: { en: "1v1 eFootball", bn: "১v১ eFootball" },
    ref: "MATCH-104",
    amount: -100,
    status: { en: "Locked", bn: "লকড" },
    time: { en: "Yesterday, 09:40 PM", bn: "গতকাল, রাত ০৯:৪০" },
  },
  {
    id: 3,
    type: { en: "Escrow Win", bn: "এসক্রো জয়" },
    method: { en: "1v1 eFootball", bn: "১v১ eFootball" },
    ref: "MATCH-104",
    amount: 100,
    status: { en: "Completed", bn: "সম্পন্ন" },
    time: { en: "Yesterday, 10:12 PM", bn: "গতকাল, রাত ১০:১২" },
  },
];

const QUICK_AMOUNTS = [100, 200, 500];

export default function WalletPage() {
  const router = useRouter();
  const [lang, setLang] = useState("en");
  const [balance, setBalance] = useState(500);
  const [escrowLocked] = useState(0);
  const [activeAction, setActiveAction] = useState("deposit");

  const [method, setMethod] = useState("bKash");
  const [amount, setAmount] = useState("");
  const [senderNumber, setSenderNumber] = useState("");
  const [trxId, setTrxId] = useState("");
  const [notice, setNotice] = useState("");

  const [withdrawAmount, setWithdrawAmount] = useState("");
  const [withdrawMethod, setWithdrawMethod] = useState("bKash");
  const [receiverNumber, setReceiverNumber] = useState("");

  const [transactions, setTransactions] = useState(INITIAL_TRANSACTIONS);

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

  const handleBack = () => {
    if (typeof window !== "undefined" && window.history.length > 1) {
      router.back();
    } else {
      router.push("/matches");
    }
  };

  const getText = (field) => {
    if (!field) return "";
    if (typeof field === "string") return field;
    return field[lang] || field.en || "";
  };

  const getMethodLabel = (m) => {
    if (lang !== "bn") return m;
    if (m === "bKash") return "বিকাশ";
    if (m === "Nagad") return "নগদ";
    return m;
  };

  const handleDeposit = (e) => {
    e.preventDefault();
    const numericAmount = Number(amount);
    if (!numericAmount || numericAmount < 20) {
      setNotice(t.minDepositErr);
      return;
    }

    setBalance((prev) => prev + numericAmount);

    const newTx = {
      id: Date.now(),
      type: { en: "Deposit", bn: "ডিপোজিট" },
      method: { en: method, bn: getMethodLabel(method) },
      ref: trxId.trim()
        ? trxId.trim().toUpperCase()
        : `DEP-${Math.floor(100000 + Math.random() * 900000)}`,
      amount: numericAmount,
      status: { en: "Completed", bn: "সম্পন্ন" },
      time: { en: "Just now", bn: "এইমাত্র" },
    };

    setTransactions((prev) => [newTx, ...prev]);
    setNotice(
      lang === "bn"
        ? `${getMethodLabel(method)}-এর মাধ্যমে ${numericAmount.toFixed(2)} টাকা ওয়ালেটে যুক্ত হয়েছে।`
        : `${numericAmount.toFixed(2)} Tk added to your wallet via ${method}.`
    );
    setAmount("");
    setSenderNumber("");
    setTrxId("");
  };

  const handleWithdraw = (e) => {
    e.preventDefault();
    const numericAmount = Number(withdrawAmount);
    if (!numericAmount || numericAmount < 50) {
      setNotice(t.minWithdrawErr);
      return;
    }
    if (numericAmount > balance) {
      setNotice(t.insufficientErr);
      return;
    }

    setBalance((prev) => prev - numericAmount);

    const newTx = {
      id: Date.now(),
      type: { en: "Withdraw", bn: "উইথড্র" },
      method: {
        en: withdrawMethod,
        bn: getMethodLabel(withdrawMethod),
      },
      ref: receiverNumber.trim() || "WD-REQUEST",
      amount: -numericAmount,
      status: { en: "Processing", bn: "প্রসেসিং" },
      time: { en: "Just now", bn: "এইমাত্র" },
    };

    setTransactions((prev) => [newTx, ...prev]);
    setNotice(
      lang === "bn"
        ? `${numericAmount.toFixed(2)} টাকার উইথড্র রিকোয়েস্ট জমা হয়েছে।`
        : `Withdrawal request of ${numericAmount.toFixed(2)} Tk submitted.`
    );
    setWithdrawAmount("");
    setReceiverNumber("");
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:py-8 sm:px-6 bg-[#09090b] text-zinc-100">
      {/* Top Back Arrow Bar */}
      <div className="mb-4">
        <button
          type="button"
          onClick={handleBack}
          className="group inline-flex items-center gap-1.5 rounded-lg border border-zinc-800/90 bg-zinc-950/90 px-3 py-1.5 text-xs font-semibold text-zinc-300 hover:border-emerald-500/45 hover:text-emerald-400 transition"
        >
          <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" />
          <span>{t.back}</span>
        </button>
      </div>

      {/* Page Header */}
      <div className="border-b border-zinc-800/80 pb-6 mb-8">
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
          {t.title}
        </h1>
        <p className="mt-1 text-sm text-zinc-400">{t.subtitle}</p>
      </div>

      {/* Top Balance Cards */}
      <div className="grid gap-4 sm:grid-cols-3 mb-8">
        <div className="rounded-2xl border border-zinc-800/90 bg-[#0c0e0d] p-5 hover:border-emerald-500/35 transition">
          <div className="flex items-center justify-between text-zinc-400 text-xs">
            <span>{t.availBalance}</span>
            <Wallet className="h-4 w-4 text-emerald-400" />
          </div>
          <p className="mt-3 text-2xl font-extrabold text-white tabular-nums">
            {balance.toFixed(2)}{" "}
            <span className="text-sm font-semibold text-emerald-400">
              {t.currency}
            </span>
          </p>
          <p className="mt-1 text-[11px] text-zinc-500">{t.availHint}</p>
        </div>

        <div className="rounded-2xl border border-zinc-800/90 bg-[#0c0e0d] p-5 hover:border-emerald-500/35 transition">
          <div className="flex items-center justify-between text-zinc-400 text-xs">
            <span>{t.lockedEscrow}</span>
            <ShieldCheck className="h-4 w-4 text-emerald-400" />
          </div>
          <p className="mt-3 text-2xl font-extrabold text-white tabular-nums">
            {escrowLocked.toFixed(2)}{" "}
            <span className="text-sm font-semibold text-zinc-400">
              {t.currency}
            </span>
          </p>
          <p className="mt-1 text-[11px] text-zinc-500">{t.lockedHint}</p>
        </div>

        <div className="rounded-2xl border border-zinc-800/90 bg-[#0c0e0d] p-5 hover:border-emerald-500/35 transition">
          <div className="flex items-center justify-between text-zinc-400 text-xs">
            <span>{t.channels}</span>
            <CheckCircle2 className="h-4 w-4 text-emerald-400" />
          </div>
          <p className="mt-3 text-lg font-extrabold text-white">
            {t.channelsVal}
          </p>
          <p className="mt-1 text-[11px] text-zinc-500">{t.channelsHint}</p>
        </div>
      </div>

      {/* Action Switch + Form & History */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left: Deposit / Withdraw Form */}
        <div className="lg:col-span-5 rounded-2xl border border-zinc-800/90 bg-[#0c0e0d] p-6">
          <div className="grid grid-cols-2 gap-2 rounded-xl border border-zinc-800 bg-zinc-950 p-1 mb-5">
            <button
              type="button"
              onClick={() => {
                setActiveAction("deposit");
                setNotice("");
              }}
              className={`inline-flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-bold transition ${
                activeAction === "deposit"
                  ? "bg-emerald-500 text-zinc-950"
                  : "text-zinc-400 hover:text-white"
              }`}
            >
              <ArrowDownLeft className="h-3.5 w-3.5" />
              <span>{t.depositTab}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveAction("withdraw");
                setNotice("");
              }}
              className={`inline-flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-bold transition ${
                activeAction === "withdraw"
                  ? "bg-emerald-500 text-zinc-950"
                  : "text-zinc-400 hover:text-white"
              }`}
            >
              <ArrowUpRight className="h-3.5 w-3.5" />
              <span>{t.withdrawTab}</span>
            </button>
          </div>

          {notice && (
            <div className="mb-4 rounded-lg border border-emerald-500/35 bg-emerald-500/10 px-3.5 py-2.5 text-xs text-emerald-300">
              {notice}
            </div>
          )}

          {activeAction === "deposit" ? (
            <form onSubmit={handleDeposit} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-zinc-400 mb-1.5">
                  {t.selectMethod}
                </label>
                <div className="grid grid-cols-2 gap-2.5">
                  {["bKash", "Nagad"].map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => setMethod(m)}
                      className={`rounded-lg border py-2 text-xs font-bold transition ${
                        method === m
                          ? "border-emerald-500/45 bg-emerald-500/15 text-emerald-400"
                          : "border-zinc-800 bg-zinc-950 text-zinc-400 hover:text-white"
                      }`}
                    >
                      {getMethodLabel(m)}
                    </button>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border border-zinc-800/80 bg-zinc-950/80 p-3 text-[11px] text-zinc-400 leading-relaxed">
                {t.sendMoneyPrefix}{" "}
                <span className="text-white font-semibold">01700-000000</span>{" "}
                ({getMethodLabel(method)} {t.sendMoneySuffix}
              </div>

              <div>
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <label className="text-xs font-medium text-zinc-400">
                    {t.amountLabel}
                  </label>
                  <div className="flex items-center gap-1">
                    {QUICK_AMOUNTS.map((q) => (
                      <button
                        key={q}
                        type="button"
                        onClick={() => setAmount(String(q))}
                        className="rounded-md border border-zinc-800 bg-zinc-950 px-2 py-0.5 text-[10px] font-semibold text-zinc-300 hover:border-emerald-500/40 hover:text-emerald-400"
                      >
                        +{q}
                      </button>
                    ))}
                  </div>
                </div>
                <input
                  type="number"
                  min="20"
                  required
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder={t.amountPlaceholder}
                  className="w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:border-emerald-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-400 mb-1.5">
                  {t.senderPrefix} {getMethodLabel(method)} {t.senderSuffix}
                </label>
                <input
                  type="text"
                  value={senderNumber}
                  onChange={(e) => setSenderNumber(e.target.value)}
                  placeholder="01XXXXXXXXX"
                  className="w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:border-emerald-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-400 mb-1.5">
                  {t.trxIdLabel}
                </label>
                <input
                  type="text"
                  value={trxId}
                  onChange={(e) => setTrxId(e.target.value)}
                  placeholder={t.trxPlaceholder}
                  className="w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:border-emerald-500 focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-lg bg-emerald-500 py-2.5 text-xs font-extrabold tracking-wide text-zinc-950 uppercase hover:bg-emerald-400 transition"
              >
                {t.submitDeposit}
              </button>
            </form>
          ) : (
            <form onSubmit={handleWithdraw} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-zinc-400 mb-1.5">
                  {t.withdrawVia}
                </label>
                <div className="grid grid-cols-2 gap-2.5">
                  {["bKash", "Nagad"].map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => setWithdrawMethod(m)}
                      className={`rounded-lg border py-2 text-xs font-bold transition ${
                        withdrawMethod === m
                          ? "border-emerald-500/45 bg-emerald-500/15 text-emerald-400"
                          : "border-zinc-800 bg-zinc-950 text-zinc-400 hover:text-white"
                      }`}
                    >
                      {getMethodLabel(m)}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-400 mb-1.5">
                  {t.withdrawAmountLabel}
                </label>
                <input
                  type="number"
                  min="50"
                  required
                  value={withdrawAmount}
                  onChange={(e) => setWithdrawAmount(e.target.value)}
                  placeholder={t.withdrawPlaceholder}
                  className="w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:border-emerald-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-400 mb-1.5">
                  {t.receiverPrefix} {getMethodLabel(withdrawMethod)}{" "}
                  {t.receiverSuffix}
                </label>
                <input
                  type="text"
                  required
                  value={receiverNumber}
                  onChange={(e) => setReceiverNumber(e.target.value)}
                  placeholder="01XXXXXXXXX"
                  className="w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:border-emerald-500 focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-lg bg-emerald-500 py-2.5 text-xs font-extrabold tracking-wide text-zinc-950 uppercase hover:bg-emerald-400 transition"
              >
                {t.requestWithdraw}
              </button>
            </form>
          )}
        </div>

        {/* Right: Transaction History */}
        <div className="lg:col-span-7 rounded-2xl border border-zinc-800/90 bg-[#0c0e0d] p-6">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-base font-bold text-white">
              {t.recentActivity}
            </h2>
            <span className="text-xs text-zinc-400 tabular-nums">
              {transactions.length} {t.entries}
            </span>
          </div>

          <div className="divide-y divide-zinc-800/80">
            {transactions.map((tx) => {
              const isPositive = tx.amount > 0;
              return (
                <div
                  key={tx.id}
                  className="py-3.5 first:pt-0 last:pb-0 flex items-center justify-between gap-4"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-white">
                        {getText(tx.type)}
                      </span>
                      <span className="rounded bg-zinc-900 border border-zinc-800 px-2 py-0.5 text-[10px] text-zinc-400">
                        {getText(tx.method)}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs text-zinc-500 flex items-center gap-1.5">
                      <span>
                        {t.refLabel}: {tx.ref}
                      </span>
                      <span>·</span>
                      <Clock className="h-3 w-3 inline" />
                      <span>{getText(tx.time)}</span>
                    </p>
                  </div>

                  <div className="text-right shrink-0">
                    <p
                      className={`text-sm font-bold tabular-nums ${
                        isPositive ? "text-emerald-400" : "text-zinc-200"
                      }`}
                    >
                      {isPositive ? `+${tx.amount}` : tx.amount} {t.currency}
                    </p>
                    <p className="text-[11px] text-zinc-500">
                      {getText(tx.status)}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}