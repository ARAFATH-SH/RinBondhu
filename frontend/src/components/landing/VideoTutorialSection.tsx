"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  Calculator,
  CheckCircle2,
  FileCheck2,
  Mic,
  Pause,
  PhoneCall,
  Play,
  RotateCcw,
  Scale,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
} from "lucide-react";
import { formatDigits, formatTaka } from "@/lib/format";
import { useLanguage } from "@/lib/i18n";

interface TutorialStep {
  id: string;
  startSec: number;
  endSec: number;
  timestampBn: string;
  timestampEn: string;
  titleBn: string;
  titleEn: string;
  summaryBn: string;
  summaryEn: string;
  exampleBn: string;
  exampleEn: string;
  narrationBn: string;
  narrationEn: string;
  ctaHref: string;
  ctaLabelBn: string;
  ctaLabelEn: string;
}

const TOTAL_DURATION_SEC = 75;

const TUTORIAL_STEPS: TutorialStep[] = [
  {
    id: "voice-chat",
    startSec: 0,
    endSec: 15,
    timestampBn: "০:০০",
    timestampEn: "0:00",
    titleBn: "১. কথা বলে বা লিখে প্রশ্ন করুন",
    titleEn: "1. Ask by Voice or Text",
    summaryBn:
      "মাইক বোতামে চাপ দিয়ে বাংলায় বলুন আপনার কী ব্যবসা, কত আয় এবং কত টাকা লোন লাগবে।",
    summaryEn:
      "Tap the mic or type in Bangla or English to tell RinBondhu your business, income, and needed loan.",
    exampleBn:
      "উদাহরণ: “আমার মুদি দোকান, মাসে ৩০ হাজার আয়, ১ লাখ টাকা লোন দরকার।”",
    exampleEn:
      "Example: “I run a grocery shop, earn 30k monthly, and need a 1 lakh taka loan.”",
    narrationBn:
      "ধাপ এক: কথা বলে বা লিখে প্রশ্ন করুন। মাইক বোতামে চাপ দিয়ে সহজ বাংলায় বলুন আপনার ব্যবসা, মাসিক আয় ও কত টাকা লোন দরকার। ঋণবন্ধু সাথে সাথে যাচাইকৃত নিয়ম থেকে উত্তর দেবে এবং আপনার তথ্য ফর্মে বসিয়ে দেবে।",
    narrationEn:
      "Step one: Ask by voice or text. Tap the microphone and describe your business, monthly income, and loan need. RinBondhu replies like a real advisor using verified policies and fills your profile automatically.",
    ctaHref: "/chat",
    ctaLabelBn: "চ্যাট ও ভয়েস খুলুন",
    ctaLabelEn: "Open Chat & Voice",
  },
  {
    id: "emi-affordability",
    startSec: 15,
    endSec: 30,
    timestampBn: "০:১৫",
    timestampEn: "0:15",
    titleBn: "২. কিস্তি ও আয়ের চাপ যাচাই করুন",
    titleEn: "2. Check EMI & Affordability",
    summaryBn:
      "লোনের পরিমাণ ও সময়কাল দিলে মাসিক কিস্তি আপনার আয়ের মধ্যে নিরাপদ কি না তা দেখাবে।",
    summaryEn:
      "Enter your amount and tenure to verify whether the monthly EMI fits safely within your income.",
    exampleBn:
      "পরামর্শ: “মাসিক কিস্তি আয়ের ৩০% এর মধ্যে থাকলে শোধ করা সবচেয়ে নিরাপদ।”",
    exampleEn:
      "Tip: “Keeping monthly EMI within 30% of income ensures comfortable repayment.”",
    narrationBn:
      "ধাপ দুই: কিস্তি ও আয়ের চাপ যাচাই করুন। আপনার ব্যবসার ধরন, মাসিক আয় ও পরিশোধের মেয়াদ দিলে ঋণবন্ধু মাসিক কিস্তি হিসাব করে জানাবে কিস্তিটি নিরাপদ কি না, প্রয়োজনে সহজ মেয়াদের পরামর্শও দেবে।",
    narrationEn:
      "Step two: Check EMI and affordability. Set your business, monthly income, loan amount, and tenure. RinBondhu checks if the monthly installment is safe or suggests an easier tenure.",
    ctaHref: "/eligibility",
    ctaLabelBn: "কিস্তি ও যোগ্যতা দেখুন",
    ctaLabelEn: "Open EMI & Eligibility",
  },
  {
    id: "document-readiness",
    startSec: 30,
    endSec: 45,
    timestampBn: "০:৩০",
    timestampEn: "0:30",
    titleBn: "৩. কাগজপত্রের প্রস্তুতি দেখুন",
    titleEn: "3. Check Document Readiness",
    summaryBn:
      "NID, ট্রেড লাইসেন্স ও জামিনদার আছে কি না ‘আছে / নেই’ ক্লিক করে প্রস্তুতি জানুন।",
    summaryEn:
      "Click Yes or No for NID, Trade License, and guarantor to see readiness and how to collect missing papers.",
    exampleBn:
      "নির্দেশনা: “ট্রেড লাইসেন্স না থাকলে ইউনিয়ন পরিষদ বা পৌরসভা থেকে কীভাবে নেবেন তাও দেখায়।”",
    exampleEn:
      "Guide: “Missing a Trade License? RinBondhu shows the exact local office steps to get it.”",
    narrationBn:
      "ধাপ তিন: কাগজপত্রের প্রস্তুতি দেখুন। আপনার হাতে NID, ছবি, ট্রেড লাইসেন্স বা জামিনদারের কাগজ আছে কি না তা ক্লিক করুন। কোনো কাগজ না থাকলে কোথা থেকে তা সংগ্রহ করবেন তাও সহজ বাংলায় বলে দেবে।",
    narrationEn:
      "Step three: Check document readiness. Answer quick Yes or No prompts for NID, photos, Trade License, and guarantor. If anything is missing, you get step-by-step guidance on where to obtain it.",
    ctaHref: "/eligibility?step=documents",
    ctaLabelBn: "কাগজপত্র যাচাই করুন",
    ctaLabelEn: "Check Documents",
  },
  {
    id: "compare-schemes",
    startSec: 45,
    endSec: 60,
    timestampBn: "০:৪৫",
    timestampEn: "0:45",
    titleBn: "৪. সেরা ১–৩টি লোন তুলনা করুন",
    titleEn: "4. Compare Top Loan Schemes",
    summaryBn:
      "পাশাপাশি সুদ, কিস্তি ও মোট পরিশোধ দেখে কোন ব্যাংকে সবচেয়ে বেশি সাশ্রয় হবে তা বাছুন।",
    summaryEn:
      "Compare interest rate, monthly EMI, and total repayment side by side to spot the lowest-cost loan.",
    exampleBn:
      "তুলনা: “বাংলাদেশ ব্যাংক ৭% স্কিম নিলে চড়া সুদের তুলনায় প্রায় ৯,৬৪০ টাকা সাশ্রয় হয়।”",
    exampleEn:
      "Comparison: “Picking the 7% Bangladesh Bank CMSME scheme saves up to ৳ 9,640 in total interest.”",
    narrationBn:
      "ধাপ চার: সেরা ১ থেকে ৩টি লোন তুলনা করুন। ড্যাশবোর্ডে ব্র্যাক, আশা, এসএমই ফাউন্ডেশন ও বাংলাদেশ ব্যাংকের স্কিমগুলো পাশাপাশি দেখুন—কোন প্রতিষ্ঠানে সুদ ও মোট খরচ সবচেয়ে কম তা সহজেই বুঝতে পারবেন।",
    narrationEn:
      "Step four: Compare top loan schemes. View BRAC, ASA, SME Foundation, and Bangladesh Bank offers side by side to see annual rates, monthly EMI, and how much total interest you save.",
    ctaHref: "/features",
    ctaLabelBn: "সব সুবিধা নির্দেশিকা দেখুন",
    ctaLabelEn: "Explore All Features",
  },
  {
    id: "apply-and-reports",
    startSec: 60,
    endSec: 75,
    timestampBn: "১:০০",
    timestampEn: "1:00",
    titleBn: "৫. আবেদন করুন ও রিপোর্ট রাখুন",
    titleEn: "5. Apply & Track Reports",
    summaryBn:
      "সম্মতি দিয়ে ব্যাংক কলব্যাক চান অথবা প্রিন্টযোগ্য সারাংশ নিয়ে নিজে শাখায় যান ও রিপোর্ট দেখুন।",
    summaryEn:
      "Request a consented bank callback or print an anonymous branch sheet, then track or re-apply anytime.",
    exampleBn:
      "নিরাপদ পথ: “ফোন নম্বর না দিয়েও সারাংশ প্রিন্ট করে ব্যাংকে যেতে পারেন, অথবা কলব্যাক নিন।”",
    exampleEn:
      "Your choice: “Print an anonymous branch checklist without sharing your phone, or request a callback.”",
    narrationBn:
      "ধাপ পাঁচ: আবেদন করুন ও রিপোর্ট রাখুন। আপনি চাইলে সম্মতি দিয়ে ব্যাংক কর্মকর্তার কলব্যাক নিতে পারেন, অথবা ফোন নম্বর ছাড়াই প্রিন্টযোগ্য সারাংশ নিয়ে সরাসরি শাখায় যেতে পারেন। পরে আমার রিপোর্ট থেকে অবস্থা দেখা ও পুনরায় আবেদন করা যায়।",
    narrationEn:
      "Step five: Apply and track reports. Request a consented callback from a field officer, or print a branch summary anonymously. Review your application status and re-apply anytime in My Loan Report.",
    ctaHref: "/apply",
    ctaLabelBn: "আবেদন ও সারাংশ দেখুন",
    ctaLabelEn: "Go to Apply & Summary",
  },
];

