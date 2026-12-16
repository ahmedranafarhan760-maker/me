import { useEffect, useState } from 'react';
import { Header, type AppSection } from './components/Header';
import { MobileBottomNav } from './components/MobileBottomNav';
import { SavedStoriesView } from './components/SavedStoriesView';
import { StoryOutputPanel } from './components/StoryOutputPanel';
import { StoryStudioForm } from './components/StoryStudioForm';
import type {
  GeneratedProject,
  StoryCategoryId,
  StoryDuration,
  StoryFormat,
  UiLanguage,
} from './types/story';
import { loadSavedProjects, persistSavedProjects } from './utils/storage';

export default function App() {
  const [lang, setLang] = useState<UiLanguage>('bn');
  const [activeSection, setActiveSection] = useState<AppSection>('studio');
  const [selectedCategory, setSelectedCategory] =
    useState<StoryCategoryId>('realistic-horror');
  const [selectedDuration, setSelectedDuration] = useState<StoryDuration>('1m');
  const [selectedFormat, setSelectedFormat] = useState<StoryFormat>('full');
  const [customIdea, setCustomIdea] = useState('');

  const [currentProject, setCurrentProject] = useState<GeneratedProject | null>(null);
  const [savedProjects, setSavedProjects] = useState<GeneratedProject[]>(() =>
    loadSavedProjects()
  );
  const [isGenerating, setIsGenerating] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    persistSavedProjects(savedProjects);
  }, [savedProjects]);

  const handleGenerate = async () => {
    if (isGenerating) return;
    setIsGenerating(true);
    setErrorMessage(null);

    try {
      const response = await fetch('/api/stories/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          category: selectedCategory,
          duration: selectedDuration,
          format: selectedFormat,
          customIdea,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to generate story.');
      }

      setCurrentProject(data as GeneratedProject);

      if (window.innerWidth < 1024) {
        setActiveSection('reader');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : 'সার্ভারের সাথে সংযোগ করতে সমস্যা হয়েছে। / Connection error.';
      setErrorMessage(message);
    } finally {
      setIsGenerating(false);
    }
  };

  const isCurrentProjectSaved = currentProject
    ? savedProjects.some((p) => p.id === currentProject.id)
    : false;

  const handleToggleSave = (project: GeneratedProject) => {
    setSavedProjects((prev) => {
      const exists = prev.some((item) => item.id === project.id);
      if (exists) {
        return prev.filter((item) => item.id !== project.id);
      }
      return [project, ...prev];
    });
  };

  const handleOpenSavedProject = (project: GeneratedProject) => {
    setCurrentProject(project);
    setActiveSection('reader');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRemoveSavedProject = (id: string) => {
    setSavedProjects((prev) => prev.filter((item) => item.id !== id));
  };

  const handleQuickCreate = () => {
    setActiveSection('studio');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-dvh bg-[#060409] text-[#f3effa] flex flex-col">
      <Header
        lang={lang}
        activeSection={activeSection}
        onNavigate={setActiveSection}
        savedCount={savedProjects.length}
        hasActiveProject={Boolean(currentProject)}
        onQuickCreate={handleQuickCreate}
      />

      <main className="flex-1 mx-auto w-full max-w-7xl px-4 pt-5 pb-24 sm:px-6 lg:py-8 lg:pb-12">
        {activeSection === 'saved' ? (
          <SavedStoriesView
            lang={lang}
            projects={savedProjects}
            onOpenProject={handleOpenSavedProject}
            onRemoveProject={handleRemoveSavedProject}
            onGoToStudio={() => setActiveSection('studio')}
          />
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
            <div
              className={`lg:col-span-5 ${
                activeSection === 'studio' ? 'block' : 'hidden lg:block'
              }`}
            >
              <StoryStudioForm
                lang={lang}
                onChangeLang={setLang}
                selectedCategory={selectedCategory}
                onSelectCategory={setSelectedCategory}
                selectedDuration={selectedDuration}
                onSelectDuration={setSelectedDuration}
                selectedFormat={selectedFormat}
                onSelectFormat={setSelectedFormat}
                customIdea={customIdea}
                onChangeCustomIdea={setCustomIdea}
                isGenerating={isGenerating}
                errorMessage={errorMessage}
                onGenerate={handleGenerate}
              />
            </div>

            <div
              className={`lg:col-span-7 lg:sticky lg:top-20 ${
                activeSection === 'reader' ? 'block' : 'hidden lg:block'
              }`}
            >
              <StoryOutputPanel
                lang={lang}
                project={currentProject}
                isGenerating={isGenerating}
                isSaved={isCurrentProjectSaved}
                onToggleSave={handleToggleSave}
                onRegenerate={handleGenerate}
              />
            </div>
          </div>
        )}
      </main>

      <MobileBottomNav
        lang={lang}
        activeSection={activeSection}
        onNavigate={setActiveSection}
        savedCount={savedProjects.length}
        hasActiveProject={Boolean(currentProject)}
      />
    </div>
  );
}
