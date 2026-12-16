import React from 'react';
import { UI_COPY } from '../data/i18n';
import type { UiLanguage } from '../types/story';

export type AppSection = 'studio' | 'reader' | 'saved';

interface HeaderProps {
  lang: UiLanguage;
  activeSection: AppSection;
  onNavigate: (section: AppSection) => void;
  savedCount: number;
  hasActiveProject: boolean;
  onQuickCreate: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  lang,
  activeSection,
  onNavigate,
  savedCount,
  hasActiveProject,
  onQuickCreate,
}) => {
  const t = UI_COPY[lang];

  return (
    <header className="border-b border-purple-500/20 bg-[#060409]/95 backdrop-blur-md lg:sticky lg:top-0 lg:z-30">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-4 py-3 sm:px-6 lg:py-3.5">
        {/* Zone 1: Single text element wordmark */}
        <button
          type="button"
          onClick={() => onNavigate('studio')}
          className="font-display-bn text-lg sm:text-xl font-bold tracking-wide text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 rounded-md px-1 py-1"
        >
          Horror Story AI
        </button>

        {/* Zone 2: Concise single-line desktop navigation links */}
        <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-purple-200/70">
          <button
            type="button"
            onClick={() => onNavigate('studio')}
            className={`whitespace-nowrap shrink-0 py-1.5 transition-colors hover:text-white ${
              activeSection === 'studio'
                ? 'text-white underline decoration-purple-400 underline-offset-8'
                : ''
            }`}
          >
            {t.navStudio}
          </button>
          <button
            type="button"
            onClick={() => onNavigate('reader')}
            disabled={!hasActiveProject}
            className={`whitespace-nowrap shrink-0 py-1.5 transition-colors ${
              !hasActiveProject
                ? 'text-purple-200/30 cursor-not-allowed'
                : activeSection === 'reader'
                  ? 'text-white underline decoration-purple-400 underline-offset-8'
                  : 'hover:text-white'
            }`}
          >
            {t.navWorkspace}
          </button>
          <button
            type="button"
            onClick={() => onNavigate('saved')}
            className={`whitespace-nowrap shrink-0 py-1.5 transition-colors hover:text-white tabular-nums ${
              activeSection === 'saved'
                ? 'text-white underline decoration-purple-400 underline-offset-8'
                : ''
            }`}
          >
            {t.navSaved} ({savedCount})
          </button>
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onQuickCreate}
            className="min-h-[40px] rounded-lg bg-purple-600 px-4 py-2 text-xs sm:text-sm font-semibold text-white shadow-[0_0_20px_-4px_rgba(168,85,247,0.65)] transition-all hover:bg-purple-500 active:scale-[0.98] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
          >
            {t.newStoryBtn}
          </button>
        </div>
      </div>
    </header>
  );
};
