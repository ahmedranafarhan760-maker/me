import { getCategoryById } from '../data/categories';
import type { GeneratedProject } from '../types/story';

export function buildProjectTextExport(project: GeneratedProject): string {
  const cat = getCategoryById(project.category);

  const scenesText = project.scenes
    .map(
      (s) =>
        [
          `=== SCENE ${s.sceneNumber}: ${s.sceneTitleBn} (${s.sceneTitleEn}) ===`,
          `Description (BN): ${s.sceneDescriptionBn}`,
          `Description (EN): ${s.sceneDescriptionEn}`,
          `[Image Prompt]: ${s.imagePromptEn}`,
          `[Video Prompt (CapCut / AI Video)]: ${s.videoPromptEn}`,
          `  - Camera: ${s.cameraMovementEn}`,
          `  - Action: ${s.characterActionEn}`,
          `  - Atmosphere: ${s.atmosphereEn}`,
          `  - Sound Effects: ${s.soundEffectEn}`,
        ].join('\n')
    )
    .join('\n\n');

  return [
    `HORROR STORY AI — PROJECT EXPORT`,
    `Title: ${project.title}`,
    `Category: ${cat.labelBn} (${cat.labelEn}) | Duration: ${project.duration} | Format: ${project.format}`,
    `Premise: ${project.premise}`,
    '',
    `--- CHARACTER CONSISTENCY GUIDE ---`,
    project.characterConsistencyGuide,
    '',
    `--- BENGALI HORROR STORY ---`,
    project.storyParagraphs.join('\n\n'),
    '',
    `--- BENGALI NARRATION SCRIPT ---`,
    project.narrationScript,
    '',
    `--- SCENE-BY-SCENE IMAGE & VIDEO PROMPTS (${project.scenes.length} SCENES) ---`,
    scenesText,
    '',
    `--- YOUTUBE CONTENT KIT ---`,
    `Titles:`,
    ...project.youtube.titles.map((t, i) => `  ${i + 1}. ${t}`),
    '',
    `Description:`,
    project.youtube.descriptionBn,
    '',
    `Hashtags: ${project.youtube.hashtags.join(' ')}`,
    '',
    `Thumbnail Image Prompt:`,
    project.youtube.thumbnailPromptEn,
    '',
    `YouTube Shorts Script:`,
    project.youtube.shortsScriptBn,
    '',
    `--- SAFETY NOTICE ---`,
    project.safetyNoteBn,
    project.safetyNoteEn,
  ].join('\n');
}

export function triggerFileDownload(filename: string, content: string, mimeType: string): void {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function triggerDataUrlDownload(filename: string, dataUrl: string): void {
  const link = document.createElement('a');
  link.href = dataUrl;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
