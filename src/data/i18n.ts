import type { UiLanguage } from '../types/story';

export const UI_COPY: Record<
  UiLanguage,
  {
    navStudio: string;
    navWorkspace: string;
    navSaved: string;
    newStoryBtn: string;
    heroKicker: string;
    heroTitle: string;
    heroSubtitle: string;
    formatHeading: string;
    formatFull: string;
    formatShorts: string;
    shortsHint: string;
    durationHeading: string;
    categoryHeading: string;
    seedLabel: string;
    seedPlaceholder: string;
    clearBtn: string;
    quickIdeasLabel: string;
    generateBtn: string;
    generatingBtn: string;
    loadingTitle: string;
    loadingDesc: string;
    emptyTitle: string;
    emptyDesc: string;
    saveProject: string;
    savedProject: string;
    copyStory: string;
    copiedStory: string;
    copyAll: string;
    copiedAll: string;
    downloadTxt: string;
    downloadJson: string;
    regenerate: string;
    tabStory: string;
    tabScenes: string;
    tabVoice: string;
    tabVideo: string;
    tabYouTube: string;
    characterGuideTitle: string;
    characterGuideSubtitle: string;
    imageGenUnavailableTitle: string;
    imageGenUnavailableDesc: string;
    copyAllImagePrompts: string;
    copied: string;
    copyPrompt: string;
    voiceHeading: string;
    voiceSubtitle: string;
    voiceMale: string;
    voiceFemale: string;
    styleWhispering: string;
    styleDeepEerie: string;
    styleDramatic: string;
    generateAudioBtn: string;
    generatingAudioBtn: string;
    browserSpeechBtn: string;
    stopSpeechBtn: string;
    downloadWavBtn: string;
    narrationScriptHeading: string;
    copyScriptBtn: string;
    videoPromptsHeading: string;
    videoPromptsSubtitle: string;
    copyAllVideoPrompts: string;
    cameraLabel: string;
    actionLabel: string;
    atmosphereLabel: string;
    sfxLabel: string;
    youtubeHeading: string;
    youtubeSubtitle: string;
    titlesHeading: string;
    descriptionHeading: string;
    hashtagsHeading: string;
    thumbnailHeading: string;
    shortsScriptHeading: string;
    beatsHeading: string;
    savedHeading: string;
    savedSubtitle: string;
    totalProjects: string;
    allCategories: string;
    noSavedTitle: string;
    noSavedDesc: string;
    goToStudio: string;
    openProject: string;
    deleteProject: string;
    sceneLabel: string;
    copyScene: string;
  }
