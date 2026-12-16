import React from 'react';
import { Bookmark, BookOpen, Sparkles } from 'lucide-react';
import { UI_COPY } from '../data/i18n';
import type { UiLanguage } from '../types/story';
import type { AppSection } from './Header';

interface MobileBottomNavProps {
  lang: UiLanguage;
  activeSection: AppSection;
  onNavigate: (section: AppSection) => void;
  savedCount: number;
  hasActiveProject: boolean;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({
  lang,
  activeSection,
  onNavigate,
  savedCount,
  hasActiveProject,
}) => {
  const t = UI_COPY[lang];

  return (
    <nav
      aria-label="Mobile Navigation"
      className="fixed bottom-0 left-0 right-0 z-40 border-t border-purple-500/25 bg-[#090510]/95 backdrop-blur-md pb-safe lg:hidden"
    >
      <div className="grid grid-cols-3 h-14 items-center">
        <button
          type="button"
          onClick={() => onNavigate('studio')}
          className={`flex flex-col items-center justify-center min-h-[44px] transition-colors ${
            activeSection === 'studio'
              ? 'text-purple-400'
              : 'text-purple-200/60 hover:text-purple-100'
          }`}
        >
          <Sparkles className="h-5 w-5" />
          <span className="mt-0.5 text-[11px] font-medium whitespace-nowrap">
            {t.navStudio}
          </span>
        </button>

        <button
          type="button"
          onClick={() => hasActiveProject && onNavigate('reader')}
          disabled={!hasActiveProject}
          className={`flex flex-col items-center justify-center min-h-[44px] transition-colors ${
            !hasActiveProject
              ? 'text-purple-200/25 cursor-not-allowed'
              : activeSection === 'reader'
                ? 'text-purple-400'
                : 'text-purple-200/60 hover:text-purple-100'
          }`}
        >
          <BookOpen className="h-5 w-5" />
          <span className="mt-0.5 text-[11px] font-medium whitespace-nowrap">
            {t.navWorkspace}
          </span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('saved')}
          className={`flex flex-col items-center justify-center min-h-[44px] transition-colors ${
            activeSection === 'saved'
              ? 'text-purple-400'
              : 'text-purple-200/60 hover:text-purple-100'
          }`}
        >
          <Bookmark className="h-5 w-5" />
          <span className="mt-0.5 text-[11px] font-medium whitespace-nowrap tabular-nums">
            {t.navSaved} ({savedCount})
          </span>
        </button>
      </div>
    </nav>
  );
};
