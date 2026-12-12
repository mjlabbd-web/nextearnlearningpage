import React, { useState } from 'react';
import { ChevronRight, Building2, UserPlus } from 'lucide-react';
import { Language, translations } from '../translations';
import {
  GradCapIcon,
  HeadsetSupportIcon,
  TelegramPlaneIcon,
} from './NextearnIcons';

export type LearningModalType =
  | 'paths'
  | 'videos'
  | 'certificates'
  | 'support'
  | 'telegram'
  | 'youtube'
  | null;

interface LearningPageProps {
  lang: Language;
  onOpenModal: (modal: LearningModalType) => void;
}

const BANNER_IMAGE_PATH = '/src/assets/images/nextearn_hq_banner_1797077699014.jpg';
const FEATURE_BANNER_PATH = '/assets/aistudio/file_000000008784821195507af7db0e0407_3281684c.png';

export function LearningPage({ lang, onOpenModal }: LearningPageProps) {
  const t = translations[lang];
  const [imgError, setImgError] = useState(false);
  const [featureBannerError, setFeatureBannerError] = useState(false);

  return (
    <main className="relative pb-10">
      {/* Decorative subtle curved light arcs matching the dark emerald background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-[240px] bottom-0 overflow-hidden"
      >
        <svg
          viewBox="0 0 800 900"
          fill="none"
          className="mx-auto h-full w-full max-w-5xl opacity-30"
          preserveAspectRatio="none"
        >
          <path
            d="M-120 180 C 180 60, 560 40, 920 260"
            stroke="url(#arcGrad1)"
            strokeWidth="1.2"
          />
          <path
            d="M-80 280 C 240 160, 620 140, 940 380"
            stroke="url(#arcGrad1)"
            strokeWidth="1"
          />
          <path
            d="M-60 430 C 260 320, 600 320, 920 520"
            stroke="url(#arcGrad1)"
            strokeWidth="1"
          />
          <defs>
            <linearGradient id="arcGrad1" x1="0" y1="0" x2="800" y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0" stopColor="#10b981" stopOpacity="0" />
              <stop offset="0.5" stopColor="#34d399" stopOpacity="0.45" />
              <stop offset="1" stopColor="#10b981" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Hero Building Banner */}
      <section className="relative mx-auto w-full max-w-5xl overflow-hidden md:rounded-b-3xl">
        <div className="relative h-[225px] sm:h-[290px] md:h-[330px] w-full bg-[#063220]">
          {!imgError ? (
            <img
              src={BANNER_IMAGE_PATH}
              alt="Nextearn Corporate Headquarters Building"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="h-full w-full object-cover object-center"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#073a25] via-[#052a1b] to-[#021910] text-emerald-200/80">
              <Building2 className="h-12 w-12 text-[#1ee37c]/75" />
              <span className="mt-2 text-sm font-semibold tracking-wide">Nextearn HQ</span>
            </div>
          )}

          {/* Sky-blue (Akashi) Sign Up Icon CTA in the middle of the banner */}
          <a
            href="https://nextearn.click/register?inviteCode=662849018"
            target="_blank"
            rel="noopener noreferrer"
            aria-label={lang === 'bn' ? 'সাইন আপ করুন' : 'Sign Up'}
            className="absolute left-1/2 top-1/2 z-20 -translate-x-1/2 -translate-y-1/2 inline-flex items-center gap-2 rounded-full border border-sky-200/80 bg-gradient-to-r from-[#38bdf8] via-[#0ea5e9] to-[#0284c7] px-5 py-2.5 text-sm font-bold text-white shadow-[0_0_26px_rgba(56,189,248,0.6),0_10px_24px_rgba(0,0,0,0.45)] transition-transform duration-200 hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300 whitespace-nowrap"
          >
            <UserPlus className="h-5 w-5 shrink-0" />
            <span>{lang === 'bn' ? 'সাইন আপ' : 'Sign Up'}</span>
          </a>

          {/* Seamless dark emerald fade at the bottom of the building banner */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-24 sm:h-28 bg-gradient-to-b from-transparent via-[#032617]/75 to-[#032718]"
          />
        </div>
      </section>

      {/* Main Content Container */}
      <div className="relative z-10 mx-auto max-w-2xl lg:max-w-4xl px-4 sm:px-6 -mt-6">
        {/* Nextearn Learning Badge Pill */}
        <div className="flex justify-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-[#073220]/90 px-4 py-1.5 shadow-[0_6px_22px_rgba(0,0,0,0.4)] backdrop-blur-md">
            <GradCapIcon className="h-[18px] w-[18px] shrink-0" />
            <span className="text-xs sm:text-[13px] font-semibold tracking-wide text-white whitespace-nowrap">
              {t.learningPill}
            </span>
          </div>
        </div>

        {/* Hero Heading & Subtitle */}
        <div className="mt-3.5 text-center">
          <h1 className="text-[28px] sm:text-4xl md:text-[42px] font-extrabold leading-[1.14] tracking-tight text-white [text-wrap:balance]">
            {t.heroLine1}
            <span className="block text-[#1ee37c]">{t.heroLine2}</span>
          </h1>
          <p className="mx-auto mt-3 max-w-md sm:max-w-lg whitespace-pre-line text-[13.5px] sm:text-[15px] leading-relaxed text-emerald-50/85">
            {t.heroSubtitle}
          </p>
        </div>

        {/* Custom Nextearn Feature Banner */}
        <section aria-label="Nextearn Grow Earn Together Banner" className="mt-5 sm:mt-6">
          <button
            type="button"
            onClick={() => onOpenModal('paths')}
            className="group relative block w-full overflow-hidden rounded-[22px] sm:rounded-[26px] border border-emerald-400/25 bg-[#052819] shadow-[0_14px_34px_-10px_rgba(0,0,0,0.55),0_0_24px_rgba(16,185,129,0.14)] transition-all duration-200 hover:border-emerald-300/45 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 cursor-pointer"
          >
            {!featureBannerError ? (
              <img
                src={FEATURE_BANNER_PATH}
                alt="Nextearn — Grow, Earn, Together"
                referrerPolicy="no-referrer"
                onError={() => setFeatureBannerError(true)}
                className="block w-full h-auto max-h-[210px] sm:max-h-[250px] object-cover object-center transition-transform duration-300 group-hover:scale-[1.015]"
              />
            ) : (
              <div className="flex h-36 w-full flex-col items-center justify-center bg-gradient-to-r from-[#063320] via-[#0a4a2f] to-[#063320] px-4 text-center">
                <span className="text-xl font-extrabold tracking-tight text-white">
                  Next<span className="text-[#1ee37c]">earn</span>
                </span>
                <span className="mt-1 text-xs font-medium text-emerald-100/80">
                  Grow · Earn · Together
                </span>
              </div>
            )}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-[22px] sm:rounded-[26px] shadow-[inset_0_0_26px_rgba(3,30,19,0.5)] ring-1 ring-inset ring-emerald-300/20"
            />
          </button>
        </section>

        {/* Action Cards Stack */}
        <section aria-label="Support and community channels" className="mt-3.5 space-y-3">
          {/* Card 1: Customer Service */}
          <button
            type="button"
            onClick={() => onOpenModal('support')}
            className="nextearn-card nextearn-card-interactive flex w-full items-center justify-between gap-3.5 rounded-[20px] px-4 py-3.5 sm:px-5 sm:py-4 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
          >
            <div className="flex items-center gap-3.5 min-w-0">
              <div className="icon-emerald-orb flex h-12 w-12 shrink-0 items-center justify-center rounded-full">
                <HeadsetSupportIcon className="h-6 w-6" />
              </div>
              <div className="min-w-0">
                <h2 className="text-[15.5px] sm:text-[17px] font-bold text-white leading-snug truncate">
                  {t.cards.customerServiceTitle}
                </h2>
                <p className="mt-0.5 text-[12px] sm:text-[13px] text-emerald-50/75 leading-snug">
                  {t.cards.customerServiceDesc}
                </p>
              </div>
            </div>
            <ChevronRight className="h-5 w-5 shrink-0 text-white/90" />
          </button>

          {/* Card 2: Telegram Group */}
          <div
            onClick={() => onOpenModal('telegram')}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onOpenModal('telegram');
              }
            }}
            className="nextearn-card nextearn-card-interactive flex w-full items-center justify-between gap-3 rounded-[20px] px-4 py-3.5 sm:px-5 sm:py-4 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
          >
            <div className="flex items-center gap-3.5 min-w-0">
              <div className="telegram-orb flex h-12 w-12 shrink-0 items-center justify-center rounded-full">
                <TelegramPlaneIcon className="h-6 w-6 -translate-x-0.5" />
              </div>
              <div className="min-w-0">
                <h2 className="text-[15.5px] sm:text-[17px] font-bold text-white leading-snug truncate">
                  {t.cards.telegramTitle}
                </h2>
                <p className="mt-0.5 text-[12px] sm:text-[13px] text-emerald-50/75 leading-snug">
                  {t.cards.telegramDesc}
                </p>
              </div>
            </div>
            <a
              href="https://t.me/+yzQsUnEiVFsyNWJl"
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="cta-emerald-pill inline-flex min-h-[38px] shrink-0 items-center gap-1 rounded-full px-3.5 sm:px-4 py-2 text-xs sm:text-[13px] font-bold text-white whitespace-nowrap transition-transform active:scale-95 cursor-pointer"
            >
              <span>{t.cards.telegramCta}</span>
              <ChevronRight className="h-4 w-4 stroke-[2.5]" />
            </a>
          </div>

          {/* Card 3: Official Channel */}
          <div
            onClick={() => onOpenModal('youtube')}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onOpenModal('youtube');
              }
            }}
            className="nextearn-card nextearn-card-interactive flex w-full items-center justify-between gap-3 rounded-[20px] px-4 py-3.5 sm:px-5 sm:py-4 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
          >
            <div className="flex items-center gap-3.5 min-w-0">
              <div className="telegram-orb flex h-12 w-12 shrink-0 items-center justify-center rounded-full">
                <TelegramPlaneIcon className="h-6 w-6 -translate-x-0.5" />
              </div>
              <div className="min-w-0">
                <h2 className="text-[15.5px] sm:text-[17px] font-bold text-white leading-snug truncate">
                  {t.cards.channelTitle}
                </h2>
                <p className="mt-0.5 text-[12px] sm:text-[13px] text-emerald-50/75 leading-snug">
                  {t.cards.channelDesc}
                </p>
              </div>
            </div>
            <a
              href="https://t.me/nextearn_official_channel"
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="cta-emerald-pill inline-flex min-h-[38px] shrink-0 items-center gap-1 rounded-full px-3.5 sm:px-4 py-2 text-xs sm:text-[13px] font-bold text-white whitespace-nowrap transition-transform active:scale-95 cursor-pointer"
            >
              <span>{t.cards.channelCta}</span>
              <ChevronRight className="h-4 w-4 stroke-[2.5]" />
            </a>
          </div>
        </section>
      </div>
    </main>
  );
}
