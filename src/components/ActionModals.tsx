import React, { useState } from 'react';
import { X, CheckCircle2, Play, Copy, Check, Send, ExternalLink, Award } from 'lucide-react';
import { Language, translations } from '../translations';
import { LearningModalType } from './LearningPage';
import {
  BookFeatureIcon,
  CertificateSealIcon,
  HeadsetSupportIcon,
  TelegramPlaneIcon,
  VideoLessonIcon,
} from './NextearnIcons';

interface ActionModalsProps {
  modal: LearningModalType;
  lang: Language;
  completedLessons: string[];
  onToggleLesson: (id: string) => void;
  onClose: () => void;
}

const LEARNING_MODULES = {
  en: [
    { id: 'm1', title: '01. Smart Saving & Daily Growth Basics', lessons: 4, duration: 12 },
    { id: 'm2', title: '02. Understanding Risk & Compound Returns', lessons: 5, duration: 18 },
    { id: 'm3', title: '03. Building a Balanced Long-Term Plan', lessons: 6, duration: 22 },
  ],
  bn: [
    { id: 'm1', title: '০১. স্মার্ট সেভিংস ও দৈনিক গ্রোথ বেসিকস', lessons: 4, duration: 12 },
    { id: 'm2', title: '০২. ঝুঁকি ব্যবস্থাপনা ও কম্পাউন্ড রিটার্ন', lessons: 5, duration: 18 },
    { id: 'm3', title: '০৩. দীর্ঘমেয়াদী সুষম পরিকল্পনা তৈরি', lessons: 6, duration: 22 },
  ],
};

const VIDEO_LESSONS = {
  en: [
    { id: 'v1', title: 'Getting Started with Nextearn Dashboard', duration: 6 },
    { id: 'v2', title: 'How to Track Weekly Milestones', duration: 8 },
    { id: 'v3', title: 'Portfolio Protection & Smart Rules', duration: 11 },
  ],
  bn: [
    { id: 'v1', title: 'Nextearn ড্যাশবোর্ড ব্যবহার শুরু করুন', duration: 6 },
    { id: 'v2', title: 'সাপ্তাহিক মাইলফলক কীভাবে ট্র্যাক করবেন', duration: 8 },
    { id: 'v3', title: 'পোর্টফোলিও সুরক্ষা ও স্মার্ট নিয়মাবলি', duration: 11 },
  ],
};

