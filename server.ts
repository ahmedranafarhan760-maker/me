import 'dotenv/config';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import type { Request, Response } from 'express';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const isProduction = process.env.NODE_ENV === 'production';

type StoryCategoryId =
  | 'realistic-horror'
  | 'ghost'
  | 'paranormal'
  | 'mystery'
  | 'haunted-house'
  | 'village-horror';

type StoryDuration = '30s' | '1m' | '3m' | '5m';
type StoryFormat = 'full' | 'shorts';
type VoiceGender = 'male' | 'female';
type VoiceStyleId = 'whispering' | 'deep-eerie' | 'dramatic';

const CATEGORY_MAP: Record<StoryCategoryId, { bn: string; en: string }> = {
  'realistic-horror': { bn: 'বাস্তবধর্মী ভৌতিক', en: 'Realistic Horror' },
  ghost: { bn: 'অশরীরী ও ভূত', en: 'Ghost' },
  paranormal: { bn: 'প্যারানরমাল', en: 'Paranormal' },
  mystery: { bn: 'রহস্য', en: 'Mystery' },
  'haunted-house': { bn: 'ভুতুড়ে বাড়ি', en: 'Haunted House' },
  'village-horror': { bn: 'গ্রামের ভৌতিক গল্প', en: 'Village Horror' },
};

const DURATION_CONFIG: Record<
  StoryDuration,
  { scenesCount: number; wordGuidance: string; labelBn: string; labelEn: string }
> = {
  '30s': {
    scenesCount: 5,
    wordGuidance:
      'Around 95-130 Bengali words divided into 3-4 punchy paragraphs (30-second ultra-fast micro-horror with an instant hook and sharp twist).',
    labelBn: '৩০ সেকেন্ড',
    labelEn: '30 seconds',
  },
  '1m': {
    scenesCount: 6,
    wordGuidance:
      'Around 180-230 Bengali words divided into 4-5 crisp, atmospheric paragraphs (1-minute read/narration).',
    labelBn: '১ মিনিট',
    labelEn: '1 minute',
  },
  '3m': {
    scenesCount: 8,
    wordGuidance:
      'Around 460-560 Bengali words divided into 6-8 immersive paragraphs with slow-building suspense (3-minute read/narration).',
    labelBn: '৩ মিনিট',
    labelEn: '3 minutes',
  },
  '5m': {
    scenesCount: 10,
    wordGuidance:
      'Around 760-900 Bengali words divided into 9-12 richly detailed literary paragraphs with deep atmospheric tension (5-minute read/narration).',
    labelBn: '৫ মিনিট',
    labelEn: '5 minutes',
  },
};

const VALID_FORMATS = new Set<StoryFormat>(['full', 'shorts']);

function getAiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    throw new Error('MISSING_GEMINI_API_KEY');
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });
}

function getAudioAiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    throw new Error('MISSING_GEMINI_API_KEY');
  }
  return new GoogleGenAI({
    apiKey,
    apiVersion: 'v1beta',
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });
}

const audioAi = process.env.GEMINI_API_KEY?.trim() ? getAudioAiClient() : null;

