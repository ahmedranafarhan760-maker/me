import type { StoryCategory, StoryDuration } from '../types/story';

export const HERO_BANNER_IMAGE = '/src/assets/images/hero_moonlit_mist_1797394433741.jpg';

export const STORY_CATEGORIES: StoryCategory[] = [
  {
    id: 'realistic-horror',
    labelBn: 'বাস্তবধর্মী ভৌতিক',
    labelEn: 'Realistic Horror',
    descriptionBn: 'দৈনন্দিন জীবনের অপ্রত্যাশিত ও বাস্তবসম্মত আতঙ্ক।',
    descriptionEn: 'Grounded, realistic suspense rooted in everyday life.',
    imagePath: '/src/assets/images/cat_psychological_horror_1797394437155.jpg',
    samplePromptsBn: [
      'রাত দুইটায় লিফট হঠাৎ মাঝের এক অজানা তলায় থেমে গেল',
      'নতুন ভাড়া বাসার ডোরবেল ঠিক রাত তিনটায় বেজে ওঠে',
    ],
    samplePromptsEn: [
      'At 2 AM the apartment elevator stops on an unlisted floor',
      'The doorbell of a newly rented flat rings precisely at 3 AM',
    ],
  },
  {
    id: 'ghost',
    labelBn: 'অশরীরী ও ভূত',
    labelEn: 'Ghost',
    descriptionBn: 'অতৃপ্ত ছায়া, পুরনো প্রতিধ্বনি ও অশরীরী উপস্থিতি।',
    descriptionEn: 'Lingering apparitions, midnight echoes, and spectral encounters.',
    imagePath: '/src/assets/images/hero_moonlit_mist_1797394433741.jpg',
    samplePromptsBn: [
      'কুয়াশাচ্ছন্ন স্টেশনের শেষ ট্রেনে এক নীরব সহযাত্রী',
      'পুরনো আয়নায় নিজের পেছনে দাঁড়িয়ে থাকা অচেনা ছায়া',
    ],
    samplePromptsEn: [
      'A silent passenger boarding the last midnight train in thick fog',
      'A faint silhouette standing behind the reflection in an old mirror',
    ],
  },
  {
    id: 'paranormal',
    labelBn: 'প্যারানরমাল',
    labelEn: 'Paranormal',
    descriptionBn: 'অতিপ্রাকৃত ঘটনা, অদ্ভুত সংকেত ও ব্যাখ্যাতীত শক্তি।',
    descriptionEn: 'Unexplained phenomena, strange signals, and eerie anomalies.',
    imagePath: '/src/assets/images/cat_supernatural_mystery_1797394436035.jpg',
    samplePromptsBn: [
      'বন্ধ রেডিও থেকে মাঝরাতে ভেসে আসা অদ্ভুত কোড বার্তা',
      'একটি প্রাচীন পকেট ঘড়ি যা ঠিক বারোটায় উল্টো দিকে ঘোরে',
    ],
    samplePromptsEn: [
      'An unplugged radio broadcasting a quiet Bengali whisper at midnight',
      'An antique pocket watch whose hands spin backward at twelve',
    ],
  },
  {
    id: 'mystery',
    labelBn: 'রহস্য',
    labelEn: 'Mystery',
    descriptionBn: 'রুদ্ধশ্বাস রহস্য, হারানো সূত্র ও অপ্রত্যাশিত সমাপ্তি।',
    descriptionEn: 'Suspenseful mysteries, hidden clues, and chilling twists.',
    imagePath: '/src/assets/images/cat_forest_mystery_1797394435506.jpg',
    samplePromptsBn: [
      'পাহাড়ি ডাকবাংলোর লগবুকে লেখা নিখোঁজ অতিথির শেষ পাতা',
      'একটি খালি চিঠির খাম যা প্রতি বছর একই তারিখে দরজায় আসে',
    ],
    samplePromptsEn: [
      'The missing guest entry in a misty hill-station bungalow logbook',
      'An unmarked envelope arriving under the door on the same date every year',
    ],
  },
  {
    id: 'haunted-house',
    labelBn: 'ভুতুড়ে বাড়ি',
    labelEn: 'Haunted House',
    descriptionBn: 'পুরনো জমিদার বাড়ি, বন্ধ চিলেকোঠা ও অন্ধকার করিডোর।',
    descriptionEn: 'Abandoned mansions, locked attics, and shadowy corridors.',
    imagePath: '/src/assets/images/cat_haunted_house_1797394436128.jpg',
    samplePromptsBn: [
      'শতবর্ষী জমিদার বাড়ির তালাবদ্ধ ঘরে হারমোনিয়ামের সুর',
      'বর্ষার রাতে পুরনো সিঁড়িতে ভেজা পায়ের অদৃশ্য ছাপ',
    ],
    samplePromptsEn: [
      'A faint harmonium melody echoing from a locked zamindar attic',
      'Wet footprints appearing silently on an antique wooden staircase',
    ],
  },
  {
    id: 'village-horror',
    labelBn: 'গ্রামের ভৌতিক গল্প',
    labelEn: 'Village Horror',
    descriptionBn: 'নিঝুম খেয়াঘাট, বাঁশবাগান ও গ্রামীণ লোককথার ভয়।',
    descriptionEn: 'Misty riverbanks, bamboo groves, and rural Bengali folklore.',
    imagePath: '/src/assets/images/cat_mysterious_village_1797394437100.jpg',
    samplePromptsBn: [
      'অমাবস্যার রাতে খেয়াঘাটে অপেক্ষমাণ এক অচেনা মাঝি',
      'নিঝুম গ্রামের বাঁশবাগানে মাঝরাতে শোনা পায়ের নূপুরের শব্দ',
    ],
    samplePromptsEn: [
      'An unknown boatman waiting at the misty river ghat on a moonless night',
      'Faint footsteps echoing through a silent bamboo trail after midnight',
    ],
  },
];

export const STORY_DURATIONS: Array<{
  value: StoryDuration;
  labelBn: string;
  labelEn: string;
  scenesHintBn: string;
  scenesHintEn: string;
}> = [
  {
    value: '30s',
    labelBn: '৩০ সেকেন্ড',
    labelEn: '30 sec',
    scenesHintBn: '৫ দৃশ্য · শর্টস',
    scenesHintEn: '5 scenes · Quick',
  },
  {
    value: '1m',
    labelBn: '১ মিনিট',
    labelEn: '1 min',
    scenesHintBn: '৬ দৃশ্য',
    scenesHintEn: '6 scenes',
  },
  {
    value: '3m',
    labelBn: '৩ মিনিট',
    labelEn: '3 min',
    scenesHintBn: '৮ দৃশ্য',
    scenesHintEn: '8 scenes',
  },
  {
    value: '5m',
    labelBn: '৫ মিনিট',
    labelEn: '5 min',
    scenesHintBn: '১০ দৃশ্য',
    scenesHintEn: '10 scenes',
  },
];

export function getCategoryById(id: StoryCategory['id']): StoryCategory {
  return STORY_CATEGORIES.find((c) => c.id === id) ?? STORY_CATEGORIES[0];
}