export function ActionModals({
  modal,
  lang,
  completedLessons,
  onToggleLesson,
  onClose,
}: ActionModalsProps) {
  const t = translations[lang];
  const [supportText, setSupportText] = useState('');
  const [supportSent, setSupportSent] = useState(false);
  const [copied, setCopied] = useState(false);

  if (!modal) return null;

  const handleCopy = (text: string) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const handleSupportSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!supportText.trim()) return;
    setSupportSent(true);
    setSupportText('');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/65 backdrop-blur-sm p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="w-full sm:max-w-lg rounded-t-3xl sm:rounded-3xl nextearn-card border border-emerald-400/25 p-5 sm:p-6 shadow-2xl max-h-[85vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drag handle on mobile */}
        <div className="mx-auto mb-3 h-1.5 w-10 rounded-full bg-emerald-400/30 sm:hidden" />

        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            {modal === 'paths' && (
              <div className="icon-emerald-orb flex h-11 w-11 shrink-0 items-center justify-center rounded-full">
                <BookFeatureIcon className="h-5 w-5" />
              </div>
            )}
            {modal === 'videos' && (
              <div className="icon-emerald-orb flex h-11 w-11 shrink-0 items-center justify-center rounded-full">
                <VideoLessonIcon className="h-5 w-5" />
              </div>
            )}
            {modal === 'certificates' && (
              <div className="icon-emerald-orb flex h-11 w-11 shrink-0 items-center justify-center rounded-full">
                <CertificateSealIcon className="h-5 w-5" />
              </div>
            )}
            {modal === 'support' && (
              <div className="icon-emerald-orb flex h-11 w-11 shrink-0 items-center justify-center rounded-full">
                <HeadsetSupportIcon className="h-5 w-5" />
              </div>
            )}
            {modal === 'telegram' && (
              <div className="telegram-orb flex h-11 w-11 shrink-0 items-center justify-center rounded-full">
                <TelegramPlaneIcon className="h-5 w-5 -translate-x-0.5" />
              </div>
            )}
            {modal === 'youtube' && (
              <div className="telegram-orb flex h-11 w-11 shrink-0 items-center justify-center rounded-full">
                <TelegramPlaneIcon className="h-5 w-5 -translate-x-0.5" />
              </div>
            )}

            <div>
              <h3 className="text-lg font-bold text-white">
                {modal === 'paths' && t.modals.pathsTitle}
                {modal === 'videos' && t.modals.videosTitle}
                {modal === 'certificates' && t.modals.certificatesTitle}
                {modal === 'support' && t.modals.supportTitle}
                {modal === 'telegram' && t.modals.telegramModalTitle}
                {modal === 'youtube' && t.modals.youtubeModalTitle}
              </h3>
              <p className="mt-0.5 text-xs text-emerald-100/75 leading-relaxed">
                {modal === 'paths' && t.modals.pathsSubtitle}
                {modal === 'videos' && t.modals.videosSubtitle}
                {modal === 'certificates' && t.modals.certificatesSubtitle}
                {modal === 'support' && t.modals.supportSubtitle}
                {modal === 'telegram' && t.modals.telegramModalBody}
                {modal === 'youtube' && t.modals.youtubeModalBody}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={t.modals.close}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-950/80 text-emerald-100/80 hover:text-white border border-emerald-500/20 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="mt-5 space-y-3">
          {modal === 'paths' &&
            LEARNING_MODULES[lang].map((mod) => {
              const done = completedLessons.includes(mod.id);
              return (
                <div
                  key={mod.id}
                  className="flex items-center justify-between gap-3 rounded-2xl bg-[#042416]/85 border border-emerald-500/20 p-3.5"
                >
                  <div>
                    <div className="text-sm font-semibold text-white">{mod.title}</div>
                    <div className="mt-1 text-xs text-emerald-100/65 tabular-nums">
                      {mod.lessons} lessons · {mod.duration} {t.modals.duration}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onToggleLesson(mod.id)}
                    className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                      done
                        ? 'bg-[#1ee37c]/20 text-[#1ee37c] border border-[#1ee37c]/40'
                        : 'cta-emerald-pill text-white'
                    }`}
                  >
                    {done ? t.modals.completed : t.modals.markComplete}
                  </button>
                </div>
              );
            })}

          {modal === 'videos' &&
            VIDEO_LESSONS[lang].map((vid) => {
              const done = completedLessons.includes(vid.id);
              return (
                <div
                  key={vid.id}
                  className="flex items-center justify-between gap-3 rounded-2xl bg-[#042416]/85 border border-emerald-500/20 p-3.5"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/15 text-[#1ee37c]">
                      <Play className="h-4 w-4 fill-current" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-sm font-semibold text-white truncate">{vid.title}</div>
                      <div className="mt-0.5 text-xs text-emerald-100/65 tabular-nums">
                        {vid.duration} {t.modals.duration}
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onToggleLesson(vid.id)}
                    className={`inline-flex shrink-0 items-center gap-1 rounded-full px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                      done
                        ? 'bg-[#1ee37c]/20 text-[#1ee37c] border border-[#1ee37c]/40'
                        : 'bg-emerald-900/70 text-white hover:bg-emerald-800/80 border border-emerald-400/25'
                    }`}
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    <span>{done ? t.modals.completed : t.modals.markComplete}</span>
                  </button>
                </div>
              );
            })}

          {modal === 'certificates' && (
            <div className="rounded-2xl bg-[#042416]/85 border border-emerald-500/20 p-4 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500/15 border border-emerald-400/30 text-[#1ee37c]">
                <Award className="h-7 w-7" />
              </div>
              <div className="mt-3 text-base font-bold text-white tabular-nums">
                {completedLessons.length} / 6
              </div>
              <p className="mt-1 text-xs text-emerald-100/75">
                {lang === 'en'
                  ? 'Complete all 6 path modules & video lessons to unlock your verified Nextearn certificate.'
                  : 'ভেরিফাইড Nextearn সার্টিফিকেট পেতে ৬টি মডিউল ও ভিডিও লেসন সম্পন্ন করুন।'}
              </p>
              <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-emerald-950">
                <div
                  className="h-full rounded-full bg-[#1ee37c] transition-all duration-300"
                  style={{ width: `${Math.min(100, Math.round((completedLessons.length / 6) * 100))}%` }}
                />
              </div>
            </div>
          )}

          {modal === 'support' && (
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2 rounded-2xl bg-[#042416] border border-emerald-500/25 px-3.5 py-2.5">
                <span className="text-xs sm:text-sm font-medium text-emerald-100/90 truncate">
                  @nextearnsupport24_7hours
                </span>
                <button
                  type="button"
                  onClick={() => handleCopy('https://t.me/nextearnsupport24_7hours')}
                  className="inline-flex shrink-0 items-center gap-1 rounded-full bg-emerald-500/15 border border-emerald-400/30 px-3 py-1 text-xs font-semibold text-[#1ee37c] cursor-pointer"
                >
                  {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                  <span>{copied ? t.modals.copied : t.modals.copyHandle}</span>
                </button>
              </div>
              <a
                href="https://t.me/nextearnsupport24_7hours"
                target="_blank"
                rel="noopener noreferrer"
                className="cta-emerald-pill flex w-full items-center justify-center gap-2 rounded-full py-2.5 text-sm font-bold text-white"
              >
                <span>{t.modals.openAction}</span>
                <ExternalLink className="h-4 w-4" />
              </a>
              <form onSubmit={handleSupportSubmit} className="space-y-3 pt-1">
                {supportSent ? (
                  <div className="rounded-2xl bg-emerald-500/15 border border-emerald-400/30 p-4 text-center text-sm text-[#1ee37c] font-medium">
                    {t.modals.supportSent}
                  </div>
                ) : (
                  <>
                    <textarea
                      rows={3}
                      value={supportText}
                      onChange={(e) => setSupportText(e.target.value)}
                      placeholder={t.modals.supportPlaceholder}
                      className="w-full rounded-2xl bg-[#042416] border border-emerald-500/25 p-3 text-sm text-white placeholder:text-emerald-100/45 focus:outline-none focus:border-[#1ee37c]"
                    />
                    <button
                      type="submit"
                      className="flex w-full items-center justify-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-950/70 py-2.5 text-sm font-semibold text-white hover:bg-emerald-900/70 cursor-pointer"
                    >
                      <Send className="h-4 w-4" />
                      <span>{t.modals.supportSend}</span>
                    </button>
                  </>
                )}
              </form>
            </div>
          )}

          {(modal === 'telegram' || modal === 'youtube') && (
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2 rounded-2xl bg-[#042416] border border-emerald-500/25 px-3.5 py-2.5">
                <span className="text-xs sm:text-sm font-medium text-emerald-100/90 truncate">
                  {modal === 'telegram'
                    ? 'https://t.me/+yzQsUnEiVFsyNWJl'
                    : 'https://t.me/nextearn_official_channel'}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    handleCopy(
                      modal === 'telegram'
                        ? 'https://t.me/+yzQsUnEiVFsyNWJl'
                        : 'https://t.me/nextearn_official_channel',
                    )
                  }
                  className="inline-flex shrink-0 items-center gap-1 rounded-full bg-emerald-500/15 border border-emerald-400/30 px-3 py-1 text-xs font-semibold text-[#1ee37c] cursor-pointer"
                >
                  {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                  <span>{copied ? t.modals.copied : t.modals.copyHandle}</span>
                </button>
              </div>
              <a
                href={
                  modal === 'telegram'
                    ? 'https://t.me/+yzQsUnEiVFsyNWJl'
                    : 'https://t.me/nextearn_official_channel'
                }
                target="_blank"
                rel="noopener noreferrer"
                className="cta-emerald-pill flex w-full items-center justify-center gap-2 rounded-full py-2.5 text-sm font-bold text-white"
              >
                <span>{t.modals.openAction}</span>
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
