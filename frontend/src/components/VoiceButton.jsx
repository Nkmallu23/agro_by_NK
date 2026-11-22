import React, { useState, useCallback, useRef } from 'react';
import { SpeakerWaveIcon, SpeakerXMarkIcon } from '@heroicons/react/24/outline';

export default function VoiceButton({ text, lang = 'kn-IN' }) {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const utteranceRef = useRef(null);

  const speak = useCallback(() => {
    if (!window.speechSynthesis) return;

    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }

    // Cancel any ongoing speech
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang;
    utterance.rate = 0.9;
    utterance.pitch = 1;

    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    utteranceRef.current = utterance;
    window.speechSynthesis.speak(utterance);
  }, [text, lang, isSpeaking]);

  if (!('speechSynthesis' in window)) {
    return null;
  }

  return (
    <button
      onClick={speak}
      className={`
        relative p-2 rounded-full transition-all duration-300
        ${
          isSpeaking
            ? 'bg-green-600 text-white shadow-lg shadow-green-600/40'
            : 'text-green-700 hover:bg-green-100'
        }
      `}
      title={isSpeaking ? 'Stop' : 'Read aloud'}
      aria-label={isSpeaking ? 'Stop speaking' : 'Read aloud'}
    >
      {isSpeaking ? (
        <>
          <SpeakerXMarkIcon className="w-5 h-5 relative z-10" />
          {/* Pulsing ring animation */}
          <span className="absolute inset-0 rounded-full bg-green-500 animate-pulse-ring" />
        </>
      ) : (
        <SpeakerWaveIcon className="w-5 h-5" />
      )}
    </button>
  );
}
