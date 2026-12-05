"use client";
import { useLanguage } from "@/lib/i18n";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  Play,
  Pause,
  RotateCcw,
  Mic,
  Calculator,
  FileCheck2,
  Scale,
  PhoneCall,
  Building2,
  CheckCircle2,
  Clock,
  ChevronRight,
} from "lucide-react";

// Keep the existing useLanguage import from your project.
// Example only — replace this path with your actual existing import:
// import { useLanguage } from "@/contexts/LanguageContext";


interface TutorialStep {
  id: string;
  titleBn: string;
  titleEn: string;
  descriptionBn: string;
  descriptionEn: string;
  exampleBn: string;
  exampleEn: string;
  startTime: number;
  endTime: number;
  ctaHref: string;
  ctaLabelBn: string;
  ctaLabelEn: string;
}

const TUTORIAL_STEPS: TutorialStep[] = [
  {
    id: "intro-guidelines",
    titleBn: "ধাপ ১: ইন্ট্রো ও নির্দেশিকা",
    titleEn: "Step 1: Introduction & Guidelines",
    descriptionBn:
      "RinBondhu হোমপেজের পরিচিতি এবং প্ল্যাটফর্ম ব্যবহারের নির্দেশিকা সম্পর্কে জানুন।",
    descriptionEn:
      "Explore the RinBondhu homepage and learn the platform guidelines.",
    exampleBn: "হোমপেজ ও ব্যবহার নির্দেশিকা",
    exampleEn: "Homepage & Platform Guidelines",
    startTime: 0,
    endTime: 39,
    ctaHref: "/",
    ctaLabelBn: "হোমপেজ দেখুন",
    ctaLabelEn: "Visit Homepage",
  },
  {
    id: "authentication",
    titleBn: "ধাপ ২: সাইন আপ ও সাইন ইন",
    titleEn: "Step 2: Sign Up & Sign In",
    descriptionBn:
      "নতুন অ্যাকাউন্ট তৈরি করুন অথবা আপনার বিদ্যমান অ্যাকাউন্টে লগইন করুন।",
    descriptionEn:
      "Create a new account or sign in to your existing account.",
    exampleBn: "অ্যাকাউন্ট তৈরি ও লগইন",
    exampleEn: "Account Registration & Login",
    startTime: 39,
    endTime: 65,
    ctaHref: "/",
    ctaLabelBn: "অ্যাকাউন্ট দেখুন",
    ctaLabelEn: "Explore Account",
  },
  {
    id: "dashboard-ai",
    titleBn: "ধাপ ৩: ড্যাশবোর্ড ও AI উপদেষ্টা",
    titleEn: "Step 3: Dashboard & AI Advisor",
    descriptionBn:
      "ব্যক্তিগত ড্যাশবোর্ড ব্যবহার করুন এবং AI উপদেষ্টার মাধ্যমে প্রয়োজনীয় পরামর্শ পান।",
    descriptionEn:
      "Explore your personal dashboard and get useful guidance from the AI advisor.",
    exampleBn: "ড্যাশবোর্ড ও AI সহায়তা",
    exampleEn: "Dashboard & AI Assistance",
    startTime: 65,
    endTime: 105,
    ctaHref: "/chat",
    ctaLabelBn: "AI উপদেষ্টার সঙ্গে কথা বলুন",
    ctaLabelEn: "Talk to AI Advisor",
  },
  {
    id: "emi-application",
    titleBn: "ধাপ ৪: কিস্তি, যোগ্যতা ও আবেদন",
    titleEn: "Step 4: EMI, Eligibility & Application",
    descriptionBn:
      "কিস্তি ও ঋণের যোগ্যতা যাচাই করে আপনার ঋণের আবেদন সম্পন্ন করুন।",
    descriptionEn:
      "Check your EMI and loan eligibility, then complete your application.",
    exampleBn: "কিস্তি হিসাব ও ঋণের আবেদন",
    exampleEn: "EMI Calculation & Loan Application",
    startTime: 105,
    endTime: 135,
    ctaHref: "/apply",
    ctaLabelBn: "আবেদন করুন",
    ctaLabelEn: "Apply Now",
  },
  {
    id: "reports",
    titleBn: "ধাপ ৫: আমার রিপোর্ট",
    titleEn: "Step 5: My Reports",
    descriptionBn:
      "আপনার ঋণ সংক্রান্ত রিপোর্ট এবং আবেদনের বর্তমান অবস্থা দেখুন।",
    descriptionEn:
      "View your loan reports and track your application status.",
    exampleBn: "আমার ঋণ রিপোর্ট",
    exampleEn: "My Loan Reports",
    startTime: 135,
    endTime: 148,
    ctaHref: "/",
    ctaLabelBn: "রিপোর্ট দেখুন",
    ctaLabelEn: "View Reports",
  },
  {
    id: "field-portal-outro",
    titleBn: "ধাপ ৬: ফিল্ড পোর্টাল ও আউট্রো",
    titleEn: "Step 6: Field Portal & Outro",
    descriptionBn:
      "ফিল্ড পোর্টালের কার্যক্রম দেখুন এবং RinBondhu টিউটোরিয়াল সম্পন্ন করুন।",
    descriptionEn:
      "Explore the field portal and complete the RinBondhu tutorial.",
    exampleBn: "ফিল্ড পোর্টাল ও সমাপ্তি",
    exampleEn: "Field Portal & Conclusion",
    startTime: 148,
    endTime: 172,
    ctaHref: "/",
    ctaLabelBn: "হোমে ফিরে যান",
    ctaLabelEn: "Back to Home",
  },
];