> = {
  bn: {
    navStudio: 'গল্প স্টুডিও',
    navWorkspace: 'প্রজেক্ট আউটপুট',
    navSaved: 'সংরক্ষিত',
    newStoryBtn: 'নতুন গল্প',
    heroKicker: 'বাংলা ও ইংরেজি এআই হরর প্রোডাকশন স্টুডিও',
    heroTitle: 'অন্ধকারের গল্প, দৃশ্য ও ভয়েস তৈরি করুন একসাথে',
    heroSubtitle:
      'মৌলিক বাংলা ভৌতিক গল্প, চরিত্রের ধারাবাহিকতাসহ ৫–১০টি দৃশ্য প্রম্পট, ভিডিও প্রম্পট, বাংলা ভয়েস এবং ইউটিউব প্যাকেজ।',
    formatHeading: 'ফরম্যাট নির্বাচন করুন',
    formatFull: 'পূর্ণাঙ্গ গল্প',
    formatShorts: 'YouTube Shorts',
    shortsHint: '৯:১৬ ভার্টিক্যাল ভিডিওর জন্য হুক, টাইমলাইন বিটস এবং চমকপ্রদ টুইস্টসহ।',
    durationHeading: 'গল্পের দৈর্ঘ্য',
    categoryHeading: 'ক্যাটাগরি বেছে নিন',
    seedLabel: 'গল্পের মূল ধারণা (ঐচ্ছিক)',
    seedPlaceholder: 'যেমন: রাত দুইটায় খালি ট্রেনে অচেনা যাত্রীর রেখে যাওয়া ডায়েরি...',
    clearBtn: 'মুছুন',
    quickIdeasLabel: 'দ্রুত ধারণা:',
    generateBtn: 'হরর গল্প ও প্রজেক্ট তৈরি করুন',
    generatingBtn: 'গল্প ও দৃশ্য তৈরি হচ্ছে...',
    loadingTitle: 'গল্প, দৃশ্য ও প্রম্পট তৈরি হচ্ছে...',
    loadingDesc:
      'মৌলিক বাংলা গল্প, চরিত্রের সামঞ্জস্যপূর্ণ প্রম্পট, ইমেজ-টু-ভিডিও নির্দেশনা এবং ইউটিউব কনটেন্ট প্রস্তুত করা হচ্ছে।',
    emptyTitle: 'আপনার প্রজেক্ট এখানে প্রদর্শিত হবে',
    emptyDesc:
      'বাম দিক থেকে ক্যাটাগরি, দৈর্ঘ্য এবং ফরম্যাট নির্বাচন করে গল্প তৈরি করুন।',
    saveProject: 'প্রজেক্ট সংরক্ষণ',
    savedProject: 'সংরক্ষিত',
    copyStory: 'গল্প কপি',
    copiedStory: 'কপি হয়েছে',
    copyAll: 'সবকিছু কপি',
    copiedAll: 'সব কপি হয়েছে',
    downloadTxt: '.TXT ডাউনলোড',
    downloadJson: '.JSON ডাউনলোড',
    regenerate: 'নতুন তৈরি',
    tabStory: 'গল্প',
    tabScenes: 'দৃশ্য ও ইমেজ প্রম্পট',
    tabVoice: 'বাংলা ভয়েস',
    tabVideo: 'ভিডিও প্রম্পট',
    tabYouTube: 'YouTube কিট',
    characterGuideTitle: 'চরিত্রের ধারাবাহিকতা গাইড (Character Consistency)',
    characterGuideSubtitle: 'সব দৃশ্যে একই চরিত্র বজায় রাখতে এই বিবরণ প্রতিটি প্রম্পটে যুক্ত রয়েছে।',
    imageGenUnavailableTitle: 'সরাসরি AI ইমেজ রেন্ডারিং বর্তমানে উপলব্ধ নয়',
    imageGenUnavailableDesc:
      'বিলিং-সক্রিয় পেইড API কী না থাকায় সরাসরি ছবি জেনারেট করা যাচ্ছে না। তবে নিচের প্রতিটি দৃশ্যের জন্য চরিত্রের ধারাবাহিকতাসহ সম্পূর্ণ রেডি-টু-ইউজ ইমেজ প্রম্পট দেওয়া হয়েছে।',
    copyAllImagePrompts: 'সব ইমেজ প্রম্পট কপি',
    copied: 'কপি হয়েছে',
    copyPrompt: 'প্রম্পট কপি',
    voiceHeading: 'বাংলা ভয়েস জেনারেটর ও ন্যারেশন',
    voiceSubtitle: 'পুরুষ বা নারী কণ্ঠ এবং ভৌতিক বলার ধরন বেছে নিয়ে অডিও তৈরি বা ডাউনলোড করুন।',
    voiceMale: 'পুরুষ কণ্ঠ (Charon)',
    voiceFemale: 'নারী কণ্ঠ (Kore)',
    styleWhispering: 'ফিসফিসে ভৌতিক',
    styleDeepEerie: 'গম্ভীর ও ধীর',
    styleDramatic: 'নাটকীয় থ্রিলার',
    generateAudioBtn: 'বাংলা ভয়েস অডিও তৈরি করুন',
    generatingAudioBtn: 'ভয়েস অডিও তৈরি হচ্ছে...',
    browserSpeechBtn: 'ডিভাইস ভয়েস প্রিভিউ',
    stopSpeechBtn: 'বন্ধ করুন',
    downloadWavBtn: 'অডিও (.WAV) ডাউনলোড',
    narrationScriptHeading: 'সম্পূর্ণ বাংলা ন্যারেশন স্ক্রিপ্ট',
    copyScriptBtn: 'স্ক্রিপ্ট কপি',
    videoPromptsHeading: 'ইমেজ-টু-ভিডিও প্রম্পট (CapCut ও AI Video)',
    videoPromptsSubtitle:
      'প্রতিটি দৃশ্যের জন্য ক্যামেরা মুভমেন্ট, চরিত্রের নড়াচড়া, আবহ এবং সাউন্ড এফেক্ট নির্দেশনা।',
    copyAllVideoPrompts: 'সব ভিডিও প্রম্পট কপি',
    cameraLabel: 'ক্যামেরা মুভমেন্ট',
    actionLabel: 'চরিত্রের মুভমেন্ট',
    atmosphereLabel: 'পরিবেশ ও আলো',
    sfxLabel: 'সাউন্ড এফেক্ট',
    youtubeHeading: 'YouTube ও Shorts কনটেন্ট কিট',
    youtubeSubtitle: 'শিরোনাম, বর্ণনা, ট্রেন্ডিং হ্যাশট্যাগ, থাম্বনেইল প্রম্পট এবং Shorts স্ক্রিপ্ট।',
    titlesHeading: 'আকর্ষণীয় শিরোনাম (Titles)',
    descriptionHeading: 'ভিডিও বর্ণনা (Description)',
    hashtagsHeading: 'ট্রেন্ডিং হ্যাশট্যাগ',
    thumbnailHeading: 'থাম্বনেইল ইমেজ প্রম্পট',
    shortsScriptHeading: 'YouTube Shorts স্ক্রিপ্ট',
    beatsHeading: 'টাইমলাইন বিটস',
    savedHeading: 'সংরক্ষিত প্রজেক্ট লাইব্রেরি',
    savedSubtitle: 'আপনার সংরক্ষিত গল্প, দৃশ্য প্রম্পট, ভিডিও প্রম্পট ও ইউটিউব কনটেন্ট।',
    totalProjects: 'মোট প্রজেক্ট',
    allCategories: 'সবগুলো',
    noSavedTitle: 'এখনো কোনো প্রজেক্ট সংরক্ষিত নেই',
    noSavedDesc: 'গল্প তৈরি করে "প্রজেক্ট সংরক্ষণ" বাটনে চাপ দিলে এখানে যুক্ত হবে।',
    goToStudio: 'স্টুডিওতে যান',
    openProject: 'প্রজেক্ট খুলুন',
    deleteProject: 'মুছুন',
    sceneLabel: 'দৃশ্য',
    copyScene: 'দৃশ্য কপি',
  },
  en: {
    navStudio: 'Story Studio',
    navWorkspace: 'Project Output',
    navSaved: 'Saved Projects',
    newStoryBtn: 'New Story',
    heroKicker: 'Bilingual Bengali & English AI Horror Studio',
    heroTitle: 'Craft Bengali horror stories, scenes, voice & video prompts',
    heroSubtitle:
      'Realistic Bengali horror narratives with 5–10 character-consistent scene prompts, CapCut-ready video prompts, Bengali voice audio, and YouTube kits.',
    formatHeading: 'Story Format',
    formatFull: 'Full Story',
    formatShorts: 'YouTube Shorts',
    shortsHint: 'Vertical 9:16 pacing with an instant hook, timeline beats, and twist ending.',
    durationHeading: 'Story Length',
    categoryHeading: 'Select Category',
    seedLabel: 'Custom Story Idea (Optional)',
    seedPlaceholder: 'e.g., An elevator in a quiet apartment building stops on an unlisted floor at 2 AM...',
    clearBtn: 'Clear',
    quickIdeasLabel: 'Quick starters:',
    generateBtn: 'Generate Horror Project',
    generatingBtn: 'Generating Story & Scenes...',
    loadingTitle: 'Crafting story, scenes & prompts...',
    loadingDesc:
      'Building your Bengali horror story, consistent character sheet, image & video prompts, and YouTube content kit.',
    emptyTitle: 'Your generated project will appear here',
    emptyDesc: 'Pick a category, length, and format on the left, then generate your horror project.',
    saveProject: 'Save Project',
    savedProject: 'Saved',
    copyStory: 'Copy Story',
    copiedStory: 'Copied',
    copyAll: 'Copy All',
    copiedAll: 'All Copied',
    downloadTxt: 'Download .TXT',
    downloadJson: 'Download .JSON',
    regenerate: 'Regenerate',
    tabStory: 'Story',
    tabScenes: 'Scenes & Image Prompts',
    tabVoice: 'Bengali Voice',
    tabVideo: 'Video Prompts',
    tabYouTube: 'YouTube Kit',
    characterGuideTitle: 'Character Consistency Anchor',
    characterGuideSubtitle: 'Embedded across every scene prompt to keep characters visually consistent.',
    imageGenUnavailableTitle: 'Direct AI image rendering is unavailable on this key',
    imageGenUnavailableDesc:
      'Generating image pixels requires a billing-enabled API key. Ready-to-use, character-consistent prompts for every scene are provided below for Midjourney, Leonardo, or Gemini Image.',
    copyAllImagePrompts: 'Copy All Image Prompts',
    copied: 'Copied',
    copyPrompt: 'Copy Prompt',
    voiceHeading: 'Bengali Voice & Narration Studio',
    voiceSubtitle: 'Choose male or female voice and scary storytelling style for audio generation or playback.',
    voiceMale: 'Male Voice (Charon)',
    voiceFemale: 'Female Voice (Kore)',
    styleWhispering: 'Whispering Horror',
    styleDeepEerie: 'Deep & Eerie',
    styleDramatic: 'Dramatic Thriller',
    generateAudioBtn: 'Generate Bengali Audio',
    generatingAudioBtn: 'Generating Audio...',
    browserSpeechBtn: 'Device Voice Preview',
    stopSpeechBtn: 'Stop',
    downloadWavBtn: 'Download .WAV',
    narrationScriptHeading: 'Full Bengali Narration Script',
    copyScriptBtn: 'Copy Script',
    videoPromptsHeading: 'Image-to-Video Prompts (CapCut & AI Video)',
    videoPromptsSubtitle:
      'Each scene includes camera motion, character movement, atmosphere, lighting, and sound effect cues.',
    copyAllVideoPrompts: 'Copy All Video Prompts',
    cameraLabel: 'Camera Movement',
    actionLabel: 'Character Action',
    atmosphereLabel: 'Atmosphere',
    sfxLabel: 'Sound Effects',
    youtubeHeading: 'YouTube & Shorts Content Kit',
    youtubeSubtitle: 'Clickable titles, description, trending hashtags, thumbnail prompt, and Shorts script.',
    titlesHeading: 'YouTube / Shorts Titles',
    descriptionHeading: 'Video Description',
    hashtagsHeading: 'Trending Hashtags',
    thumbnailHeading: 'Thumbnail Image Prompt',
    shortsScriptHeading: 'YouTube Shorts Script',
    beatsHeading: 'Timeline Beats',
    savedHeading: 'Saved Projects Library',
    savedSubtitle: 'Access your saved horror stories, scene prompts, video prompts, and YouTube kits.',
    totalProjects: 'Total Projects',
    allCategories: 'All',
    noSavedTitle: 'No saved projects yet',
    noSavedDesc: 'Generate a horror project and click "Save Project" to keep it in your library.',
    goToStudio: 'Go to Studio',
    openProject: 'Open Project',
    deleteProject: 'Delete',
    sceneLabel: 'Scene',
    copyScene: 'Copy Scene',
  },
};