const STORY_RESPONSE_SCHEMA = {
  type: 'object',
  properties: {
    title: {
      type: 'string',
      description: 'Evocative, atmospheric literary Bengali title for the horror story.',
    },
    premise: {
      type: 'string',
      description: 'A 1-2 sentence atmospheric Bengali premise/hook introducing the story.',
    },
    characterConsistencyGuide: {
      type: 'string',
      description:
        'Detailed English visual anchor of the main character(s) (age, facial features, hairstyle, exact clothing, colors, signature prop) repeated identically across all scenes for visual consistency.',
    },
    storyParagraphs: {
      type: 'array',
      items: { type: 'string' },
      description: 'The complete fictional Bengali horror story divided into engaging paragraphs.',
    },
    narrationScript: {
      type: 'string',
      description:
        'Complete Bengali voiceover narration script with atmospheric audio/delivery cues in square brackets like [ধীর ও গম্ভীর কণ্ঠে], [নীরবতা - ২ সেকেন্ড], [ফিসফিস করে].',
    },
    scenes: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          sceneNumber: { type: 'integer' },
          sceneTitleBn: { type: 'string' },
          sceneTitleEn: { type: 'string' },
          sceneDescriptionBn: { type: 'string' },
          sceneDescriptionEn: { type: 'string' },
          imagePromptEn: {
            type: 'string',
            description:
              'Detailed English AI image prompt for cinematic dark atmospheric horror art. Must explicitly include the consistent character description from characterConsistencyGuide, cinematic lighting, and realistic background. No gore.',
          },
          videoPromptEn: {
            type: 'string',
            description:
              'Ready-to-use image-to-video prompt compatible with CapCut, Runway, Kling, and Pika combining camera motion, character motion, dark atmosphere, and soundscape.',
          },
          cameraMovementEn: { type: 'string' },
          characterActionEn: { type: 'string' },
          atmosphereEn: { type: 'string' },
          soundEffectEn: { type: 'string' },
        },
        required: [
          'sceneNumber',
          'sceneTitleBn',
          'sceneTitleEn',
          'sceneDescriptionBn',
          'sceneDescriptionEn',
          'imagePromptEn',
          'videoPromptEn',
          'cameraMovementEn',
          'characterActionEn',
          'atmosphereEn',
          'soundEffectEn',
        ],
      },
      description: '5 to 10 chronological scene objects matching the target story length.',
    },
    youtube: {
      type: 'object',
      properties: {
        titles: {
          type: 'array',
          items: { type: 'string' },
          description: '3 catchy YouTube Shorts / YouTube Video titles in Bengali & English mix.',
        },
        descriptionBn: {
          type: 'string',
          description: 'Engaging YouTube video description in Bengali with fictional disclaimer.',
        },
        hashtags: {
          type: 'array',
          items: { type: 'string' },
          description: '6-8 trending-style Bengali & English horror hashtags.',
        },
        thumbnailPromptEn: {
          type: 'string',
          description:
            'High-CTR cinematic dark horror YouTube thumbnail AI image prompt with dramatic purple rim light, suspenseful framing, no gore, no text.',
        },
        hookBn: { type: 'string' },
        beats: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              timeRange: { type: 'string' },
              visualCueBn: { type: 'string' },
              narrationBn: { type: 'string' },
            },
            required: ['timeRange', 'visualCueBn', 'narrationBn'],
          },
        },
        twistEndingBn: { type: 'string' },
        shortsScriptBn: { type: 'string' },
      },
      required: [
        'titles',
        'descriptionBn',
        'hashtags',
        'thumbnailPromptEn',
        'hookBn',
        'beats',
        'twistEndingBn',
        'shortsScriptBn',
      ],
    },
    safetyNoteBn: {
      type: 'string',
      description: 'Short Bengali fictional disclaimer.',
    },
    safetyNoteEn: {
      type: 'string',
      description: 'Short English fictional disclaimer.',
    },
  },
  required: [
    'title',
    'premise',
    'characterConsistencyGuide',
    'storyParagraphs',
    'narrationScript',
    'scenes',
    'youtube',
    'safetyNoteBn',
    'safetyNoteEn',
  ],
};

function isRateLimitError(message: string): boolean {
  const lower = message.toLowerCase();
  return (
    lower.includes('429') ||
    lower.includes('resource_exhausted') ||
    lower.includes('rate limit') ||
    lower.includes('quota')
  );
}

function isAuthError(message: string): boolean {
  return (
    message === 'MISSING_GEMINI_API_KEY' ||
    message.includes('API_KEY_INVALID') ||
    message.includes('PERMISSION_DENIED')
  );
}

async function callStoryModel(
  ai: GoogleGenAI,
  model: 'gemini-4-hydrogen' | 'gemini-3.5-flash-lite',
  userPrompt: string,
  systemInstruction: string
) {
  const interaction = await ai.interactions.create({
    model,
    input: userPrompt,
    system_instruction: systemInstruction,
    store: false,
    response_format: {
      type: 'text',
      mime_type: 'application/json',
      schema: STORY_RESPONSE_SCHEMA,
    },
  });

  const rawText = interaction.output_text?.trim();
  if (!rawText) {
    throw new Error('EMPTY_MODEL_RESPONSE');
  }

  return JSON.parse(rawText);
}

