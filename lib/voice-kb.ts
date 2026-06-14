import type { VoiceKBEntry } from '@/types';

export const VOICE_KB: VoiceKBEntry[] = [
  {
    keywords_en: ['wheat', 'fertilizer'],
    keywords_ur: ['گندم', 'کھاد'],
    answer_en: 'For wheat, apply 2 bags of Urea and 1 bag of DAP per acre. Apply half Urea at sowing and the rest at first irrigation.',
    answer_ur: 'گندم کے لیے 2 بیگ یوریا اور 1 بیگ ڈی اے پی فی ایکڑ استعمال کریں۔ نصف یوریا بوائی کے وقت اور باقی پہلی آبپاشی پر دیں۔',
  },
  {
    keywords_en: ['rice', 'fertilizer'],
    keywords_ur: ['چاول', 'کھاد'],
    answer_en: 'For rice, apply 2.5 bags of Urea in three split doses and 1 bag of DAP at transplanting.',
    answer_ur: 'چاول کے لیے 2.5 بیگ یوریا تین حصوں میں اور 1 بیگ ڈی اے پی پنیری لگاتے وقت استعمال کریں۔',
  },
  {
    keywords_en: ['cotton', 'disease'],
    keywords_ur: ['کپاس', 'بیماری'],
    answer_en: 'Cotton Leaf Curl Virus is a major disease — control whitefly using Imidacloprid and use resistant varieties.',
    answer_ur: 'کپاس میں کاٹن لیف کرل وائرس بڑی بیماری ہے۔ سفید مکھی کو امیڈاکلوپرڈ سے کنٹرول کریں اور مزاحم اقسام استعمال کریں۔',
  },
  {
    keywords_en: ['sugarcane', 'harvest'],
    keywords_ur: ['گنا', 'کٹائی'],
    answer_en: 'Sugarcane is harvested between December and March.',
    answer_ur: 'گنے کی کٹائی دسمبر سے مارچ کے درمیان ہوتی ہے۔',
  },
  {
    keywords_en: ['maize', 'corn', 'fertilizer'],
    keywords_ur: ['مکئی', 'کھاد'],
    answer_en: 'For maize, apply 2.5 bags of Urea in split doses and 1 bag of DAP at sowing.',
    answer_ur: 'مکئی کے لیے 2.5 بیگ یوریا تقسیم شدہ مقداروں میں اور 1 بیگ ڈی اے پی بوائی کے وقت دیں۔',
  },
  {
    keywords_en: ['potato', 'disease'],
    keywords_ur: ['آلو', 'بیماری'],
    answer_en: 'Late Blight is the major potato disease. Spray Mancozeb or Metalaxyl-based fungicide on affected plants.',
    answer_ur: 'آلو میں لیٹ بلائٹ بڑی بیماری ہے۔ متاثرہ پودوں پر مینکوزب یا میٹالیکسل کا سپرے کریں۔',
  },
  {
    keywords_en: ['weather'],
    keywords_ur: ['موسم'],
    answer_en: 'Please check the live weather panel on your dashboard for current conditions.',
    answer_ur: 'براہ کرم اپنے ڈیش بورڈ پر موسم پینل دیکھیں۔',
  },
  {
    keywords_en: ['market', 'price', 'rate'],
    keywords_ur: ['مارکیٹ', 'قیمت', 'ریٹ'],
    answer_en: 'Check the Crops page for the latest market rates per maund for each crop.',
    answer_ur: 'ہر فصل کے تازہ مارکیٹ ریٹ کے لیے فصلوں کا صفحہ دیکھیں۔',
  },
];

export function findVoiceAnswer(transcript: string, isUrdu: boolean): string | null {
  const lower = transcript.toLowerCase();

  for (const item of VOICE_KB) {
    const keys = isUrdu ? item.keywords_ur : item.keywords_en;
    const matchCount = keys.filter((k) => lower.includes(k.toLowerCase())).length;
    if (matchCount === keys.length) return isUrdu ? item.answer_ur : item.answer_en;
  }

  for (const item of VOICE_KB) {
    const keys = isUrdu ? item.keywords_ur : item.keywords_en;
    if (keys.some((k) => lower.includes(k.toLowerCase()))) {
      return isUrdu ? item.answer_ur : item.answer_en;
    }
  }

  return null;
}

export function detectLanguage(transcript: string): 'ur-PK' | 'en-US' {
  return /[\u0600-\u06FF]/.test(transcript) ? 'ur-PK' : 'en-US';
}
