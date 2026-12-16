import React, { useState } from 'react';
import { Bookmark, BookOpen, Check, Copy, Download, Trash2 } from 'lucide-react';
import { getCategoryById, STORY_CATEGORIES, STORY_DURATIONS } from '../data/categories';
import { UI_COPY } from '../data/i18n';
import type { GeneratedProject, StoryCategoryId, UiLanguage } from '../types/story';
import { copyToClipboard } from '../utils/clipboard';
import { buildProjectTextExport, triggerFileDownload } from '../utils/exportProject';

interface SavedStoriesViewProps {
  lang: UiLanguage;
  projects: GeneratedProject[];
  onOpenProject: (project: GeneratedProject) => void;
  onRemoveProject: (id: string) => void;
  onGoToStudio: () => void;
}

export const SavedStoriesView: React.FC<SavedStoriesViewProps> = ({
  lang,
  projects,
  onOpenProject,
  onRemoveProject,
  onGoToStudio,
}) => {
  const t = UI_COPY[lang];
  const [filterCategory, setFilterCategory] = useState<'all' | StoryCategoryId>('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filtered =
    filterCategory === 'all'
      ? projects
      : projects.filter((p) => p.category === filterCategory);

  const handleCopy = async (project: GeneratedProject) => {
    const ok = await copyToClipboard(buildProjectTextExport(project));
    if (ok) {
      setCopiedId(project.id);
      window.setTimeout(() => {
        setCopiedId((curr) => (curr === project.id ? null : curr));
      }, 2000);
    }
  };

  const formatDate = (iso: string) => {
    try {
      return new Intl.DateTimeFormat(lang === 'bn' ? 'bn-BD' : 'en-US', {
        day: 'numeric',
        month: 'short',
      }).format(new Date(iso));
    } catch {
      return '';
    }
  };

  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-purple-500/20 pb-4">
        <div>
          <h1 className="font-display-bn text-2xl sm:text-3xl font-bold text-white">
            {t.savedHeading}
          </h1>
          <p className="mt-1 text-sm text-purple-200/70">{t.savedSubtitle}</p>
        </div>

        <span className="text-xs text-purple-300/85 tabular-nums">
          {t.totalProjects}: {projects.length}
        </span>
      </div>

      {projects.length > 0 ? (
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
          <button
            type="button"
            onClick={() => setFilterCategory('all')}
            className={`min-h-[40px] rounded-lg px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              filterCategory === 'all'
                ? 'bg-purple-600 text-white'
                : 'bg-[#0d0816] border border-purple-500/20 text-purple-200/75 hover:text-white'
            }`}
          >
            {t.allCategories}
          </button>
          {STORY_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setFilterCategory(cat.id)}
              className={`min-h-[40px] rounded-lg px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                filterCategory === cat.id
                  ? 'bg-purple-600 text-white'
                  : 'bg-[#0d0816] border border-purple-500/20 text-purple-200/75 hover:text-white'
              }`}
            >
              {lang === 'bn' ? cat.labelBn : cat.labelEn}
            </button>
          ))}
        </div>
      ) : null}

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-purple-500/20 bg-[#0d0816] p-8 sm:p-12 text-center flex flex-col items-center">
          <div className="h-12 w-12 rounded-2xl border border-purple-500/25 bg-[#160e24] flex items-center justify-center text-purple-300 mb-4">
            <Bookmark className="h-6 w-6" />
          </div>
          <h2 className="font-display-bn text-xl font-bold text-white">{t.noSavedTitle}</h2>
          <p className="mt-2 text-sm text-purple-200/65 max-w-md leading-relaxed">
            {t.noSavedDesc}
          </p>
          <button
            type="button"
            onClick={onGoToStudio}
            className="mt-5 min-h-[44px] rounded-xl bg-purple-600 hover:bg-purple-500 px-5 py-2.5 text-sm font-semibold text-white transition-colors"
          >
            {t.goToStudio}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((project) => {
            const cat = getCategoryById(project.category);
            const dur =
              STORY_DURATIONS.find((d) => d.value === project.duration) ?? STORY_DURATIONS[1];

            return (
              <div
                key={project.id}
                className="rounded-2xl border border-purple-500/20 bg-[#0d0816] p-4 sm:p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-purple-300/80">
                    <span>{lang === 'bn' ? cat.labelBn : cat.labelEn}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">
                      {lang === 'bn' ? dur.labelBn : dur.labelEn}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{project.scenes.length} scenes</span>
                    {project.createdAt ? (
                      <>
                        <span aria-hidden="true">·</span>
                        <span>{formatDate(project.createdAt)}</span>
                      </>
                    ) : null}
                  </div>

                  <h3 className="font-display-bn text-lg font-bold text-white leading-snug line-clamp-2">
                    {project.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-purple-100/70 line-clamp-3 leading-relaxed">
                    {project.premise || project.storyParagraphs[0]}
                  </p>
                </div>

                <div className="flex items-center gap-2 pt-3 border-t border-purple-500/15">
                  <button
                    type="button"
                    onClick={() => onOpenProject(project)}
                    className="flex-1 min-h-[42px] rounded-xl bg-purple-600 hover:bg-purple-500 px-3 py-2 text-xs font-semibold text-white transition-colors flex items-center justify-center gap-1.5 whitespace-nowrap"
                  >
                    <BookOpen className="h-4 w-4" />
                    <span>{t.openProject}</span>
                  </button>

                  <button
                    type="button"
                    aria-label={t.copyAll}
                    onClick={() => handleCopy(project)}
                    className="min-h-[42px] min-w-[42px] rounded-xl border border-purple-500/20 bg-[#060409] hover:border-purple-400 text-purple-200 flex items-center justify-center transition-colors"
                  >
                    {copiedId === project.id ? (
                      <Check className="h-4 w-4 text-emerald-400" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </button>

                  <button
                    type="button"
                    aria-label={t.downloadTxt}
                    onClick={() =>
                      triggerFileDownload(
                        `horror_project_${project.id.slice(0, 8)}.txt`,
                        buildProjectTextExport(project),
                        'text/plain;charset=utf-8'
                      )
                    }
                    className="min-h-[42px] min-w-[42px] rounded-xl border border-purple-500/20 bg-[#060409] hover:border-purple-400 text-purple-200 flex items-center justify-center transition-colors"
                  >
                    <Download className="h-4 w-4" />
                  </button>

                  <button
                    type="button"
                    aria-label={t.deleteProject}
                    onClick={() => onRemoveProject(project.id)}
                    className="min-h-[42px] min-w-[42px] rounded-xl border border-purple-500/20 bg-[#060409] hover:border-red-500/50 hover:text-red-300 text-purple-200/70 flex items-center justify-center transition-colors"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
};
