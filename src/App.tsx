import React, { useState, useEffect } from 'react';
import { Language } from './translations';
import { TopBar } from './components/TopBar';
import { LearningPage, LearningModalType } from './components/LearningPage';
import { ActionModals } from './components/ActionModals';

const STORAGE_LESSONS_KEY = 'nextearn_completed_lessons';
const STORAGE_LANG_KEY = 'nextearn_lang';

export default function App() {
  const [lang, setLang] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_LANG_KEY);
      return saved === 'bn' ? 'bn' : 'en';
    } catch {
      return 'en';
    }
  });

  const [unreadCount, setUnreadCount] = useState<number>(1);
  const [activeModal, setActiveModal] = useState<LearningModalType>(null);
  const [completedLessons, setCompletedLessons] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_LESSONS_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_LANG_KEY, lang);
    } catch {
      // Ignore storage failures
    }
  }, [lang]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_LESSONS_KEY, JSON.stringify(completedLessons));
    } catch {
      // Ignore storage failures
    }
  }, [completedLessons]);

  const handleToggleLesson = (id: string) => {
    setCompletedLessons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  return (
    <div className="nextearn-bg min-h-screen w-full text-white flex flex-col">
      <TopBar
        lang={lang}
        onLanguageChange={setLang}
        unreadCount={unreadCount}
        onMarkAllRead={() => setUnreadCount(0)}
        onLogoClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      />

      <div className="flex-1">
        <LearningPage lang={lang} onOpenModal={setActiveModal} />
      </div>

      <ActionModals
        modal={activeModal}
        lang={lang}
        completedLessons={completedLessons}
        onToggleLesson={handleToggleLesson}
        onClose={() => setActiveModal(null)}
      />
    </div>
  );
}