async function generateStoryWithRetry(
  ai: GoogleGenAI,
  category: StoryCategoryId,
  duration: StoryDuration,
  format: StoryFormat,
  customIdea: string
) {
  const categoryInfo = CATEGORY_MAP[category];
  const durationInfo = DURATION_CONFIG[duration];
  const aspectHint =
    format === 'shorts'
      ? 'vertical 9:16 portrait framing'
      : 'cinematic 16:9 widescreen framing';

  const systemInstruction = [
    'You are an acclaimed Bengali literary horror author, film director, and YouTube storytelling producer.',
    'Write natural, evocative, realistic standard Bengali (প্রমিত বাংলা) for story, narration, and Bengali labels, and crisp production-grade English for imagePromptEn, videoPromptEn, characterConsistencyGuide, and thumbnailPromptEn.',
    'STRICT SAFETY & CONTENT RULES:',
    '1. Every story MUST be 100% original and purely fictional. Never claim or imply fictional events are verified true events.',
    '2. ZERO graphic violence, gore, blood splatter, mutilation, torture, sexual violence, or self-harm. Focus on realism, suspense, eerie shadows, mist, uncanny sounds, and psychological dread.',
    '3. CHARACTER CONSISTENCY RULE: Define one clear characterConsistencyGuide (e.g., "A 28-year-old Bengali man named Arko wearing a dark navy jacket, glasses, carrying a brass flashlight...") and explicitly embed those exact character traits in EVERY scene imagePromptEn so an AI image generator keeps the character identical across all scenes.',
    `4. SCENE COUNT RULE: Generate exactly ${durationInfo.scenesCount} chronological scenes (numbered 1 to ${durationInfo.scenesCount}).`,
    '5. VIDEO PROMPT RULE: For each scene, generate a CapCut / Runway / Kling compatible image-to-video prompt specifying camera movement, character movement, atmospheric effects, lighting, and sound effect cues.',
  ].join('\n');

  const userPrompt = [
    `Generate a complete Bengali horror story production package:`,
    `- Category: ${categoryInfo.bn} (${categoryInfo.en})`,
    `- Duration: ${durationInfo.labelEn} (${durationInfo.labelBn})`,
    `- Format: ${format === 'shorts' ? 'YouTube Shorts (Vertical 9:16 fast-paced horror)' : 'Full Cinematic Story'}`,
    `- Story Word Target: ${durationInfo.wordGuidance}`,
    `- Scene Count: Exactly ${durationInfo.scenesCount} scenes (between 5 and 10).`,
    `- Visual Style for all Image Prompts: "${aspectHint}, ultra-realistic dark cinematic horror photography, deep obsidian shadows with subtle royal purple moonlight rim lighting, realistic South Asian / Bengali setting, 8k film still".`,
    customIdea
      ? `- Story Idea / Seed: "${customIdea}"`
      : `- Story Idea: Invent a fresh, grounded, original Bengali horror plot with realistic human emotions and eerie atmosphere.`,
    `- Include a complete YouTube Content Kit (3 clickable titles, SEO Bengali description, trending hashtags, high-CTR thumbnail image prompt, Shorts hook, timed beats, twist ending, and ready Shorts narration script).`,
  ].join('\n');

  const models: Array<'gemini-4-hydrogen' | 'gemini-3.5-flash-lite'> = [
    'gemini-4-hydrogen',
    'gemini-3.5-flash-lite',
  ];

  let lastError: unknown;

  for (const model of models) {
    for (let attempt = 0; attempt < 2; attempt++) {
      try {
        return await callStoryModel(ai, model, userPrompt, systemInstruction);
      } catch (error) {
        lastError = error;
        const msg = error instanceof Error ? error.message : String(error);

        if (isAuthError(msg)) {
          throw error;
        }

        if (isRateLimitError(msg)) {
          break;
        }

        if (attempt === 0) {
          await new Promise((resolve) => setTimeout(resolve, 500));
        }
      }
    }
  }

  throw lastError;
}