function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds)) return "0:00";

  const safeSeconds = Math.max(0, Math.floor(seconds));
  const minutes = Math.floor(safeSeconds / 60);
  const remainingSeconds = safeSeconds % 60;

  return `${minutes}:${String(remainingSeconds).padStart(2, "0")}`;
}

function formatDigits(value: string, lang: "bn" | "en"): string {
  if (lang !== "bn") return value;

  const banglaDigits = "০১২৩৪৫৬৭৮৯";

  return value.replace(/\d/g, (digit) =>
    banglaDigits[Number(digit)]
  );
}

export function VideoTutorialSection() {
  const { lang, t } = useLanguage();

  const videoRef = useRef<HTMLVideoElement>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [videoError, setVideoError] = useState(false);


  const activeStepIndex = useMemo(() => {
    const index = TUTORIAL_STEPS.findIndex((step, i) => {
      const isLastStep = i === TUTORIAL_STEPS.length - 1;

      return (
        currentTime >= step.startTime &&
        (
          currentTime < step.endTime ||
          (isLastStep && currentTime <= step.endTime)
        )
      );
    });

    return index === -1
      ? TUTORIAL_STEPS.length - 1
      : index;
  }, [currentTime]);

  const activeStep = TUTORIAL_STEPS[activeStepIndex];


  const progress = duration
    ? Math.min(100, (currentTime / duration) * 100)
    : 0;

  const isFinished = duration > 0 && currentTime >= duration;

  useEffect(() => {
    const video = videoRef.current;

    if (!video) return;

    const handleTimeUpdate = () => {
      setCurrentTime(video.currentTime);
    };

    const handleLoadedMetadata = () => {
      setDuration(video.duration);
      setVideoError(false);
    };

    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);

    const handleEnded = () => {
      setIsPlaying(false);
      setCurrentTime(video.duration);
    };

    const handleError = () => {
      setVideoError(true);
      setIsPlaying(false);
    };

    video.addEventListener("timeupdate", handleTimeUpdate);
    video.addEventListener("loadedmetadata", handleLoadedMetadata);
    video.addEventListener("play", handlePlay);
    video.addEventListener("pause", handlePause);
    video.addEventListener("ended", handleEnded);
    video.addEventListener("error", handleError);

    return () => {
      video.removeEventListener("timeupdate", handleTimeUpdate);
      video.removeEventListener("loadedmetadata", handleLoadedMetadata);
      video.removeEventListener("play", handlePlay);
      video.removeEventListener("pause", handlePause);
      video.removeEventListener("ended", handleEnded);
      video.removeEventListener("error", handleError);
    };
  }, []);

  const handleTogglePlay = async () => {
    const video = videoRef.current;

    if (!video) return;

    try {
      if (video.paused) {
        if (video.ended) {
          video.currentTime = 0;
        }

        await video.play();
      } else {
        video.pause();
      }
    } catch (error) {
      console.error("Unable to play tutorial video:", error);
    }
  };

  
  const handleSelectStep = async (index: number) => {
    const video = videoRef.current;
    const selectedStep = TUTORIAL_STEPS[index];

    if (!video || !duration || !selectedStep) return;

    const targetTime = selectedStep.startTime;

    video.currentTime = targetTime;
    setCurrentTime(targetTime);

    try {
      await video.play();
    } catch (error) {
      console.error("Unable to play selected tutorial step:", error);
    }
  };


  const handleSeek = (event: React.ChangeEvent<HTMLInputElement>) => {
    const video = videoRef.current;

    if (!video || !duration) return;

    const nextTime = Number(event.target.value);

    video.currentTime = nextTime;
    setCurrentTime(nextTime);
  };

  const handlePreviousStep = () => {
    if (activeStepIndex > 0) {
      handleSelectStep(activeStepIndex - 1);
    }
  };

  const handleNextStep = () => {
    if (activeStepIndex < TUTORIAL_STEPS.length - 1) {
      handleSelectStep(activeStepIndex + 1);
    }
  };

  return (
    <section
      aria-labelledby="video-tutorial-heading"
      className="space-y-6 rounded-2xl border border-slate-200 bg-white p-5 sm:p-7"
    >
      {/* Section Header */}
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-100 pb-4">
        <div className="max-w-3xl space-y-1.5">
          <h2
            id="video-tutorial-heading"
            className="font-display text-xl font-bold tracking-tight text-slate-900 sm:text-2xl"
          >
            {t(
              "ভিডিও টিউটোরিয়াল: কীভাবে সফটওয়্যারটি ব্যবহার করবেন",
              "Video Tutorial: How to Use RinBondhu"
            )}
          </h2>

          <p className="text-sm leading-relaxed text-slate-600">
            {t(
              "ভিডিওটি দেখে জেনে নিন কীভাবে কথা বলে, কিস্তি মেপে, কাগজ যাচাই করে ও লোন তুলনা করে আবেদন করবেন।",
              "Watch the tutorial to learn how to ask questions, calculate installments, verify documents, compare loans, and apply."
            )}
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs font-semibold text-primary">
          <Clock className="h-4 w-4" aria-hidden="true" />

          <span className="tabular-nums">
            {duration
              ? `${formatDigits(formatTime(duration), lang)} ${
                  lang === "bn" ? "মিনিট" : "min"
                }`
              : lang === "bn"
                ? "ভিডিও লোড হচ্ছে"
                : "Loading video"}
            {" · "}
            {formatDigits(String(TUTORIAL_STEPS.length), lang)}
            {lang === "bn" ? "টি ধাপ" : " steps"}
          </span>
        </div>
      </div>

      {/* Player + Playlist */}
      <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
        {/* Video Player */}
        <div className="space-y-4 rounded-2xl border border-slate-800 bg-[#0b1526] p-3 text-white sm:p-5 lg:col-span-7">
          {/* Player Header */}
          <div className="flex items-center justify-between gap-3">
            <span className="rounded-lg border border-slate-700 bg-slate-800/90 px-3 py-1.5 text-xs font-semibold text-slate-100">
              {t(activeStep.titleBn, activeStep.titleEn)}
            </span>

            <span className="text-xs tabular-nums text-slate-400">
              {formatDigits(formatTime(currentTime), lang)}
              {" / "}
              {formatDigits(formatTime(duration), lang)}
            </span>
          </div>

          {/* Actual Video */}
          <div className="relative aspect-video overflow-hidden rounded-xl bg-black">
            <video
              ref={videoRef}
              className="h-full w-full object-contain"
              preload="metadata"
              playsInline
              controls
              poster="/images/rinbondhu-tutorial-poster.jpg"
              onClick={() => {
                // Native video controls handle playback.
              }}
            >
              <source
                src="/videos/rinbondhu-tutorial.webm"
                type="video/webm"
              />

              <source
                src="/videos/rinbondhu-tutorial.mp4"
                type="video/mp4"
              />

              {t(
                "আপনার ব্রাউজার ভিডিও প্লে সমর্থন করে না।",
                "Your browser does not support HTML5 video."
              )}
            </video>

            {videoError && (
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-950/90 p-5 text-center">
                <p className="text-sm font-semibold text-white">
                  {t(
                    "ভিডিও লোড করা যায়নি",
                    "Unable to load the video"
                  )}
                </p>

                <p className="mt-2 text-xs text-slate-300">
                  {t(
                    "ভিডিও ফাইলের path এবং format পরীক্ষা করুন।",
                    "Please check the video file paths and formats."
                  )}
                </p>

                <button
                  type="button"
                  onClick={() => {
                    const video = videoRef.current;

                    if (!video) return;

                    setVideoError(false);
                    video.load();
                  }}
                  className="mt-4 rounded-lg bg-amber-400 px-4 py-2 text-xs font-bold text-slate-950 hover:bg-amber-300"
                >
                  {t("আবার চেষ্টা করুন", "Try Again")}
                </button>
              </div>
            )}
          </div>

          {/* Current Step Information */}
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2">
              <p className="text-sm font-bold text-white">
                {t(activeStep.titleBn, activeStep.titleEn)}
              </p>

              <span className="rounded-md bg-emerald-500/15 px-2.5 py-1 text-[11px] font-semibold text-emerald-300">
                {formatDigits(
                  `${activeStepIndex + 1}/${TUTORIAL_STEPS.length}`,
                  lang
                )}
              </span>
            </div>

            <p className="text-xs leading-relaxed text-slate-300">
              {t(activeStep.descriptionBn, activeStep.descriptionEn)}
            </p>
          </div>

          {/* Custom Timeline */}
          <div className="space-y-2">
            <input
              type="range"
              min={0}
              max={duration || 1}
              step={0.1}
              value={Math.min(currentTime, duration || 1)}
              onChange={handleSeek}
              disabled={!duration}
              aria-label={t(
                "ভিডিওর সময় নির্বাচন করুন",
                "Seek video"
              )}
              className="h-2 w-full cursor-pointer accent-amber-400 disabled:cursor-not-allowed"
            />

            <div className="flex items-center justify-between text-[11px] text-slate-400">
              <span>{formatDigits(formatTime(currentTime), lang)}</span>
              <span>{formatDigits(formatTime(duration), lang)}</span>
            </div>
          </div>

          {/* Custom Transport Controls */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-800 pt-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleTogglePlay}
                disabled={!duration}
                className="inline-flex h-9 items-center gap-2 rounded-lg bg-amber-400 px-4 text-xs font-bold text-slate-950 transition-colors hover:bg-amber-300 disabled:opacity-50"
              >
                {isPlaying ? (
                  <>
                    <Pause className="h-3.5 w-3.5" />
                    {t("বিরতি", "Pause")}
                  </>
                ) : isFinished ? (
                  <>
                    <RotateCcw className="h-3.5 w-3.5" />
                    {t("আবার দেখুন", "Replay")}
                  </>
                ) : (
                  <>
                    <Play className="h-3.5 w-3.5 fill-current" />
                    {t("ভিডিও দেখুন", "Play")}
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handlePreviousStep}
                disabled={!duration || activeStepIndex === 0}
                aria-label={t("আগের ধাপ", "Previous step")}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700 bg-slate-800 text-slate-200 hover:bg-slate-700 disabled:opacity-40"
              >
                <ChevronRight className="h-4 w-4 rotate-180" />
              </button>

              <button
                type="button"
                onClick={handleNextStep}
                disabled={
                  !duration ||
                  activeStepIndex === TUTORIAL_STEPS.length - 1
                }
                aria-label={t("পরের ধাপ", "Next step")}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700 bg-slate-800 text-slate-200 hover:bg-slate-700 disabled:opacity-40"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>

            <span className="text-[11px] text-slate-400">
              {t("ভিডিও টিউটোরিয়াল", "RinBondhu Tutorial")}
            </span>
          </div>
        </div>

        {/* Step Playlist */}
        <div className="space-y-3 lg:col-span-5">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-sm font-bold text-slate-900">
              {t("ভিডিওর ধাপসমূহ", "Tutorial Chapters")}
            </h3>

            <span className="text-xs text-slate-500">
              {formatDigits(String(TUTORIAL_STEPS.length), lang)}
              {lang === "bn" ? "টি ধাপ" : " steps"}
            </span>
          </div>

          <div className="space-y-2">
            {TUTORIAL_STEPS.map((step, index) => {
              const isActive = index === activeStepIndex;
              const startTime = step.startTime;

              return (
                <button
                  key={step.id}
                  type="button"
                  onClick={() => handleSelectStep(index)}
                  disabled={!duration}
                  aria-current={isActive ? "step" : undefined}
                  className={`group flex w-full items-start gap-3 rounded-xl border p-3 text-left transition-all disabled:cursor-not-allowed disabled:opacity-60 ${
                    isActive
                      ? "border-emerald-300 bg-emerald-50 shadow-sm"
                      : "border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50"
                  }`}
                >
                  {/* Step Number */}
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-xs font-bold ${
                      isActive
                        ? "bg-primary text-white"
                        : "bg-slate-100 text-slate-600 group-hover:bg-slate-200"
                    }`}
                  >
                    {formatDigits(String(index + 1), lang)}
                  </span>

                  {/* Step Details */}
                  <span className="min-w-0 flex-1 space-y-1">
                    <span
                      className={`block text-xs font-bold ${
                        isActive ? "text-primary" : "text-slate-800"
                      }`}
                    >
                      {t(step.titleBn, step.titleEn)}
                    </span>

                    <span className="block text-[11px] leading-relaxed text-slate-500">
                      {t(step.descriptionBn, step.descriptionEn)}
                    </span>

                    <span className="flex items-center gap-1 pt-0.5 text-[10px] font-medium tabular-nums text-slate-400">
                      <Clock className="h-3 w-3" />
                      {duration
                        ? formatDigits(formatTime(startTime), lang)
                        : "--:--"}
                    </span>
                  </span>

                  {/* Active Indicator */}
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center">
                    {isActive ? (
                      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-emerald-100 text-primary">
                        <Play className="h-3.5 w-3.5 fill-current" />
                      </span>
                    ) : (
                      <Play className="h-4 w-4 text-slate-300 transition-colors group-hover:text-primary" />
                    )}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Playlist Footer */}
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <div className="flex items-start gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-100 text-primary">
                <CheckCircle2 className="h-5 w-5" />
              </span>

              <div className="space-y-1">
                <p className="text-xs font-bold text-slate-900">
                  {t("সহজেই শুরু করুন", "Get Started with RinBondhu")}
                </p>

                <p className="text-[11px] leading-relaxed text-slate-600">
                  {t(
                    "টিউটোরিয়াল শেষ হলে আপনার প্রয়োজন অনুযায়ী আবেদন শুরু করতে পারবেন।",
                    "After watching the tutorial, you can start an application based on your needs."
                  )}
                </p>

                <a
                  href={activeStep.ctaHref}
                  className="inline-flex items-center gap-1 pt-1 text-xs font-bold text-primary hover:underline"
                >
                  {t(activeStep.ctaLabelBn, activeStep.ctaLabelEn)}
                  <ChevronRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