function formatClock(totalSeconds: number, lang: "bn" | "en"): string {
  const clamped = Math.max(0, Math.min(TOTAL_DURATION_SEC, Math.floor(totalSeconds)));
  const mins = Math.floor(clamped / 60);
  const secs = clamped % 60;
  const raw = `${mins}:${String(secs).padStart(2, "0")}`;
  return formatDigits(raw, lang);
}

export function VideoTutorialSection() {
  const { lang, t } = useLanguage();
  const [elapsedSec, setElapsedSec] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [voiceGuideOn, setVoiceGuideOn] = useState(false);

  const lastSpokenStepIdRef = useRef<string | null>(null);

  const activeStepIndex = useMemo(() => {
    const idx = TUTORIAL_STEPS.findIndex(
      (step) => elapsedSec >= step.startSec && elapsedSec < step.endSec
    );
    return idx === -1 ? TUTORIAL_STEPS.length - 1 : idx;
  }, [elapsedSec]);

  const activeStep = TUTORIAL_STEPS[activeStepIndex] ?? TUTORIAL_STEPS[0];
  const stepElapsed = Math.max(0, elapsedSec - activeStep.startSec);
  const progressPct = Math.min(100, (elapsedSec / TOTAL_DURATION_SEC) * 100);
  const isFinished = elapsedSec >= TOTAL_DURATION_SEC;

  // Advance playback smoothly while playing
  useEffect(() => {
    if (!isPlaying) return;
    if (elapsedSec >= TOTAL_DURATION_SEC) {
      const stopId = window.setTimeout(() => setIsPlaying(false), 0);
      return () => window.clearTimeout(stopId);
    }
    const timer = window.setTimeout(() => {
      setElapsedSec((prev) => Math.min(TOTAL_DURATION_SEC, prev + 0.25));
    }, 250);
    return () => window.clearTimeout(timer);
  }, [isPlaying, elapsedSec]);

  // Speak step narration when Voice Guide is enabled and playing
  useEffect(() => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;

    if (!voiceGuideOn || !isPlaying) {
      window.speechSynthesis.cancel();
      lastSpokenStepIdRef.current = null;
      return;
    }

    if (lastSpokenStepIdRef.current === activeStep.id) return;
    lastSpokenStepIdRef.current = activeStep.id;

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(
      lang === "en" ? activeStep.narrationEn : activeStep.narrationBn
    );
    utterance.lang = lang === "en" ? "en-US" : "bn-BD";
    utterance.rate = 0.96;
    utterance.pitch = 1.0;
    window.speechSynthesis.speak(utterance);
  }, [voiceGuideOn, isPlaying, activeStep, lang]);

  // Cleanup speech synthesis on unmount
  useEffect(() => {
    return () => {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const handleTogglePlay = () => {
    if (isFinished) {
      lastSpokenStepIdRef.current = null;
      setElapsedSec(0);
      setIsPlaying(true);
      return;
    }
    setIsPlaying((prev) => !prev);
  };

  const handleSelectStep = (idx: number, autoStart = true) => {
    const target = TUTORIAL_STEPS[idx];
    if (!target) return;
    lastSpokenStepIdRef.current = null;
    setElapsedSec(target.startSec);
    if (autoStart) setIsPlaying(true);
  };

  const handlePrevStep = () => {
    const prevIdx = Math.max(0, activeStepIndex - 1);
    handleSelectStep(prevIdx, isPlaying);
  };

  const handleNextStep = () => {
    const nextIdx = Math.min(TUTORIAL_STEPS.length - 1, activeStepIndex + 1);
    handleSelectStep(nextIdx, isPlaying);
  };

  const handleSeekBarClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    lastSpokenStepIdRef.current = null;
    setElapsedSec(Math.round(ratio * TOTAL_DURATION_SEC));
  };

  return (
    <section
      aria-labelledby="video-tutorial-heading"
      className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7 space-y-6"
    >
      {/* Section Header */}
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-100 pb-4">
        <div className="max-w-3xl space-y-1.5">
          <h2
            id="video-tutorial-heading"
            className="font-display text-xl sm:text-2xl font-bold tracking-tight text-slate-900"
          >
            {t(
              "ভিডিও টিউটোরিয়াল: কীভাবে সফটওয়্যারটি ব্যবহার করবেন",
              "Video Tutorial: How to Use RinBondhu"
            )}
          </h2>
          <p className="text-sm leading-relaxed text-slate-600">
            {t(
              "নতুন ব্যবহারকারী বা উদ্যোক্তারা ১ মিনিট ১৫ সেকেন্ডের এই ইন্টারেক্টিভ ভিডিওটি চালিয়ে দেখে নিন কীভাবে কথা বলে, কিস্তি মেপে, কাগজ যাচাই করে ও লোন তুলনা করে আবেদন করবেন।",
              "Watch this quick 1:15 interactive walkthrough to see how to ask by voice, check EMI safety, verify documents, compare banks, and apply."
            )}
          </p>
        </div>

        <p className="text-xs font-semibold text-primary tabular-nums whitespace-nowrap shrink-0">
          {t(
            `মোট সময়: ${formatDigits("1:15", lang)} মিনিট · ${formatDigits(TUTORIAL_STEPS.length, lang)}টি ধাপ`,
            `Total: 1:15 min · ${TUTORIAL_STEPS.length} steps`
          )}
        </p>
      </div>

      {/* Player + Step Playlist Grid */}
      <div className="grid gap-6 lg:grid-cols-12 lg:items-stretch">
        {/* Left: Interactive Simulated Video Player */}
        <div className="lg:col-span-7 flex flex-col justify-between rounded-2xl bg-[#0b1526] p-4 sm:p-5 text-white border border-slate-800 space-y-4">
          {/* Player Top Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="rounded-lg bg-slate-800/90 border border-slate-700/80 px-3 py-1.5 text-xs font-semibold text-slate-100 whitespace-nowrap">
              {t(activeStep.titleBn, activeStep.titleEn)}
            </span>

            <button
              type="button"
              onClick={() => setVoiceGuideOn((prev) => !prev)}
              aria-pressed={voiceGuideOn}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                voiceGuideOn
                  ? "border-emerald-400/60 bg-emerald-500/20 text-emerald-200 hover:bg-emerald-500/30"
                  : "border-slate-700 bg-slate-800/80 text-slate-200 hover:bg-slate-800"
              }`}
            >
              {voiceGuideOn ? (
                <Volume2 className="h-3.5 w-3.5 text-emerald-300" aria-hidden="true" />
              ) : (
                <VolumeX className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
              )}
              <span>
                {voiceGuideOn
                  ? t("ভয়েস গাইড চালু আছে", "Voice Guide On")
                  : t("ভয়েস গাইড চালু করুন", "Enable Voice Guide")}
              </span>
            </button>
          </div>

          {/* Center Animated Screen Stage */}
          <div className="relative flex-1 min-h-[285px] sm:min-h-[310px] rounded-xl bg-[#dce2ea] p-4 sm:p-5 text-slate-900 flex flex-col justify-center overflow-hidden">
            {/* Step 1 Visual: Voice & Chat with human-like RinBondhu suggestion */}
            {activeStep.id === "voice-chat" && (
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <span
                    className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-primary transition-transform duration-300 ${
                      isPlaying && stepElapsed < 4 ? "scale-110 ring-4 ring-emerald-300/60" : ""
                    }`}
                  >
                    <Mic className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-sm font-bold text-slate-900">
                      {t("বাংলা ভয়েস ও চ্যাট ইনপুট", "Bangla Voice & Chat Input")}
                    </p>
                    <p className="text-xs text-slate-600">
                      {t("ব্যবহারকারীর প্রশ্ন", "User Question")}
                    </p>
                  </div>
                </div>

                <div className="rounded-xl border border-emerald-300 bg-emerald-50/90 px-4 py-3 text-xs sm:text-sm font-medium text-emerald-950">
                  {t(
                    "“আমার মুদি দোকান আছে, মাসে ৩০ হাজার আয়। ১ লাখ টাকা লোন পেতে কী কী কাগজ লাগবে?”",
                    "“I have a grocery shop, earn 30k monthly. What documents do I need for a 1 lakh loan?”"
                  )}
                </div>

                <div
                  className={`rounded-xl border border-slate-300 bg-white px-4 py-3 text-xs leading-relaxed text-slate-800 space-y-2 transition-opacity duration-300 ${
                    !isPlaying || stepElapsed >= 2.2 ? "opacity-100" : "opacity-55"
                  }`}
                >
                  <p>
                    <span className="font-bold text-primary">
                      {t("ঋণবন্ধু পরামর্শ:", "RinBondhu Suggestion:")}
                    </span>{" "}
                    {t(
                      "আপনার মুদি দোকানের জন্য ব্র্যাক দাবি ও আশা এসএমই সবচেয়ে উপযোগী। ১ লাখ টাকার ১২ মাসে কিস্তি পড়বে প্রায় ৯,২৬৩–৯,৪৫৬ টাকা। শুরু করতে NID, ২ কপি ছবি ও জামিনদারের NID রাখুন—আমি তথ্যগুলো ফর্মে বসিয়ে দিয়েছি।",
                      "For your grocery shop, BRAC Dabi and ASA SME fit best. For 1 lakh over 12 months, EMI is ~৳ 9,263–9,456. Keep your NID, 2 photos, and guarantor NID ready—I have pre-filled your profile."
                    )}
                  </p>
                  <p className="text-[11px] font-semibold text-slate-600 tabular-nums">
                    {t(
                      "স্বয়ংক্রিয় তথ্য: মুদি দোকান · আয় ৳ ৩০,০০০ · লোন ৳ ১,০০,০০০ · ১২ মাস",
                      "Auto-extracted: Grocery · Income ৳ 30,000 · Loan ৳ 100,000 · 12 mo"
                    )}
                  </p>
                </div>
              </div>
            )}

            {/* Step 2 Visual: EMI & Affordability Safe Check */}
            {activeStep.id === "emi-affordability" && (
              <div className="space-y-3.5">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-100 text-primary">
                      <Calculator className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-sm font-bold text-slate-900">
                        {t("কিস্তি ও আয়ের চাপ পরীক্ষা", "EMI & Income Safety Check")}
                      </p>
                      <p className="text-xs text-slate-600">
                        {t("স্বয়ংক্রিয় নির্ভুল হিসাব", "Deterministic calculation")}
                      </p>
                    </div>
                  </div>
                  <span className="rounded-md bg-emerald-100 border border-emerald-300 px-2.5 py-1 text-xs font-bold text-emerald-900">
                    {t("নিরাপদ কিস্তি", "Safe EMI")}
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-2.5">
                  <div className="rounded-lg bg-white border border-slate-200 p-2.5">
                    <p className="text-[11px] text-slate-500">{t("মাসিক আয়", "Monthly Income")}</p>
                    <p className="text-sm font-bold text-slate-900 tabular-nums">
                      {formatTaka(30000, false, lang)}
                    </p>
                  </div>
                  <div className="rounded-lg bg-white border border-slate-200 p-2.5">
                    <p className="text-[11px] text-slate-500">{t("লোনের পরিমাণ", "Loan Amount")}</p>
                    <p className="text-sm font-bold text-slate-900 tabular-nums">
                      {formatTaka(100000, false, lang)}
                    </p>
                  </div>
                  <div className="rounded-lg bg-white border border-emerald-300 p-2.5">
                    <p className="text-[11px] text-slate-500">{t("সম্ভাব্য কিস্তি", "Est. EMI")}</p>
                    <p className="text-sm font-bold text-primary tabular-nums">
                      {formatTaka(9263, false, lang)}
                    </p>
                  </div>
                </div>

                <div className="rounded-xl bg-white border border-slate-200 p-3 space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-slate-700">
                      {t("আয়ের তুলনায় কিস্তির চাপ", "EMI Burden vs. Income")}
                    </span>
                    <span className="font-bold text-primary tabular-nums">
                      {formatDigits("31%", lang)}
                    </span>
                  </div>
                  <div className="h-2.5 w-full rounded-full bg-slate-100 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-primary transition-all duration-500"
                      style={{ width: isPlaying && stepElapsed < 2 ? "14%" : "31%" }}
                    />
                  </div>
                  <p className="text-xs text-slate-700">
                    <span className="font-semibold text-primary">
                      {t("মানবিক পরামর্শ:", "Human Advice:")}
                    </span>{" "}
                    {t(
                      "এই কিস্তি আপনার সংসার খরচ চালানোর পরও সহজে শোধ করা যাবে। চাইলে মেয়াদ ১৮ মাস করলে কিস্তি আরও কমে ৳ ৬,৪৭৬ হবে।",
                      "This installment fits comfortably after household expenses. Extending to 18 months lowers it further to ৳ 6,476."
                    )}
                  </p>
                </div>
              </div>
            )}

            {/* Step 3 Visual: Document Checklist & Missing Guidance */}
            {activeStep.id === "document-readiness" && (
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-100 text-primary">
                      <FileCheck2 className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-sm font-bold text-slate-900">
                        {t("কাগজপত্রের প্রস্তুতি চেকলিস্ট", "Document Readiness Checklist")}
                      </p>
                      <p className="text-xs text-slate-600">
                        {t("প্রস্তুতি স্কোর: ৭৫%", "Readiness Score: 75%")}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  {[
                    {
                      bn: "জাতীয় পরিচয়পত্র (NID)",
                      en: "National ID (NID)",
                      ready: true,
                    },
                    {
                      bn: "পাসপোর্ট ছবি ও জামিনদারের NID",
                      en: "2 Photos & Guarantor NID",
                      ready: true,
                    },
                    {
                      bn: "হালনাগাদ ট্রেড লাইসেন্স",
                      en: "Updated Trade License",
                      ready: false,
                      hintBn: "ইউনিয়ন পরিষদ বা পৌরসভা অফিস থেকে সংগ্রহ করুন",
                      hintEn: "Obtain from your Union Parishad or Municipality office",
                    },
                  ].map((doc, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between gap-3 rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-xs"
                    >
                      <div>
                        <p className="font-semibold text-slate-900">
                          {lang === "en" ? doc.en : doc.bn}
                        </p>
                        {!doc.ready && (
                          <p className="text-[11px] text-amber-800">
                            {lang === "en" ? doc.hintEn : doc.hintBn}
                          </p>
                        )}
                      </div>
                      <span
                        className={`rounded-md px-2.5 py-1 font-semibold whitespace-nowrap ${
                          doc.ready
                            ? "bg-emerald-50 text-primary border border-emerald-200"
                            : "bg-amber-50 text-amber-900 border border-amber-200"
                        }`}
                      >
                        {doc.ready ? t("আছে ✓", "Ready ✓") : t("সংগ্রহযোগ্য", "Needed")}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Step 4 Visual: Side-by-Side Scheme Comparison */}
            {activeStep.id === "compare-schemes" && (
              <div className="space-y-3">
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-100 text-primary">
                    <Scale className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-sm font-bold text-slate-900">
                      {t("সেরা প্রতিষ্ঠানগুলোর পাশাপাশি তুলনা", "Side-by-Side Institution Comparison")}
                    </p>
                    <p className="text-xs text-slate-600">
                      {t("১ লাখ টাকা · ১২ মাস মেয়াদ", "৳ 100,000 · 12 months tenure")}
                    </p>
                  </div>
                </div>

                <div className="rounded-xl border border-slate-200 bg-white overflow-hidden text-xs">
                  <div className="grid grid-cols-4 bg-slate-100 px-3 py-2 font-semibold text-slate-700">
                    <span>{t("প্রতিষ্ঠান", "Lender")}</span>
                    <span className="text-right">{t("সুদ", "Rate")}</span>
                    <span className="text-right">{t("মাসিক কিস্তি", "EMI")}</span>
                    <span className="text-right">{t("প্রস্তুতি", "Ready")}</span>
                  </div>
                  <div className="divide-y divide-slate-100">
                    <div className="grid grid-cols-4 items-center px-3 py-2.5 bg-emerald-50/70 font-semibold text-emerald-950">
                      <span>{t("বাংলাদেশ ব্যাংক", "BB CMSME")}</span>
                      <span className="text-right tabular-nums">{formatDigits("7%", lang)}</span>
                      <span className="text-right tabular-nums text-primary">
                        {formatTaka(8653, false, lang)}
                      </span>
                      <span className="text-right tabular-nums">{formatDigits("80%", lang)}</span>
                    </div>
                    <div className="grid grid-cols-4 items-center px-3 py-2.5 text-slate-800">
                      <span>{t("আশা (ASA)", "ASA SME")}</span>
                      <span className="text-right tabular-nums">{formatDigits("20%", lang)}</span>
                      <span className="text-right tabular-nums">
                        {formatTaka(9263, false, lang)}
                      </span>
                      <span className="text-right tabular-nums">{formatDigits("80%", lang)}</span>
                    </div>
                    <div className="grid grid-cols-4 items-center px-3 py-2.5 text-slate-800">
                      <span>{t("ব্র্যাক দাবি", "BRAC Dabi")}</span>
                      <span className="text-right tabular-nums">{formatDigits("24%", lang)}</span>
                      <span className="text-right tabular-nums">
                        {formatTaka(9456, false, lang)}
                      </span>
                      <span className="text-right tabular-nums text-primary font-semibold">
                        {formatDigits("100%", lang)}
                      </span>
                    </div>
                  </div>
                </div>

                <p className="rounded-lg bg-white border border-emerald-200 px-3.5 py-2 text-xs text-slate-800">
                  <span className="font-bold text-primary">
                    {t("মানবিক প্রস্তাব:", "Smart Pick:")}
                  </span>{" "}
                  {t(
                    "ট্রেড লাইসেন্স থাকলে বাংলাদেশ ব্যাংক ৭% স্কিমে মোট ৳ ৯,৬৪০ কম সুদ পড়বে; আর দ্রুত ও সহজ কাগজে চাইলে ব্র্যাক দাবি ১০০% প্রস্তুত।",
                    "With a Trade License, BB 7% saves ৳ 9,640 total; if you want 100% ready docs right now, BRAC Dabi is ready today."
                  )}
                </p>
              </div>
            )}

            {/* Step 5 Visual: Apply (Callback vs Self-Visit) & My Loan Report */}
            {activeStep.id === "apply-and-reports" && (
              <div className="space-y-3">
                <div className="grid sm:grid-cols-2 gap-3">
                  <div className="rounded-xl border border-emerald-300 bg-white p-3.5 space-y-1.5">
                    <div className="flex items-center gap-2 text-xs font-bold text-primary">
                      <PhoneCall className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{t("ব্যাংক কলব্যাক অনুরোধ", "Bank Callback Request")}</span>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {t(
                        "সম্মতিসহ নাম, জেলা ও মোবাইল নম্বর দিলে শাখার মাঠকর্মী যোগাযোগ করবেন।",
                        "Share name, district & phone with consent for an officer callback."
                      )}
                    </p>
                  </div>

                  <div className="rounded-xl border border-slate-200 bg-white p-3.5 space-y-1.5">
                    <div className="flex items-center gap-2 text-xs font-bold text-slate-900">
                      <Building2 className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                      <span>{t("নিজে শাখায় যান (প্রিন্ট)", "Self-Visit Branch Sheet")}</span>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {t(
                        "ফোন বা NID না দিয়েই কিস্তি ও কাগজের সারাংশ প্রিন্ট করে নিয়ে যান।",
                        "Print your EMI & document sheet anonymously without phone or NID."
                      )}
                    </p>
                  </div>
                </div>

                <div className="rounded-xl border border-slate-200 bg-white px-4 py-3 flex items-center justify-between gap-3">
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-slate-900">
                      <CheckCircle2 className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                      <span>{t("আমার লোন রিপোর্ট (/reports)", "My Loan Report (/reports)")}</span>
                    </div>
                    <p className="text-xs text-slate-600">
                      {t(
                        "আবেদনের অবস্থা (নতুন → যোগাযোগ হয়েছে → অনুমোদিত) দেখুন ও ১ ক্লিকে পুনরায় ফর্ম পূরণ করুন।",
                        "Track live status (New → Contacted → Approved) and re-apply in one click."
                      )}
                    </p>
                  </div>
                  <span className="rounded-md bg-emerald-50 border border-emerald-200 px-2.5 py-1 text-[11px] font-semibold text-primary whitespace-nowrap shrink-0">
                    {t("সংরক্ষিত", "Saved")}
                  </span>
                </div>
              </div>
            )}

            {/* Center Gold Play Button Overlay when paused */}
            {!isPlaying && (
              <button
                type="button"
                onClick={handleTogglePlay}
                aria-label={t("টিউটোরিয়াল ভিডিও চালান", "Play tutorial video")}
                className="absolute inset-0 flex items-center justify-center bg-slate-950/15 hover:bg-slate-950/20 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
              >
                <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-amber-400 text-slate-950 shadow-lg transition-transform duration-150 hover:scale-105">
                  {isFinished ? (
                    <RotateCcw className="h-6 w-6" aria-hidden="true" />
                  ) : (
                    <Play className="h-6 w-6 fill-current ml-0.5" aria-hidden="true" />
                  )}
                </span>
              </button>
            )}
          </div>

          {/* Example Caption Strip */}
          <div className="rounded-xl border border-slate-800 bg-[#050d1a] px-4 py-2.5 text-center text-xs text-slate-200">
            {t(activeStep.exampleBn, activeStep.exampleEn)}
          </div>

          {/* Interactive Scrubber & Transport Controls */}
          <div className="space-y-3 pt-0.5">
            <div
              role="slider"
              tabIndex={0}
              aria-label={t("ভিডিওর সময় নির্বাচন করুন", "Seek tutorial timeline")}
              aria-valuemin={0}
              aria-valuemax={TOTAL_DURATION_SEC}
              aria-valuenow={Math.round(elapsedSec)}
              onClick={handleSeekBarClick}
              onKeyDown={(e) => {
                if (e.key === "ArrowRight") setElapsedSec((p) => Math.min(TOTAL_DURATION_SEC, p + 5));
                if (e.key === "ArrowLeft") setElapsedSec((p) => Math.max(0, p - 5));
              }}
              className="h-2 w-full cursor-pointer rounded-full bg-slate-700/80 overflow-hidden"
            >
              <div
                className="h-full rounded-full bg-amber-400 transition-all duration-200"
                style={{ width: `${progressPct}%` }}
              />
            </div>

            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleTogglePlay}
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-amber-400 px-3.5 text-xs font-bold text-slate-950 hover:bg-amber-300 transition-colors whitespace-nowrap cursor-pointer"
                >
                  {isPlaying ? (
                    <>
                      <Pause className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                      <span>{t("বিরতি", "Pause")}</span>
                    </>
                  ) : isFinished ? (
                    <>
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{t("আবার দেখুন", "Replay")}</span>
                    </>
                  ) : (
                    <>
                      <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                      <span>{t("ভিডিও দেখুন", "Watch Video")}</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handlePrevStep}
                  disabled={activeStepIndex === 0}
                  aria-label={t("আগের ধাপ", "Previous step")}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700 bg-slate-800/80 text-slate-200 hover:bg-slate-700 disabled:opacity-40 transition-colors cursor-pointer"
                >
                  <SkipBack className="h-3.5 w-3.5" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={handleNextStep}
                  disabled={activeStepIndex === TUTORIAL_STEPS.length - 1}
                  aria-label={t("পরের ধাপ", "Next step")}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700 bg-slate-800/80 text-slate-200 hover:bg-slate-700 disabled:opacity-40 transition-colors cursor-pointer"
                >
                  <SkipForward className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>

              <span className="text-xs font-mono font-medium text-slate-300 tabular-nums whitespace-nowrap">
                {formatClock(elapsedSec, lang)} / {formatClock(TOTAL_DURATION_SEC, lang)}
              </span>
            </div>
          </div>
        </div>

        {/* Right: Clickable 5-Step Walkthrough Playlist + Contextual CTA */}
        <div className="lg:col-span-5 flex flex-col justify-between space-y-3">
          <div className="space-y-2.5">
            {TUTORIAL_STEPS.map((step, idx) => {
              const isActive = idx === activeStepIndex;
              return (
                <button
                  key={step.id}
                  type="button"
                  onClick={() => handleSelectStep(idx, true)}
                  className={`w-full text-left rounded-xl border p-3.5 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                    isActive
                      ? "border-primary/60 bg-emerald-50/70"
                      : "border-slate-200 bg-white hover:border-emerald-300 hover:bg-slate-50/60"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <h3
                      className={`text-sm font-bold ${
                        isActive ? "text-primary" : "text-slate-900"
                      }`}
                    >
                      {t(step.titleBn, step.titleEn)}
                    </h3>
                    <span className="text-xs font-mono font-medium text-slate-500 tabular-nums shrink-0">
                      {lang === "en" ? step.timestampEn : step.timestampBn}
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    {t(step.summaryBn, step.summaryEn)}
                  </p>
                </button>
              );
            })}
          </div>

          <Link
            href={activeStep.ctaHref}
            className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#046c4e] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#035a41] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 whitespace-nowrap"
          >
            <span>{t(activeStep.ctaLabelBn, activeStep.ctaLabelEn)}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