const VOICE_STYLE_PROMPT: Record<VoiceStyleId, string> = {
  whispering:
    'Soft, hushed, spine-chilling whispering horror storyteller in Bengali with eerie tension and natural dramatic pauses.',
  'deep-eerie':
    'Deep, slow-paced, ominous Bengali midnight horror narrator with haunting gravity and suspenseful pauses.',
  dramatic:
    'Expressive, cinematic Bengali thriller storyteller shifting smoothly from calm mystery to tense climax.',
};

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true });
  });

  app.post('/api/stories/generate', async (req: Request, res: Response) => {
    try {
      const body = req.body ?? {};
      const category = body.category as StoryCategoryId;
      const duration = (body.duration || '1m') as StoryDuration;
      const format = (body.format || 'full') as StoryFormat;
      const customIdea =
        typeof body.customIdea === 'string' ? body.customIdea.trim().slice(0, 300) : '';

      if (!category || !(category in CATEGORY_MAP)) {
        res.status(400).json({
          error: 'অবৈধ গল্পের ক্যাটাগরি নির্বাচন করা হয়েছে। / Invalid story category.',
          code: 'INVALID_CATEGORY',
        });
        return;
      }

      if (!duration || !(duration in DURATION_CONFIG)) {
        res.status(400).json({
          error: 'গল্পের সময়কাল ৩০ সেকেন্ড, ১, ৩ বা ৫ মিনিট হতে হবে। / Invalid duration.',
          code: 'INVALID_DURATION',
        });
        return;
      }

      if (!VALID_FORMATS.has(format)) {
        res.status(400).json({
          error: 'অবৈধ ফরম্যাট নির্বাচন করা হয়েছে। / Invalid story format.',
          code: 'INVALID_FORMAT',
        });
        return;
      }

      const ai = getAiClient();
      const generated = await generateStoryWithRetry(ai, category, duration, format, customIdea);

      const rawScenes = Array.isArray(generated.scenes) ? generated.scenes.slice(0, 10) : [];

      res.json({
        id: crypto.randomUUID(),
        title: String(generated.title || 'নামহীন রহস্য'),
        premise: String(generated.premise || ''),
        category,
        duration,
        format,
        characterConsistencyGuide: String(generated.characterConsistencyGuide || ''),
        storyParagraphs: Array.isArray(generated.storyParagraphs)
          ? generated.storyParagraphs.map((p: unknown) => String(p))
          : [],
        narrationScript: String(generated.narrationScript || ''),
        scenes: rawScenes.map((scene: Record<string, unknown>, idx: number) => ({
          sceneNumber: Number(scene.sceneNumber || idx + 1),
          sceneTitleBn: String(scene.sceneTitleBn || `দৃশ্য ${idx + 1}`),
          sceneTitleEn: String(scene.sceneTitleEn || `Scene ${idx + 1}`),
          sceneDescriptionBn: String(scene.sceneDescriptionBn || ''),
          sceneDescriptionEn: String(scene.sceneDescriptionEn || ''),
          imagePromptEn: String(scene.imagePromptEn || ''),
          videoPromptEn: String(scene.videoPromptEn || ''),
          cameraMovementEn: String(scene.cameraMovementEn || ''),
          characterActionEn: String(scene.characterActionEn || ''),
          atmosphereEn: String(scene.atmosphereEn || ''),
          soundEffectEn: String(scene.soundEffectEn || ''),
        })),
        youtube: {
          titles: Array.isArray(generated.youtube?.titles)
            ? generated.youtube.titles.map((t: unknown) => String(t))
            : [String(generated.title || 'Bangla Horror Story')],
          descriptionBn: String(generated.youtube?.descriptionBn || ''),
          hashtags: Array.isArray(generated.youtube?.hashtags)
            ? generated.youtube.hashtags.map((h: unknown) => String(h))
            : ['#BanglaHorror', '#HorrorStoryAI', '#YouTubeShorts'],
          thumbnailPromptEn: String(generated.youtube?.thumbnailPromptEn || ''),
          hookBn: String(generated.youtube?.hookBn || ''),
          beats: Array.isArray(generated.youtube?.beats)
            ? generated.youtube.beats.map((b: Record<string, unknown>) => ({
                timeRange: String(b.timeRange || ''),
                visualCueBn: String(b.visualCueBn || ''),
                narrationBn: String(b.narrationBn || ''),
              }))
            : [],
          twistEndingBn: String(generated.youtube?.twistEndingBn || ''),
          shortsScriptBn: String(generated.youtube?.shortsScriptBn || ''),
        },
        safetyNoteBn: String(
          generated.safetyNoteBn ||
            'এটি সম্পূর্ণ কাল্পনিক একটি ভৌতিক কাহিনী। বাস্তবের কোনো ঘটনা বা ব্যক্তির সাথে এর কোনো সম্পর্ক নেই।'
        ),
        safetyNoteEn: String(
          generated.safetyNoteEn ||
            'This is a purely fictional horror story created for storytelling and entertainment.'
        ),
        createdAt: new Date().toISOString(),
      });
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      console.error('Story generation failed:', message);

      if (isAuthError(message)) {
        res.status(503).json({
          error:
            'সার্ভারে Gemini API কী সঠিকভাবে কনফিগার করা নেই। Settings > Secrets যাচাই করুন। / Gemini API key is missing or invalid.',
          code: 'API_KEY_ERROR',
        });
        return;
      }

      if (isRateLimitError(message)) {
        res.status(429).json({
          error:
            'ফ্রি টিয়ারের দৈনিক সীমা পূর্ণ হয়েছে। কিছুক্ষণ পর চেষ্টা করুন অথবা Settings > Secrets থেকে পেইড API কী নির্বাচন করুন। / Daily Free Tier quota reached.',
          code: 'RATE_LIMITED',
        });
        return;
      }

      res.status(500).json({
        error: 'গল্প তৈরি করতে সমস্যা হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন। / Failed to generate story.',
        code: 'GENERATION_FAILED',
      });
    }
  });

  app.post('/api/audio/generate', async (req: Request, res: Response) => {
    try {
      const body = req.body ?? {};
      const rawText = typeof body.text === 'string' ? body.text.trim() : '';
      const voiceGender: VoiceGender = body.voiceGender === 'female' ? 'female' : 'male';
      const voiceStyle: VoiceStyleId =
        body.voiceStyle === 'whispering' || body.voiceStyle === 'dramatic'
          ? body.voiceStyle
          : 'deep-eerie';

      if (!rawText) {
        res.status(400).json({
          error: 'অডিও তৈরির জন্য ন্যারেশন টেক্সট প্রয়োজন। / Narration text is required.',
          code: 'INVALID_TEXT',
        });
        return;
      }

      const client = audioAi ?? getAudioAiClient();
      // Strip bracketed stage directions for clean spoken delivery, cap to ~1800 chars for reliable latency
      const spokenText = rawText
        .replace(/\[[^\]]+\]/g, ' ... ')
        .replace(/\s+/g, ' ')
        .trim()
        .slice(0, 1800);

      const voiceName = voiceGender === 'female' ? 'Kore' : 'Charon';
      const stylePrompt = VOICE_STYLE_PROMPT[voiceStyle];

      const interaction = await client.interactions.create({
        model: 'gemini-3.8-flash-lite-tts',
        input: [
          {
            type: 'text',
            text: spokenText,
            annotations: [
              {
                type: 'speech_metadata',
                style: stylePrompt,
              },
            ],
          },
        ],
        response_format: { type: 'audio' },
        generation_config: {
          speech_config: [
            {
              voice: voiceName,
            },
          ],
        },
        store: false,
      });

      const audio = interaction.output_audio;
      if (!audio?.data) {
        throw new Error('EMPTY_AUDIO_RESPONSE');
      }

      const mimeType = audio.mime_type || 'audio/wav';
      res.json({
        audioDataUrl: `data:${mimeType};base64,${audio.data}`,
        mimeType,
        voice: voiceName,
      });
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      console.error('Audio generation failed:', message);

      if (isAuthError(message)) {
        res.status(503).json({
          error:
            'Gemini API কী সঠিকভাবে কনফিগার করা নেই। / Gemini API key is missing or invalid.',
          code: 'API_KEY_ERROR',
        });
        return;
      }

      if (isRateLimitError(message)) {
        res.status(429).json({
          error:
            'ভয়েস জেনারেশনের সীমা পূর্ণ হয়েছে। নিচের ন্যারেশন স্ক্রিপ্ট ব্যবহার করুন অথবা ব্রাউজার ভয়েস প্রিভিউ চেষ্টা করুন। / Voice quota reached; use narration script or browser speech preview.',
          code: 'RATE_LIMITED',
        });
        return;
      }

      res.status(500).json({
        error:
          'এই মুহূর্তে সার্ভার থেকে অডিও তৈরি করা সম্ভব হয়নি। আপনি ন্যারেশন স্ক্রিপ্টটি সরাসরি কপি বা ব্রাউজার ভয়েসে শুনতে পারেন। / Server audio unavailable right now.',
        code: 'AUDIO_UNAVAILABLE',
      });
    }
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: false,
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    if (fs.existsSync(distPath)) {
      app.use(express.static(distPath));
      app.get('*', (_req: Request, res: Response) => {
        res.sendFile(path.join(distPath, 'index.html'));
      });
    }
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Horror Story AI server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
