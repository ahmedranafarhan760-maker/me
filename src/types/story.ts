export type UiLanguage = 'bn' | 'en';

export type StoryCategoryId =
  | 'realistic-horror'
  | 'ghost'
  | 'paranormal'
  | 'mystery'
  | 'haunted-house'
  | 'village-horror';

export type StoryDuration = '30s' | '1m' | '3m' | '5m';

export type StoryFormat = 'full' | 'shorts';

export type VoiceGender = 'male' | 'female';

export type VoiceStyleId = 'whispering' | 'deep-eerie' | 'dramatic';

export interface StoryCategory {
  id: StoryCategoryId;
  labelBn: string;
  labelEn: string;
  descriptionBn: string;
  descriptionEn: string;
  imagePath: string;
  samplePromptsBn: string[];
  samplePromptsEn: string[];
}

export interface SceneItem {
  sceneNumber: number;
  sceneTitleBn: string;
  sceneTitleEn: string;
  sceneDescriptionBn: string;
  sceneDescriptionEn: string;
  imagePromptEn: string;
  videoPromptEn: string;
  cameraMovementEn: string;
  characterActionEn: string;
  atmosphereEn: string;
  soundEffectEn: string;
}

export interface ShortsBeat {
  timeRange: string;
  visualCueBn: string;
  narrationBn: string;
}

export interface YouTubeContent {
  titles: string[];
  descriptionBn: string;
  hashtags: string[];
  thumbnailPromptEn: string;
  hookBn: string;
  beats: ShortsBeat[];
  twistEndingBn: string;
  shortsScriptBn: string;
}

export interface GeneratedProject {
  id: string;
  title: string;
  premise: string;
  category: StoryCategoryId;
  duration: StoryDuration;
  format: StoryFormat;
  characterConsistencyGuide: string;
  storyParagraphs: string[];
  narrationScript: string;
  scenes: SceneItem[];
  youtube: YouTubeContent;
  safetyNoteBn: string;
  safetyNoteEn: string;
  createdAt: string;
}
