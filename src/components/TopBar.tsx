import React, { useState, useRef, useEffect } from 'react';
import { Bell, Check } from 'lucide-react';
import { Language, translations } from '../translations';
import { NextearnLogoMark } from './NextearnIcons';

interface TopBarProps {
  lang: Language;
  onLanguageChange: (lang: Language) => void;
  unreadCount: number;
  onMarkAllRead: () => void;
  onLogoClick: () => void;
}

export function TopBar({
  lang,
  onLanguageChange,
  unreadCount,
  onMarkAllRead,
  onLogoClick,
}: TopBarProps) {
  const t = translations[lang];
  const [notifOpen, setNotifOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleOutsideClick(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setNotifOpen(false);
      }
    }
    if (notifOpen) {
      document.addEventListener('mousedown', handleOutsideClick);
    }
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, [notifOpen]);

  return (
    <header className="sticky top-0 z-40 w-full bg-[#031c12]/92 backdrop-blur-md border-b border-emerald-500/15">
      {/* Subtle top-right emerald light accent matching header atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -top-12 left-1/2 -translate-x-1/2 w-72 h-24 rounded-full bg-emerald-500/15 blur-2xl" />
      </div>

      <div className="relative mx-auto flex h-[60px] max-w-5xl items-center justify-between gap-3 px-4 sm:px-6">
        {/* Left: Nextearn Logo + Brand Name + Tagline */}
        <button
          type="button"
          onClick={onLogoClick}
          className="flex items-center gap-2.5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 rounded-xl shrink-0"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#072c1d] border border-emerald-400/35 shadow-[0_0_16px_rgba(30,227,124,0.22)]">
            <NextearnLogoMark className="h-6 w-6" />
          </div>
          <div className="min-w-0">
            <div className="text-[19px] sm:text-xl font-bold tracking-tight text-white leading-none">
              {t.brandName}
            </div>
            <div className="mt-1 text-[10.5px] sm:text-[11.5px] font-medium text-emerald-100/75 leading-none whitespace-nowrap">
              {t.brandTagline}
            </div>
          </div>
        </button>

        {/* Right: EN / বাংলা Switcher + Notification Bell */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0" ref={dropdownRef}>
          <div
            role="group"
            aria-label="Language switcher"
            className="flex items-center rounded-full bg-[#06291a] border border-emerald-400/35 p-0.5 shadow-inner"
          >
            <button
              type="button"
              onClick={() => onLanguageChange('en')}
              className={`min-h-[30px] rounded-full px-3 py-1 text-xs font-bold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                lang === 'en'
                  ? 'bg-[#1ee37c] text-[#022414] shadow-[0_0_12px_rgba(30,227,124,0.45)]'
                  : 'text-white/90 hover:text-white'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => onLanguageChange('bn')}
              className={`min-h-[30px] rounded-full px-3 py-1 text-xs font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                lang === 'bn'
                  ? 'bg-[#1ee37c] text-[#022414] shadow-[0_0_12px_rgba(30,227,124,0.45)]'
                  : 'text-white/90 hover:text-white'
              }`}
            >
              বাংলা
            </button>
          </div>

          <div className="relative">
            <button
              type="button"
              onClick={() => setNotifOpen((prev) => !prev)}
              aria-label={t.notifications.title}
              aria-expanded={notifOpen}
              className="relative flex h-10 w-10 items-center justify-center rounded-full text-white/95 hover:bg-emerald-500/15 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
            >
              <Bell className="h-[22px] w-[22px] stroke-[1.9]" />
              {unreadCount > 0 && (
                <span className="absolute right-1 top-1 flex h-[17px] min-w-[17px] items-center justify-center rounded-full bg-[#ef233c] px-1 text-[10px] font-bold leading-none text-white ring-2 ring-[#031c12] tabular-nums">
                  {unreadCount}
                </span>
              )}
            </button>

            {notifOpen && (
              <div className="absolute right-0 mt-2 w-72 sm:w-80 rounded-2xl nextearn-card p-4 shadow-2xl z-50">
                <div className="flex items-center justify-between border-b border-emerald-400/15 pb-2.5">
                  <span className="text-sm font-bold text-white">{t.notifications.title}</span>
                  {unreadCount > 0 && (
                    <button
                      type="button"
                      onClick={() => {
                        onMarkAllRead();
                      }}
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#1ee37c] hover:text-emerald-300 cursor-pointer"
                    >
                      <Check className="h-3.5 w-3.5" />
                      {t.notifications.markAllRead}
                    </button>
                  )}
                </div>
                <div className="pt-3">
                  {unreadCount > 0 ? (
                    <div className="rounded-xl bg-emerald-950/60 border border-emerald-500/20 p-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-[#1ee37c]">
                          {t.notifications.itemTitle}
                        </span>
                        <span className="text-[10px] text-emerald-100/55">
                          {t.notifications.itemTime}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-emerald-50/80 leading-relaxed">
                        {t.notifications.itemBody}
                      </p>
                    </div>
                  ) : (
                    <p className="py-3 text-center text-xs text-emerald-100/65">
                      {t.notifications.empty}
                    </p>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
