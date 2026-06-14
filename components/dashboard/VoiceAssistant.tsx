'use client';

import { useState, useRef } from 'react';
import { Mic, MicOff, Volume2, AlertTriangle } from 'lucide-react';
import { findVoiceAnswer, detectLanguage } from '@/lib/voice-kb';

type Status = 'idle' | 'listening' | 'processing' | 'done' | 'error';

export default function VoiceAssistant() {
  const [status, setStatus] = useState<Status>('idle');
  const [output, setOutput] = useState('Press the microphone and ask your question.');
  const [lang, setLang] = useState<'en-US' | 'ur-PK'>('en-US');
  const recogRef = useRef<any>(null);

  function speak(text: string, language: string) {
    if (!('speechSynthesis' in window)) return;
    const u = new SpeechSynthesisUtterance(text);
    u.lang = language;
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(u);
  }

  async function logQuery(queryText: string, responseText: string | null, langCode: string) {
    try {
      await fetch('/api/voice-query', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ queryText, responseText, languageCode: langCode }),
      });
    } catch {/* non-critical */}
  }

  function handleResult(transcript: string) {
    const detectedLang = detectLanguage(transcript);
    const isUrdu = detectedLang === 'ur-PK';
    setLang(detectedLang);

    setOutput((isUrdu ? 'آپ نے کہا: ' : 'You said: ') + transcript);
    setStatus('processing');

    const answer = findVoiceAnswer(transcript, isUrdu);

    const finalAnswer = answer ?? (isUrdu
      ? 'معذرت، میں اس سوال کا جواب نہیں دے سکا۔ براہ کرم فصلوں کے صفحے پر معلومات دیکھیں۔'
      : 'Sorry, I could not find an answer. Please check the Crops page for details.');

    setTimeout(() => {
      setOutput(finalAnswer);
      setStatus('done');
      speak(finalAnswer, detectedLang);
      logQuery(transcript, finalAnswer, detectedLang);
    }, 400);
  }

  function startListening() {
    const SR = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (!SR) {
      setOutput('Speech recognition not supported. Please use Chrome or Edge.');
      setStatus('error');
      return;
    }

    const recog = new SR();
    recogRef.current = recog;
    recog.lang = 'en-US';
    recog.continuous = false;
    recog.interimResults = false;
    recog.maxAlternatives = 3;

    recog.start();
    setStatus('listening');
    setOutput('Listening... / سن رہا ہے...');

    recog.onresult = (e: any) => {
      handleResult(e.results[0][0].transcript);
    };

    recog.onerror = (e: any) => {
      setStatus('error');
      const msgs: Record<string, string> = {
        'not-allowed': 'Microphone permission denied. / مائیکروفون کی اجازت درکار ہے۔',
        'permission-denied': 'Microphone permission denied. / مائیکروفون کی اجازت درکار ہے۔',
        'no-speech': 'No speech detected. Please try again. / کوئی آواز موصول نہیں ہوئی۔',
        'network': 'Network error during voice recognition.',
      };
      setOutput(msgs[e.error] ?? `Voice error: ${e.error}`);
    };

    recog.onend = () => {
      if (status === 'listening') setStatus('idle');
    };
  }

  function stopListening() {
    recogRef.current?.stop();
    setStatus('idle');
    setOutput('Stopped. Press microphone to ask again.');
  }

  const isListening = status === 'listening';

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
      <h2 className="text-lg font-semibold text-gray-800 mb-1">🎤 Voice Assistant / آواز اسسٹنٹ</h2>
      <p className="text-sm text-gray-500 mb-6">
        Ask in English or Urdu — e.g., "What fertilizer for wheat?" or "گندم کے لیے کون سی کھاد؟"
      </p>

      <div className="flex flex-col items-center gap-4">
        <button
          onClick={isListening ? stopListening : startListening}
          className={`relative w-20 h-20 rounded-full flex items-center justify-center text-white shadow-lg transition-all duration-300
            ${isListening
              ? 'bg-red-500 shadow-red-200 scale-110'
              : 'bg-orange-500 hover:bg-orange-400 hover:scale-105'
            }`}
        >
          {isListening ? (
            <>
              <span className="absolute inset-0 rounded-full bg-red-400 animate-ping opacity-50" />
              <MicOff size={28} />
            </>
          ) : (
            <Mic size={28} />
          )}
        </button>

        <div className="w-full">
          <div
            className={`rounded-xl px-4 py-3 text-sm min-h-[60px] flex items-start gap-2 transition-colors
              ${status === 'error'
                ? 'bg-red-50 text-red-700 border border-red-100'
                : status === 'done'
                ? 'bg-green-50 text-green-800 border border-green-100'
                : 'bg-gray-50 text-gray-700 border border-gray-100'
              }`}
          >
            {status === 'done' && <Volume2 size={16} className="mt-0.5 shrink-0 text-green-600" />}
            {status === 'error' && <AlertTriangle size={16} className="mt-0.5 shrink-0 text-red-500" />}
            <span>{output}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
