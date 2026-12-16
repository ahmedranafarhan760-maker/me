import React, { useEffect, useRef, useState } from 'react';
import {
  Bookmark,
  BookmarkCheck,
  BookOpen,
  Check,
  Copy,
  Download,
  Film,
  Image as ImageIcon,
  Info,
  Loader2,
  Mic,
  ShieldCheck,
  Sparkles,
  Square,
  UserCheck,
  Video,
  Volume2,
  Youtube,
} from 'lucide-react';
import { getCategoryById, STORY_DURATIONS } from '../data/categories';
import { UI_COPY } from '../data/i18n';
import type {
  GeneratedProject,
  UiLanguage,
  VoiceGender,
  VoiceStyleId,
} from '../types/story';
import { copyToClipboard } from '../utils/clipboard';
import {
  buildProjectTextExport,
  triggerDataUrlDownload,
  triggerFileDownload,
} from '../utils/exportProject';

type OutputTab = 'story' | 'scenes' | 'voice' | 'video' | 'youtube';

interface StoryOutputPanelProps {
  lang: UiLanguage;
  project: GeneratedProject | null;
  isGenerating: boolean;
  isSaved: boolean;
  onToggleSave: (project: GeneratedProject) => void;
  onRegenerate: () => void;
}

export const StoryOutputPanel: React.FC<StoryOutputPanelProps> = ({
  lang,
  project,
  isGenerating,
  isSaved,
  onToggleSave,
  onRegenerate,
}) => {
  const t = UI_COPY[lang];
  const [activeTab, setActiveTab] = useState<OutputTab>('story');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  // Voice generator states
  const [voiceGender, setVoiceGender] = useState<VoiceGender>('male');
  const [voiceStyle, setVoiceStyle] = useState<VoiceStyleId>('deep-eerie');
  const [isGeneratingAudio, setIsGeneratingAudio] = useState(false);
  const [audioDataUrl, setAudioDataUrl] = useState<string | null>(null);
  const [audioError, setAudioError] = useState<string | null>(null);
  const [isSpeakingBrowser, setIsSpeakingBrowser] = useState(false);
  const speechSupported =
    typeof window !== 'undefined' && 'speechSynthesis' in window;
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (project) {
      setActiveTab(project.format === 'shorts' ? 'youtube' : 'story');
      setAudioDataUrl(null);
      setAudioError(null);
      if (speechSupported) {
        window.speechSynthesis.cancel();
        setIsSpeakingBrowser(false);
      }
    }
  }, [project?.id, project?.format, speechSupported]);

  useEffect(() => {
    return () => {
      if (speechSupported) {
        window.speechSynthesis.cancel();
      }
    };
  }, [speechSupported]);

  const handleCopy = async (key: string, text: string) => {
    const ok = await copyToClipboard(text);
    if (ok) {
      setCopiedKey(key);
      window.setTimeout(() => {
        setCopiedKey((curr) => (curr === key ? null : curr));
      }, 2200);
    }
  };

  const handleGenerateAudio = async () => {
    if (!project || isGeneratingAudio) return;
    setIsGeneratingAudio(true);
    setAudioError(null);

    try {
      const response = await fetch('/api/audio/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text: project.narrationScript || project.storyParagraphs.join('\n\n'),
          voiceGender,
          voiceStyle,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'অডিও তৈরি করা যায়নি।');
      }

      setAudioDataUrl(data.audioDataUrl);
    } catch (err) {
      const msg =
        err instanceof Error
          ? err.message
          : 'Audio generation failed. You can still use the narration script below.';
      setAudioError(msg);
    } finally {
      setIsGeneratingAudio(false);
    }
  };

  const handleBrowserSpeechToggle = () => {
    if (!project || !speechSupported) return;

    if (isSpeakingBrowser) {
      window.speechSynthesis.cancel();
      setIsSpeakingBrowser(false);
      return;
    }

    window.speechSynthesis.cancel();
    const cleanText = (project.narrationScript || project.storyParagraphs.join(' '))
      .replace(/\[[^\]]+\]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();

    const utterance = new SpeechSynthesisUtterance(cleanText);
    const voices = window.speechSynthesis.getVoices();
    const bengaliVoice =
      voices.find((v) => v.lang.toLowerCase().startsWith('bn')) || null;
    if (bengaliVoice) {
      utterance.voice = bengaliVoice;
      utterance.lang = bengaliVoice.lang;
    } else {
      utterance.lang = 'bn-BD';
    }

    utterance.rate = voiceStyle === 'whispering' ? 0.85 : voiceStyle === 'deep-eerie' ? 0.9 : 1.0;
    utterance.pitch = voiceGender === 'male' ? 0.82 : 1.12;
    utterance.onend = () => setIsSpeakingBrowser(false);
    utterance.onerror = () => setIsSpeakingBrowser(false);

    setIsSpeakingBrowser(true);
    window.speechSynthesis.speak(utterance);
  };

  if (isGenerating && !project) {
    return (
      <div className="rounded-2xl border border-purple-500/25 bg-[#0d0816] p-6 sm:p-10 flex flex-col items-center justify-center min-h-[440px] text-center shadow-[0_0_36px_-12px_rgba(168,85,247,0.35)]">
        <div className="h-12 w-12 rounded-full border-2 border-purple-500/30 border-t-purple-400 animate-spin mb-4" />
        <h2 className="font-display-bn text-xl font-bold text-white">{t.loadingTitle}</h2>
        <p className="mt-2 text-sm text-purple-200/70 max-w-md leading-relaxed">
          {t.loadingDesc}
        </p>
      </div>
    );
  }

  if (!project) {
    return (
      <div className="rounded-2xl border border-purple-500/20 bg-[#0d0816] p-6 sm:p-10 flex flex-col items-center justify-center min-h-[440px] text-center">
        <div className="h-12 w-12 rounded-2xl border border-purple-500/30 bg-[#170f28] flex items-center justify-center text-purple-300 mb-4 shadow-[0_0_20px_-4px_rgba(168,85,247,0.45)]">
          <BookOpen className="h-6 w-6" />
        </div>
        <h2 className="font-display-bn text-xl font-bold text-white">{t.emptyTitle}</h2>
        <p className="mt-2 text-sm text-purple-200/65 max-w-md leading-relaxed">
          {t.emptyDesc}
        </p>
      </div>
    );
  }

  const category = getCategoryById(project.category);
  const durationObj =
    STORY_DURATIONS.find((d) => d.value === project.duration) ?? STORY_DURATIONS[1];
  const durationLabel = lang === 'bn' ? durationObj.labelBn : durationObj.labelEn;

  const fullStoryText = `${project.title}\n\n${project.storyParagraphs.join('\n\n')}\n\n— ${
    lang === 'bn' ? project.safetyNoteBn : project.safetyNoteEn
  }`;

  const allImagePromptsText = [
    `CHARACTER CONSISTENCY ANCHOR:\n${project.characterConsistencyGuide}`,
    '',
    ...project.scenes.map(
      (s) => `Scene ${s.sceneNumber} (${s.sceneTitleEn}):\n${s.imagePromptEn}`
    ),
  ].join('\n\n');

  const allVideoPromptsText = project.scenes
    .map(
      (s) =>
        `Scene ${s.sceneNumber} (${s.sceneTitleEn}):\n${s.videoPromptEn}\nCamera: ${s.cameraMovementEn} | Action: ${s.characterActionEn} | SFX: ${s.soundEffectEn}`
    )
    .join('\n\n');

  const completeExportText = buildProjectTextExport(project);

  const safeFileSlug = project.title
    .slice(0, 32)
    .replace(/[^\w\u0980-\u09FF-]+/g, '_')
    .replace(/^_+|_+$/g, '') || 'horror_story_ai';

  return (
    <article className="relative rounded-2xl border border-purple-500/25 bg-[#0d0816] overflow-hidden shadow-[0_0_32px_-12px_rgba(168,85,247,0.3)]">
      {isGenerating ? (
        <div className="border-b border-purple-500/25 bg-purple-950/40 px-4 py-2.5 text-xs font-medium text-purple-200 flex items-center justify-center gap-2">
          <Loader2 className="h-3.5 w-3.5 animate-spin text-purple-300" />
          <span>{t.generatingBtn}</span>
        </div>
      ) : null}

      {/* Header & Project Actions */}
      <div className="p-4 sm:p-6 border-b border-purple-500/15 space-y-4">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-purple-300/85">
          <span>{lang === 'bn' ? category.labelBn : category.labelEn}</span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">{durationLabel}</span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">
            {project.scenes.length} {lang === 'bn' ? 'টি দৃশ্য' : 'Scenes'}
          </span>
          <span aria-hidden="true">·</span>
          <span>{project.format === 'shorts' ? 'YouTube Shorts' : t.formatFull}</span>
        </div>

        <div>
          <h2 className="font-display-bn text-2xl sm:text-3xl font-bold text-white leading-snug text-balance">
            {project.title}
          </h2>
          {project.premise ? (
            <p className="mt-2 text-sm text-purple-100/75 leading-relaxed">
              {project.premise}
            </p>
          ) : null}
        </div>

        <div className="flex flex-wrap items-center gap-2 pt-1">
          <button
            type="button"
            onClick={() => onToggleSave(project)}
            className={`min-h-[42px] rounded-xl border px-3.5 py-2 text-xs font-semibold transition-all flex items-center gap-1.5 whitespace-nowrap ${
              isSaved
                ? 'border-purple-400 bg-purple-600/25 text-white shadow-[0_0_16px_-4px_rgba(168,85,247,0.6)]'
                : 'border-purple-500/25 bg-[#060409] text-purple-100 hover:border-purple-400'
            }`}
          >
            {isSaved ? (
              <>
                <BookmarkCheck className="h-4 w-4 text-purple-300" />
                <span>{t.savedProject}</span>
              </>
            ) : (
              <>
                <Bookmark className="h-4 w-4 text-purple-300" />
                <span>{t.saveProject}</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => handleCopy('story', fullStoryText)}
            className="min-h-[42px] rounded-xl border border-purple-500/25 bg-[#060409] px-3.5 py-2 text-xs font-medium text-purple-100 hover:border-purple-400 transition-colors flex items-center gap-1.5 whitespace-nowrap"
          >
            {copiedKey === 'story' ? (
              <>
                <Check className="h-4 w-4 text-emerald-400" />
                <span>{t.copiedStory}</span>
              </>
            ) : (
              <>
                <Copy className="h-4 w-4 text-purple-300" />
                <span>{t.copyStory}</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => handleCopy('all', completeExportText)}
            className="min-h-[42px] rounded-xl border border-purple-500/25 bg-[#060409] px-3.5 py-2 text-xs font-medium text-purple-100 hover:border-purple-400 transition-colors flex items-center gap-1.5 whitespace-nowrap"
          >
            {copiedKey === 'all' ? (
              <>
                <Check className="h-4 w-4 text-emerald-400" />
                <span>{t.copiedAll}</span>
              </>
            ) : (
              <>
                <Copy className="h-4 w-4 text-purple-300" />
                <span>{t.copyAll}</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() =>
              triggerFileDownload(
                `${safeFileSlug}.txt`,
                completeExportText,
                'text/plain;charset=utf-8'
              )
            }
            className="min-h-[42px] rounded-xl border border-purple-500/25 bg-[#060409] px-3.5 py-2 text-xs font-medium text-purple-100 hover:border-purple-400 transition-colors flex items-center gap-1.5 whitespace-nowrap"
          >
            <Download className="h-4 w-4 text-purple-300" />
            <span>{t.downloadTxt}</span>
          </button>

          <button
            type="button"
            onClick={() =>
              triggerFileDownload(
                `${safeFileSlug}.json`,
                JSON.stringify(project, null, 2),
                'application/json;charset=utf-8'
              )
            }
            className="min-h-[42px] rounded-xl border border-purple-500/25 bg-[#060409] px-3.5 py-2 text-xs font-medium text-purple-100 hover:border-purple-400 transition-colors flex items-center gap-1.5 whitespace-nowrap"
          >
            <Download className="h-4 w-4 text-purple-300" />
            <span>{t.downloadJson}</span>
          </button>

          <button
            type="button"
            disabled={isGenerating}
            onClick={onRegenerate}
            className="min-h-[42px] rounded-xl border border-purple-500/25 bg-[#060409] px-3.5 py-2 text-xs font-medium text-purple-200 hover:text-white hover:border-purple-400 transition-colors flex items-center gap-1.5 whitespace-nowrap disabled:opacity-50"
          >
            <Sparkles className="h-4 w-4 text-purple-400" />
            <span>{t.regenerate}</span>
          </button>
        </div>
      </div>

      {/* 5 Feature Workspace Tabs */}
      <div className="border-b border-purple-500/15 bg-[#090510] px-3 py-2 sm:px-6 overflow-x-auto">
        <div className="flex items-center gap-1.5 min-w-max">
          {(
            [
              { id: 'story', label: t.tabStory, icon: BookOpen },
              { id: 'scenes', label: t.tabScenes, icon: ImageIcon },
              { id: 'voice', label: t.tabVoice, icon: Mic },
              { id: 'video', label: t.tabVideo, icon: Video },
              { id: 'youtube', label: t.tabYouTube, icon: Youtube },
            ] as const
          ).map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`min-h-[42px] rounded-lg px-3.5 py-2 text-xs sm:text-sm font-semibold transition-all flex items-center gap-2 whitespace-nowrap ${
                  active
                    ? 'bg-purple-600 text-white shadow-[0_0_16px_-4px_rgba(168,85,247,0.65)]'
                    : 'text-purple-200/70 hover:text-white'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Tab Content */}
      <div className="p-4 sm:p-6">
        {/* TAB 1: FULL STORY */}
        {activeTab === 'story' ? (
          <div className="space-y-5">
            <div className="space-y-4 text-[16px] sm:text-[17px] leading-[1.85] text-purple-50/90 max-w-3xl">
              {project.storyParagraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            <div className="mt-6 pt-4 border-t border-purple-500/15 flex items-start gap-2.5 text-xs text-purple-200/65">
              <ShieldCheck className="h-4 w-4 text-purple-400 shrink-0 mt-0.5" />
              <p className="leading-relaxed">
                {lang === 'bn' ? project.safetyNoteBn : project.safetyNoteEn}
              </p>
            </div>
          </div>
        ) : null}

        {/* TAB 2: SCENES & CHARACTER-CONSISTENT IMAGE PROMPTS */}
        {activeTab === 'scenes' ? (
          <div className="space-y-5">
            {/* Character Consistency Guide */}
            {project.characterConsistencyGuide ? (
              <div className="rounded-xl border border-purple-500/30 bg-[#140b24] p-4 space-y-2">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-2 text-sm font-semibold text-white">
                    <UserCheck className="h-4 w-4 text-purple-300 shrink-0" />
                    <span>{t.characterGuideTitle}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      handleCopy('char-guide', project.characterConsistencyGuide)
                    }
                    className="min-h-[36px] rounded-lg border border-purple-500/25 bg-[#060409] px-3 py-1 text-xs font-medium text-purple-100 hover:border-purple-400 flex items-center gap-1.5 shrink-0 whitespace-nowrap"
                  >
                    {copiedKey === 'char-guide' ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                        <span>{t.copied}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5 text-purple-300" />
                        <span>{t.copyPrompt}</span>
                      </>
                    )}
                  </button>
                </div>
                <p className="text-xs text-purple-200/70">{t.characterGuideSubtitle}</p>
                <p className="font-mono-code text-xs leading-relaxed text-purple-100/90 bg-[#060409] rounded-lg p-3 border border-purple-500/15">
                  {project.characterConsistencyGuide}
                </p>
              </div>
            ) : null}

            {/* Honest Status Notice for AI Image Rendering */}
            <div className="rounded-xl border border-purple-500/20 bg-[#060409] p-4 flex items-start gap-3">
              <Info className="h-4 w-4 text-purple-400 shrink-0 mt-0.5" />
              <div className="space-y-1 text-xs">
                <div className="font-semibold text-purple-100">
                  {t.imageGenUnavailableTitle}
                </div>
                <p className="text-purple-200/70 leading-relaxed">
                  {t.imageGenUnavailableDesc}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pb-2 border-b border-purple-500/15">
              <div className="text-sm font-semibold text-white tabular-nums">
                {project.scenes.length} {lang === 'bn' ? 'টি দৃশ্যের ইমেজ প্রম্পট' : 'Scene Image Prompts'}
              </div>
              <button
                type="button"
                onClick={() => handleCopy('all-img-prompts', allImagePromptsText)}
                className="min-h-[42px] rounded-xl bg-purple-600 hover:bg-purple-500 px-4 py-2 text-xs font-semibold text-white shadow-[0_0_16px_-4px_rgba(168,85,247,0.6)] transition-colors flex items-center gap-2 whitespace-nowrap"
              >
                {copiedKey === 'all-img-prompts' ? (
                  <>
                    <Check className="h-4 w-4" />
                    <span>{t.copied}</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    <span>{t.copyAllImagePrompts}</span>
                  </>
                )}
              </button>
            </div>

            <div className="space-y-3.5">
              {project.scenes.map((scene) => {
                const imgKey = `img-${scene.sceneNumber}`;
                const sceneBlockKey = `scene-full-${scene.sceneNumber}`;
                const sceneCombined = `Scene ${scene.sceneNumber}: ${scene.sceneTitleBn} (${scene.sceneTitleEn})\n${scene.sceneDescriptionBn}\n\nImage Prompt:\n${scene.imagePromptEn}\n\nVideo Prompt:\n${scene.videoPromptEn}`;

                return (
                  <div
                    key={scene.sceneNumber}
                    className="rounded-xl border border-purple-500/20 bg-[#060409] p-4 space-y-3"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <span className="text-xs font-medium text-purple-300 tabular-nums">
                          {t.sceneLabel} {scene.sceneNumber}
                        </span>
                        <h4 className="font-display-bn text-base font-bold text-white mt-0.5">
                          {lang === 'bn' ? scene.sceneTitleBn : scene.sceneTitleEn}
                        </h4>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => handleCopy(sceneBlockKey, sceneCombined)}
                          className="min-h-[38px] rounded-lg border border-purple-500/20 bg-[#0d0816] px-2.5 py-1.5 text-xs font-medium text-purple-200 hover:border-purple-400 transition-colors flex items-center gap-1.5 whitespace-nowrap"
                        >
                          {copiedKey === sceneBlockKey ? (
                            <>
                              <Check className="h-3.5 w-3.5 text-emerald-400" />
                              <span>{t.copied}</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5 text-purple-300" />
                              <span>{t.copyScene}</span>
                            </>
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={() => handleCopy(imgKey, scene.imagePromptEn)}
                          className="min-h-[38px] rounded-lg border border-purple-500/30 bg-[#140c24] px-3 py-1.5 text-xs font-semibold text-white hover:border-purple-400 transition-colors flex items-center gap-1.5 whitespace-nowrap"
                        >
                          {copiedKey === imgKey ? (
                            <>
                              <Check className="h-3.5 w-3.5 text-emerald-400" />
                              <span>{t.copied}</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5 text-purple-300" />
                              <span>{t.copyPrompt}</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>

                    <p className="text-sm text-purple-100/75 leading-relaxed">
                      {lang === 'bn' ? scene.sceneDescriptionBn : scene.sceneDescriptionEn}
                    </p>

                    <div className="rounded-lg bg-[#0c0714] border border-purple-500/15 p-3 font-mono-code text-xs leading-relaxed text-purple-200/90 select-all">
                      {scene.imagePromptEn}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ) : null}

        {/* TAB 3: BENGALI VOICE GENERATOR & NARRATION SCRIPT */}
        {activeTab === 'voice' ? (
          <div className="space-y-5">
            <div className="rounded-xl border border-purple-500/25 bg-[#060409] p-4 sm:p-5 space-y-4">
              <div>
                <h3 className="text-base font-semibold text-white">{t.voiceHeading}</h3>
                <p className="text-xs text-purple-200/70 mt-0.5">{t.voiceSubtitle}</p>
              </div>

              {/* Voice Gender & Style Controls */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <span className="text-xs font-medium text-purple-200/80">
                    {lang === 'bn' ? 'কণ্ঠ নির্বাচন' : 'Voice Option'}
                  </span>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setVoiceGender('male')}
                      className={`min-h-[42px] rounded-xl border px-3 py-2 text-xs font-semibold transition-all ${
                        voiceGender === 'male'
                          ? 'border-purple-400 bg-purple-600/25 text-white'
                          : 'border-purple-500/20 bg-[#0d0816] text-purple-200/75 hover:text-white'
                      }`}
                    >
                      {t.voiceMale}
                    </button>
                    <button
                      type="button"
                      onClick={() => setVoiceGender('female')}
                      className={`min-h-[42px] rounded-xl border px-3 py-2 text-xs font-semibold transition-all ${
                        voiceGender === 'female'
                          ? 'border-purple-400 bg-purple-600/25 text-white'
                          : 'border-purple-500/20 bg-[#0d0816] text-purple-200/75 hover:text-white'
                      }`}
                    >
                      {t.voiceFemale}
                    </button>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <span className="text-xs font-medium text-purple-200/80">
                    {lang === 'bn' ? 'ভৌতিক বলার ধরন' : 'Storytelling Style'}
                  </span>
                  <div className="grid grid-cols-3 gap-1.5">
                    {(
                      [
                        { id: 'whispering', label: t.styleWhispering },
                        { id: 'deep-eerie', label: t.styleDeepEerie },
                        { id: 'dramatic', label: t.styleDramatic },
                      ] as const
                    ).map((st) => (
                      <button
                        key={st.id}
                        type="button"
                        onClick={() => setVoiceStyle(st.id)}
                        className={`min-h-[42px] rounded-xl border px-2 py-1.5 text-[11px] font-semibold transition-all leading-tight ${
                          voiceStyle === st.id
                            ? 'border-purple-400 bg-purple-600/25 text-white'
                            : 'border-purple-500/20 bg-[#0d0816] text-purple-200/75 hover:text-white'
                        }`}
                      >
                        {st.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Audio Generation & Playback Buttons */}
              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <button
                  type="button"
                  disabled={isGeneratingAudio}
                  onClick={handleGenerateAudio}
                  className="min-h-[44px] rounded-xl bg-purple-600 hover:bg-purple-500 px-4 py-2 text-xs sm:text-sm font-semibold text-white shadow-[0_0_20px_-4px_rgba(168,85,247,0.65)] transition-all flex items-center gap-2 disabled:opacity-60 whitespace-nowrap"
                >
                  {isGeneratingAudio ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>{t.generatingAudioBtn}</span>
                    </>
                  ) : (
                    <>
                      <Volume2 className="h-4 w-4" />
                      <span>{t.generateAudioBtn}</span>
                    </>
                  )}
                </button>

                {speechSupported ? (
                  <button
                    type="button"
                    onClick={handleBrowserSpeechToggle}
                    className="min-h-[44px] rounded-xl border border-purple-500/30 bg-[#0d0816] hover:border-purple-400 px-4 py-2 text-xs sm:text-sm font-medium text-purple-100 transition-colors flex items-center gap-2 whitespace-nowrap"
                  >
                    {isSpeakingBrowser ? (
                      <>
                        <Square className="h-3.5 w-3.5 text-red-400 fill-current" />
                        <span>{t.stopSpeechBtn}</span>
                      </>
                    ) : (
                      <>
                        <Mic className="h-4 w-4 text-purple-300" />
                        <span>{t.browserSpeechBtn}</span>
                      </>
                    )}
                  </button>
                ) : null}

                {audioDataUrl ? (
                  <button
                    type="button"
                    onClick={() =>
                      triggerDataUrlDownload(`${safeFileSlug}_voice.wav`, audioDataUrl)
                    }
                    className="min-h-[44px] rounded-xl border border-purple-400/50 bg-purple-950/40 hover:bg-purple-900/50 px-4 py-2 text-xs sm:text-sm font-semibold text-white transition-colors flex items-center gap-2 whitespace-nowrap"
                  >
                    <Download className="h-4 w-4 text-purple-300" />
                    <span>{t.downloadWavBtn}</span>
                  </button>
                ) : null}
              </div>

              {audioError ? (
                <div
                  role="alert"
                  className="rounded-xl border border-amber-500/35 bg-amber-950/30 px-3.5 py-2.5 text-xs text-amber-200 leading-relaxed"
                >
                  {audioError}
                </div>
              ) : null}

              {audioDataUrl ? (
                <div className="rounded-xl border border-purple-500/25 bg-[#0d0816] p-3">
                  <audio
                    ref={audioRef}
                    controls
                    src={audioDataUrl}
                    className="w-full h-10"
                  />
                </div>
              ) : null}
            </div>

            {/* Narration Script */}
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h4 className="text-sm font-semibold text-white">
                  {t.narrationScriptHeading}
                </h4>
                <button
                  type="button"
                  onClick={() => handleCopy('narration', project.narrationScript)}
                  className="min-h-[40px] rounded-xl border border-purple-500/25 bg-[#060409] hover:border-purple-400 px-3.5 py-1.5 text-xs font-semibold text-purple-100 transition-colors flex items-center gap-1.5 whitespace-nowrap"
                >
                  {copiedKey === 'narration' ? (
                    <>
                      <Check className="h-4 w-4 text-emerald-400" />
                      <span>{t.copied}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 text-purple-300" />
                      <span>{t.copyScriptBtn}</span>
                    </>
                  )}
                </button>
              </div>

              <div className="rounded-xl border border-purple-500/20 bg-[#060409] p-4 sm:p-5 whitespace-pre-wrap text-[15px] sm:text-base leading-[1.85] text-purple-50/90">
                {project.narrationScript}
              </div>
            </div>
          </div>
        ) : null}

        {/* TAB 4: IMAGE-TO-VIDEO PROMPTS (CAPCUT / RUNWAY / KLING) */}
        {activeTab === 'video' ? (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-purple-500/15">
              <div>
                <h3 className="text-base font-semibold text-white">
                  {t.videoPromptsHeading}
                </h3>
                <p className="text-xs text-purple-200/65 mt-0.5">
                  {t.videoPromptsSubtitle}
                </p>
              </div>
              <button
                type="button"
                onClick={() => handleCopy('all-video', allVideoPromptsText)}
                className="min-h-[42px] rounded-xl bg-purple-600 hover:bg-purple-500 px-4 py-2 text-xs font-semibold text-white shadow-[0_0_16px_-4px_rgba(168,85,247,0.6)] transition-colors flex items-center gap-2 whitespace-nowrap"
              >
                {copiedKey === 'all-video' ? (
                  <>
                    <Check className="h-4 w-4" />
                    <span>{t.copied}</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    <span>{t.copyAllVideoPrompts}</span>
                  </>
                )}
              </button>
            </div>

            <div className="space-y-3.5">
              {project.scenes.map((scene) => {
                const vidKey = `vid-${scene.sceneNumber}`;
                return (
                  <div
                    key={scene.sceneNumber}
                    className="rounded-xl border border-purple-500/20 bg-[#060409] p-4 space-y-3"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <span className="text-xs font-medium text-purple-300 tabular-nums">
                          {t.sceneLabel} {scene.sceneNumber}
                        </span>
                        <h4 className="font-display-bn text-base font-bold text-white mt-0.5">
                          {lang === 'bn' ? scene.sceneTitleBn : scene.sceneTitleEn}
                        </h4>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleCopy(vidKey, scene.videoPromptEn)}
                        className="min-h-[38px] rounded-lg border border-purple-500/30 bg-[#140c24] px-3 py-1.5 text-xs font-semibold text-white hover:border-purple-400 transition-colors flex items-center gap-1.5 shrink-0 whitespace-nowrap"
                      >
                        {copiedKey === vidKey ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-emerald-400" />
                            <span>{t.copied}</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5 text-purple-300" />
                            <span>{t.copyPrompt}</span>
                          </>
                        )}
                      </button>
                    </div>

                    <div className="rounded-lg bg-[#0c0714] border border-purple-500/15 p-3 font-mono-code text-xs leading-relaxed text-purple-100/90 select-all">
                      {scene.videoPromptEn}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                      <div className="rounded-lg bg-[#0d0816] border border-purple-500/10 p-2.5">
                        <span className="text-purple-300/80 font-medium block mb-0.5">
                          {t.cameraLabel}
                        </span>
                        <span className="text-purple-100/85">{scene.cameraMovementEn}</span>
                      </div>
                      <div className="rounded-lg bg-[#0d0816] border border-purple-500/10 p-2.5">
                        <span className="text-purple-300/80 font-medium block mb-0.5">
                          {t.actionLabel}
                        </span>
                        <span className="text-purple-100/85">{scene.characterActionEn}</span>
                      </div>
                      <div className="rounded-lg bg-[#0d0816] border border-purple-500/10 p-2.5">
                        <span className="text-purple-300/80 font-medium block mb-0.5">
                          {t.atmosphereLabel}
                        </span>
                        <span className="text-purple-100/85">{scene.atmosphereEn}</span>
                      </div>
                      <div className="rounded-lg bg-[#0d0816] border border-purple-500/10 p-2.5">
                        <span className="text-purple-300/80 font-medium block mb-0.5">
                          {t.sfxLabel}
                        </span>
                        <span className="text-purple-100/85">{scene.soundEffectEn}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ) : null}

        {/* TAB 5: YOUTUBE CONTENT GENERATOR */}
        {activeTab === 'youtube' ? (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-purple-500/15">
              <div>
                <h3 className="text-base font-semibold text-white">{t.youtubeHeading}</h3>
                <p className="text-xs text-purple-200/65 mt-0.5">{t.youtubeSubtitle}</p>
              </div>
              <button
                type="button"
                onClick={() =>
                  handleCopy(
                    'yt-full',
                    `${project.youtube.titles.join('\n')}\n\n${project.youtube.descriptionBn}\n\n${project.youtube.hashtags.join(' ')}\n\nThumbnail Prompt:\n${project.youtube.thumbnailPromptEn}`
                  )
                }
                className="min-h-[42px] rounded-xl bg-purple-600 hover:bg-purple-500 px-4 py-2 text-xs font-semibold text-white shadow-[0_0_16px_-4px_rgba(168,85,247,0.6)] transition-colors flex items-center gap-2 whitespace-nowrap"
              >
                {copiedKey === 'yt-full' ? (
                  <>
                    <Check className="h-4 w-4" />
                    <span>{t.copied}</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    <span>{t.copyAll}</span>
                  </>
                )}
              </button>
            </div>

            {/* 3 Titles */}
            <div className="space-y-2">
              <h4 className="text-sm font-semibold text-white">{t.titlesHeading}</h4>
              <div className="space-y-2">
                {project.youtube.titles.map((title, idx) => {
                  const key = `yt-title-${idx}`;
                  return (
                    <div
                      key={idx}
                      className="flex items-center justify-between gap-3 rounded-xl border border-purple-500/20 bg-[#060409] px-3.5 py-2.5"
                    >
                      <span className="text-sm font-medium text-white">{title}</span>
                      <button
                        type="button"
                        onClick={() => handleCopy(key, title)}
                        className="min-h-[36px] rounded-lg border border-purple-500/20 bg-[#0d0816] px-2.5 py-1 text-xs text-purple-200 hover:border-purple-400 shrink-0 whitespace-nowrap"
                      >
                        {copiedKey === key ? t.copied : t.copyPrompt}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Description & Hashtags */}
            <div className="rounded-xl border border-purple-500/20 bg-[#060409] p-4 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h4 className="text-sm font-semibold text-white">{t.descriptionHeading}</h4>
                <button
                  type="button"
                  onClick={() => handleCopy('yt-desc', project.youtube.descriptionBn)}
                  className="text-xs text-purple-300 hover:text-white py-1 px-2"
                >
                  {copiedKey === 'yt-desc' ? t.copied : t.copyPrompt}
                </button>
              </div>
              <p className="text-sm text-purple-100/85 whitespace-pre-wrap leading-relaxed">
                {project.youtube.descriptionBn}
              </p>

              <div className="pt-3 border-t border-purple-500/15 flex flex-wrap items-center justify-between gap-2">
                <div className="space-y-1">
                  <span className="text-xs text-purple-300/80 block">{t.hashtagsHeading}</span>
                  <p className="text-xs text-purple-200/90 leading-relaxed">
                    {project.youtube.hashtags.join('  ')}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy('yt-tags', project.youtube.hashtags.join(' '))}
                  className="min-h-[36px] rounded-lg border border-purple-500/20 bg-[#0d0816] px-3 py-1 text-xs text-purple-200 hover:border-purple-400 whitespace-nowrap"
                >
                  {copiedKey === 'yt-tags' ? t.copied : t.copyPrompt}
                </button>
              </div>
            </div>

            {/* Thumbnail Prompt */}
            <div className="rounded-xl border border-purple-500/25 bg-[#060409] p-4 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <h4 className="text-sm font-semibold text-white flex items-center gap-2">
                  <ImageIcon className="h-4 w-4 text-purple-400" />
                  <span>{t.thumbnailHeading}</span>
                </h4>
                <button
                  type="button"
                  onClick={() =>
                    handleCopy('yt-thumb', project.youtube.thumbnailPromptEn)
                  }
                  className="min-h-[36px] rounded-lg border border-purple-500/25 bg-[#140c24] px-3 py-1 text-xs font-semibold text-white hover:border-purple-400 whitespace-nowrap"
                >
                  {copiedKey === 'yt-thumb' ? t.copied : t.copyPrompt}
                </button>
              </div>
              <p className="font-mono-code text-xs leading-relaxed text-purple-200/90 bg-[#0c0714] rounded-lg p-3 border border-purple-500/15 select-all">
                {project.youtube.thumbnailPromptEn}
              </p>
            </div>

            {/* Shorts Timeline Beats & Script */}
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h4 className="text-sm font-semibold text-white flex items-center gap-2">
                  <Film className="h-4 w-4 text-purple-400" />
                  <span>{t.shortsScriptHeading}</span>
                </h4>
                <button
                  type="button"
                  onClick={() => handleCopy('yt-shorts', project.youtube.shortsScriptBn)}
                  className="min-h-[36px] rounded-lg border border-purple-500/25 bg-[#060409] px-3 py-1 text-xs font-medium text-purple-200 hover:border-purple-400 whitespace-nowrap"
                >
                  {copiedKey === 'yt-shorts' ? t.copied : t.copyScriptBtn}
                </button>
              </div>

              {project.youtube.hookBn ? (
                <div className="rounded-xl border border-purple-500/20 bg-[#140c24] p-3.5">
                  <span className="text-xs text-purple-300 block mb-1">0–3s Hook</span>
                  <p className="text-sm text-white font-medium">{project.youtube.hookBn}</p>
                </div>
              ) : null}

              {project.youtube.beats.length > 0 ? (
                <div className="space-y-2">
                  <span className="text-xs font-medium text-purple-200/75 block">
                    {t.beatsHeading}
                  </span>
                  {project.youtube.beats.map((beat, idx) => (
                    <div
                      key={idx}
                      className="rounded-xl border border-purple-500/15 bg-[#060409] p-3 space-y-1"
                    >
                      <span className="font-mono-code text-xs text-purple-300 tabular-nums">
                        {beat.timeRange}
                      </span>
                      <p className="text-xs text-purple-200/70">{beat.visualCueBn}</p>
                      <p className="text-sm text-white leading-relaxed">{beat.narrationBn}</p>
                    </div>
                  ))}
                </div>
              ) : null}

              <div className="rounded-xl border border-purple-500/20 bg-[#060409] p-4 whitespace-pre-wrap text-sm leading-[1.85] text-purple-50/90">
                {project.youtube.shortsScriptBn}
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </article>
  );
};
