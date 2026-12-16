import React from 'react';
import { Clock, Film, Globe, Loader2, Sparkles } from 'lucide-react';
import { HERO_BANNER_IMAGE, STORY_CATEGORIES, STORY_DURATIONS } from '../data/categories';
import { UI_COPY } from '../data/i18n';
import type { StoryCategoryId, StoryDuration, StoryFormat, UiLanguage } from '../types/story';
import { ResilientImage } from './ResilientImage';

interface StoryStudioFormProps {
  lang: UiLanguage;
  onChangeLang: (lang: UiLanguage) => void;
  selectedCategory: StoryCategoryId;
  onSelectCategory: (id: StoryCategoryId) => void;
  selectedDuration: StoryDuration;
  onSelectDuration: (duration: StoryDuration) => void;
  selectedFormat: StoryFormat;
  onSelectFormat: (format: StoryFormat) => void;
  customIdea: string;
  onChangeCustomIdea: (value: string) => void;
  isGenerating: boolean;
  errorMessage: string | null;
  onGenerate: () => void;
}

export const StoryStudioForm: React.FC<StoryStudioFormProps> = ({
  lang,
  onChangeLang,
  selectedCategory,
  onSelectCategory,
  selectedDuration,
  onSelectDuration,
  selectedFormat,
  onSelectFormat,
  customIdea,
  onChangeCustomIdea,
  isGenerating,
  errorMessage,
  onGenerate,
}) => {
  const t = UI_COPY[lang];
  const activeCategoryObj =
    STORY_CATEGORIES.find((c) => c.id === selectedCategory) ?? STORY_CATEGORIES[0];
  const samples =
    lang === 'bn' ? activeCategoryObj.samplePromptsBn : activeCategoryObj.samplePromptsEn;

  const handleFormatChange = (format: StoryFormat) => {
    onSelectFormat(format);
    if (format === 'shorts' && (selectedDuration === '3m' || selectedDuration === '5m')) {
      onSelectDuration('1m');
    }
  };

  return (
    <section className="space-y-5">
      {/* Language Switcher Toolbar */}
      <div className="flex items-center justify-between gap-3 rounded-xl border border-purple-500/20 bg-[#0d0816] px-3.5 py-2">
        <div className="flex items-center gap-2 text-xs text-purple-200/80">
          <Globe className="h-4 w-4 text-purple-400 shrink-0" />
          <span>{lang === 'bn' ? 'অ্যাপের ভাষা' : 'Interface Language'}</span>
        </div>
        <div className="flex items-center gap-1 rounded-lg bg-[#060409] p-1 border border-purple-500/20">
          <button
            type="button"
            onClick={() => onChangeLang('bn')}
            className={`min-h-[34px] rounded-md px-3 py-1 text-xs font-semibold transition-colors whitespace-nowrap ${
              lang === 'bn'
                ? 'bg-purple-600 text-white shadow-[0_0_12px_rgba(168,85,247,0.5)]'
                : 'text-purple-200/70 hover:text-white'
            }`}
          >
            বাংলা
          </button>
          <button
            type="button"
            onClick={() => onChangeLang('en')}
            className={`min-h-[34px] rounded-md px-3 py-1 text-xs font-semibold transition-colors whitespace-nowrap ${
              lang === 'en'
                ? 'bg-purple-600 text-white shadow-[0_0_12px_rgba(168,85,247,0.5)]'
                : 'text-purple-200/70 hover:text-white'
            }`}
          >
            English
          </button>
        </div>
      </div>

      {/* Hero Banner */}
      <div className="relative overflow-hidden rounded-2xl border border-purple-500/25 bg-[#0f091a] shadow-[0_0_32px_-12px_rgba(168,85,247,0.35)]">
        <div className="relative aspect-[16/9] sm:aspect-[21/9] lg:aspect-[16/9] w-full">
          <ResilientImage
            src={HERO_BANNER_IMAGE}
            alt={t.heroTitle}
            className="h-full w-full object-cover"
            fallbackTitle="Horror Story AI"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#060409] via-[#060409]/70 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
            <p className="text-xs font-medium text-purple-300 mb-1">{t.heroKicker}</p>
            <h1 className="font-display-bn text-xl sm:text-2xl font-bold leading-snug text-white text-balance">
              {t.heroTitle}
            </h1>
            <p className="mt-1.5 text-xs sm:text-sm text-purple-100/75 leading-relaxed max-w-xl">
              {t.heroSubtitle}
            </p>
          </div>
        </div>
      </div>

      {/* Format & Duration Controls */}
      <div className="rounded-2xl border border-purple-500/20 bg-[#0d0816] p-4 sm:p-5 space-y-4">
        <div>
          <h2 className="text-sm font-semibold text-white mb-2.5 flex items-center gap-2">
            <Film className="h-4 w-4 text-purple-400 shrink-0" />
            <span>{t.formatHeading}</span>
          </h2>
          <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-[#060409] border border-purple-500/20">
            <button
              type="button"
              onClick={() => handleFormatChange('full')}
              className={`min-h-[44px] rounded-lg px-3 py-2 text-xs sm:text-sm font-semibold transition-all whitespace-nowrap ${
                selectedFormat === 'full'
                  ? 'bg-purple-600 text-white shadow-[0_0_16px_-3px_rgba(168,85,247,0.65)]'
                  : 'text-purple-200/70 hover:text-white'
              }`}
            >
              {t.formatFull}
            </button>
            <button
              type="button"
              onClick={() => handleFormatChange('shorts')}
              className={`min-h-[44px] rounded-lg px-3 py-2 text-xs sm:text-sm font-semibold transition-all whitespace-nowrap ${
                selectedFormat === 'shorts'
                  ? 'bg-purple-600 text-white shadow-[0_0_16px_-3px_rgba(168,85,247,0.65)]'
                  : 'text-purple-200/70 hover:text-white'
              }`}
            >
              {t.formatShorts}
            </button>
          </div>
          {selectedFormat === 'shorts' ? (
            <p className="mt-2 text-xs text-purple-300/80 leading-relaxed">{t.shortsHint}</p>
          ) : null}
        </div>

        {/* 4 Durations: 30s, 1m, 3m, 5m */}
        <div className="pt-3 border-t border-purple-500/15">
          <h2 className="text-sm font-semibold text-white mb-2.5 flex items-center gap-2">
            <Clock className="h-4 w-4 text-purple-400 shrink-0" />
            <span>{t.durationHeading}</span>
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {STORY_DURATIONS.map((item) => {
              const isDisabled =
                selectedFormat === 'shorts' && (item.value === '3m' || item.value === '5m');
              const isActive = selectedDuration === item.value;
              return (
                <button
                  key={item.value}
                  type="button"
                  disabled={isDisabled}
                  onClick={() => onSelectDuration(item.value)}
                  className={`min-h-[54px] rounded-xl border px-3 py-2 text-left transition-all ${
                    isActive
                      ? 'border-purple-400 bg-purple-600/20 text-white shadow-[0_0_16px_-5px_rgba(168,85,247,0.65)]'
                      : isDisabled
                        ? 'border-purple-500/10 bg-[#060409]/40 text-purple-200/30 cursor-not-allowed'
                        : 'border-purple-500/15 bg-[#060409] text-purple-100/80 hover:border-purple-400/50'
                  }`}
                >
                  <div className="text-sm font-semibold tabular-nums whitespace-nowrap">
                    {lang === 'bn' ? item.labelBn : item.labelEn}
                  </div>
                  <div className="text-[11px] text-purple-200/60 truncate">
                    {lang === 'bn' ? item.scenesHintBn : item.scenesHintEn}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* 6 Story Categories */}
      <div className="space-y-3">
        <div className="flex items-baseline justify-between gap-2 px-1">
          <h2 className="text-base font-semibold text-white">{t.categoryHeading}</h2>
          <span className="text-xs text-purple-300/80 whitespace-nowrap">
            {lang === 'bn' ? activeCategoryObj.labelBn : activeCategoryObj.labelEn}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-3">
          {STORY_CATEGORIES.map((cat) => {
            const isSelected = cat.id === selectedCategory;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => onSelectCategory(cat.id)}
                className={`group relative overflow-hidden rounded-2xl border text-left transition-all min-h-[84px] ${
                  isSelected
                    ? 'border-purple-400 bg-[#170f28] shadow-[0_0_20px_-6px_rgba(168,85,247,0.55)]'
                    : 'border-purple-500/15 bg-[#0d0816] hover:border-purple-400/40'
                }`}
              >
                <div className="flex items-stretch h-full">
                  <div className="relative w-22 sm:w-24 shrink-0 overflow-hidden bg-[#060409]">
                    <ResilientImage
                      src={cat.imagePath}
                      alt={lang === 'bn' ? cat.labelBn : cat.labelEn}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      fallbackTitle={lang === 'bn' ? cat.labelBn : cat.labelEn}
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#0d0816]/80" />
                  </div>
                  <div className="flex flex-1 flex-col justify-center p-3">
                    <span className="font-display-bn text-sm sm:text-base font-bold text-white leading-snug">
                      {lang === 'bn' ? cat.labelBn : cat.labelEn}
                    </span>
                    <p className="mt-1 text-xs text-purple-200/65 line-clamp-2 leading-relaxed">
                      {lang === 'bn' ? cat.descriptionBn : cat.descriptionEn}
                    </p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Custom Idea & Starters */}
      <div className="rounded-2xl border border-purple-500/20 bg-[#0d0816] p-4 sm:p-5 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <label htmlFor="custom-idea" className="text-sm font-semibold text-white">
            {t.seedLabel}
          </label>
          {customIdea ? (
            <button
              type="button"
              onClick={() => onChangeCustomIdea('')}
              className="text-xs text-purple-300/80 hover:text-white py-1 px-2"
            >
              {t.clearBtn}
            </button>
          ) : null}
        </div>
        <textarea
          id="custom-idea"
          rows={2}
          maxLength={300}
          value={customIdea}
          onChange={(e) => onChangeCustomIdea(e.target.value)}
          placeholder={t.seedPlaceholder}
          className="w-full rounded-xl border border-purple-500/25 bg-[#060409] px-3.5 py-2.5 text-sm text-white placeholder:text-purple-200/35 focus:border-purple-400 focus:outline-none focus:ring-1 focus:ring-purple-400 resize-none"
        />

        <div className="space-y-1.5">
          <span className="block text-xs text-purple-200/55">{t.quickIdeasLabel}</span>
          <div className="flex flex-col gap-1.5">
            {samples.map((sample) => (
              <button
                key={sample}
                type="button"
                onClick={() => onChangeCustomIdea(sample)}
                className="text-left text-xs text-purple-200/80 hover:text-white bg-[#060409] hover:bg-purple-950/40 border border-purple-500/15 rounded-lg px-3 py-2 transition-colors min-h-[40px]"
              >
                {sample}
              </button>
            ))}
          </div>
        </div>
      </div>

      {errorMessage ? (
        <div
          role="alert"
          className="rounded-xl border border-red-500/40 bg-red-950/40 px-4 py-3 text-sm text-red-200"
        >
          {errorMessage}
        </div>
      ) : null}

      <button
        type="button"
        disabled={isGenerating}
        onClick={onGenerate}
        className="w-full min-h-[52px] rounded-xl bg-purple-600 px-6 py-3.5 text-base font-semibold text-white shadow-[0_0_26px_-4px_rgba(168,85,247,0.7)] transition-all hover:bg-purple-500 active:scale-[0.99] disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
      >
        {isGenerating ? (
          <>
            <Loader2 className="h-5 w-5 animate-spin" />
            <span>{t.generatingBtn}</span>
          </>
        ) : (
          <>
            <Sparkles className="h-5 w-5" />
            <span>{t.generateBtn}</span>
          </>
        )}
      </button>
    </section>
  );
};
