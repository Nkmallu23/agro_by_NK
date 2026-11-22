import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  SparklesIcon,
  PaperAirplaneIcon,
  MicrophoneIcon,
  StopIcon,
  ArrowPathIcon,
  ShieldCheckIcon,
  LightBulbIcon,
  ChatBubbleBottomCenterTextIcon,
  SpeakerWaveIcon,
  SpeakerXMarkIcon,
  InformationCircleIcon
} from '@heroicons/react/24/outline';
import { useLanguage } from '../context/LanguageContext';
import { useFarmer } from '../context/FarmerContext';

const STORAGE_KEY = 'agroguide_assistant_chat_history_v1';

export default function AiAssistant() {
  const { t, language } = useLanguage();
  const { farmer } = useFarmer();

  const [messages, setMessages] = useState(() => {
    try {
      const saved = sessionStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (e) {
      // ignore
    }
    return [];
  });

  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [speakingMessageId, setSpeakingMessageId] = useState(null);
  const [errorMessage, setErrorMessage] = useState(null);

  const messagesEndRef = useRef(null);
  const recognitionRef = useRef(null);
  const utteranceRef = useRef(null);

  // Auto-scroll to bottom of messages
  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, loading, scrollToBottom]);

  // Persist messages in sessionStorage
  useEffect(() => {
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
    } catch (e) {
      // ignore
    }
  }, [messages]);

  // Clean up speech synthesis & recognition on unmount
  useEffect(() => {
    return () => {
      if (window.speechSynthesis) window.speechSynthesis.cancel();
      if (recognitionRef.current) {
        try { recognitionRef.current.abort(); } catch (e) {}
      }
    };
  }, []);

  // Text-to-speech for assistant messages
  const toggleSpeak = (id, text) => {
    if (!('speechSynthesis' in window)) return;

    if (speakingMessageId === id) {
      window.speechSynthesis.cancel();
      setSpeakingMessageId(null);
      return;
    }

    window.speechSynthesis.cancel();
    // Clean markdown hashes/asterisks for cleaner audio
    const plainText = text.replace(/[*#_`]/g, '').trim();
    const utterance = new SpeechSynthesisUtterance(plainText);
    utterance.lang = language === 'kn' ? 'kn-IN' : 'en-IN';
    utterance.rate = 0.92;

    utterance.onstart = () => setSpeakingMessageId(id);
    utterance.onend = () => setSpeakingMessageId(null);
    utterance.onerror = () => setSpeakingMessageId(null);

    utteranceRef.current = utterance;
    window.speechSynthesis.speak(utterance);
  };

  // Speech Recognition (Voice Input)
  const toggleListening = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert(language === 'kn' ? 'ನಿಮ್ಮ ಬ್ರೌಸರ್ ಧ್ವನಿ ಇನ್‌ಪುಟ್ ಅನ್ನು ಬೆಂಬಲಿಸುವುದಿಲ್ಲ.' : 'Voice recognition is not supported in this browser.');
      return;
    }

    if (isListening && recognitionRef.current) {
      recognitionRef.current.stop();
      setIsListening(false);
      return;
    }

    try {
      const recognition = new SpeechRecognition();
      recognition.lang = language === 'kn' ? 'kn-IN' : 'en-IN';
      recognition.continuous = false;
      recognition.interimResults = false;

      recognition.onstart = () => {
        setIsListening(true);
        setErrorMessage(null);
      };

      recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        if (transcript) {
          setInput((prev) => (prev ? `${prev} ${transcript}` : transcript));
        }
      };

      recognition.onerror = (event) => {
        console.warn('Speech recognition error:', event.error);
        setIsListening(false);
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognitionRef.current = recognition;
      recognition.start();
    } catch (err) {
      console.error('Speech recognition start failed:', err);
      setIsListening(false);
    }
  };

  // Send message
  const handleSend = async (overrideText = null) => {
    const textToSend = (overrideText !== null ? overrideText : input).trim();
    if (!textToSend || loading) return;

    setErrorMessage(null);
    const userMessage = {
      id: `user_${Date.now()}`,
      role: 'user',
      content: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setInput('');
    setLoading(true);

    try {
      const payloadMessages = newMessages.map(m => ({
        role: m.role === 'user' ? 'user' : 'assistant',
        content: m.content
      }));

      const res = await fetch('/api/assistant/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: payloadMessages,
          language: language || 'kn',
          cropContext: farmer?.crops?.join(', ') || ''
        })
      });

      const json = await res.json();
      if (!res.ok || !json.success) {
        throw new Error(json.message || t('assistant.errorMsg'));
      }

      const assistantMessage = {
        id: `assistant_${Date.now()}`,
        role: 'assistant',
        content: json.data?.reply || '',
        summary: json.data?.summary || '',
        verifiedFacts: json.data?.verifiedFacts || [],
        suggestions: json.data?.suggestions || [],
        suggestedFollowUps: json.data?.suggestedFollowUps || [],
        isLiveAI: json.isLiveAI,
        provider: json.provider,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch (err) {
      console.error('Failed to get assistant response:', err);
      setErrorMessage(err.message || t('assistant.errorMsg'));
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const clearChat = () => {
    if (window.confirm(t('assistant.clearConfirm'))) {
      if (window.speechSynthesis) window.speechSynthesis.cancel();
      setMessages([]);
      try {
        sessionStorage.removeItem(STORAGE_KEY);
      } catch (e) {}
    }
  };

  const quickPrompts = t('assistant.quickPrompts') || [];

  return (
    <div className="max-w-4xl mx-auto px-3 sm:px-6 py-4 flex flex-col h-[calc(100vh-5rem)]">
      {/* Header bar */}
      <div className="flex items-center justify-between pb-3 border-b border-green-200 flex-shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-green-600 to-emerald-500 flex items-center justify-center text-white shadow-md">
            <SparklesIcon className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-lg sm:text-xl font-bold text-gray-900">
                {t('assistant.title')}
              </h1>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold bg-green-100 text-green-800">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-ping" />
                {t('assistant.onlineBadge')}
              </span>
            </div>
            <p className="text-xs text-gray-500 line-clamp-1">
              {t('assistant.subtitle')}
            </p>
          </div>
        </div>

        {messages.length > 0 && (
          <button
            onClick={clearChat}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors border border-gray-200"
            title={t('assistant.newChat')}
          >
            <ArrowPathIcon className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">{t('assistant.newChat')}</span>
          </button>
        )}
      </div>

      {/* Messages Thread Container */}
      <div className="flex-1 overflow-y-auto py-4 space-y-4">
        {messages.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center p-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-green-100 to-emerald-200 flex items-center justify-center text-3xl mb-3 shadow-inner">
              🌾
            </div>
            <h2 className="text-base sm:text-lg font-bold text-gray-800 mb-1">
              {language === 'kn' ? 'ನಮಸ್ಕಾರ! ನಾನು ನಿಮ್ಮ ಅಗ್ರೋಗೈಡ್ ಕೃಷಿ ಮಿತ್ರ' : 'Welcome! I am your AgroGuide Agricultural Assistant'}
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 max-w-md mb-6">
              {t('assistant.emptyConversation')}
            </p>

            {/* Suggested Question Chips */}
            <div className="w-full max-w-xl text-left">
              <p className="text-xs font-semibold text-green-800 mb-2 flex items-center gap-1.5">
                <LightBulbIcon className="w-4 h-4 text-amber-500" />
                {t('assistant.quickPromptsTitle')}
              </p>
              <div className="flex flex-wrap gap-2">
                {quickPrompts.map((prompt, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSend(prompt)}
                    className="text-xs bg-white hover:bg-green-50 text-gray-700 hover:text-green-800 px-3 py-2 rounded-xl border border-green-200 shadow-sm transition-all text-left flex items-center gap-2 group hover:border-green-400"
                  >
                    <span className="text-green-600 font-bold group-hover:translate-x-0.5 transition-transform">→</span>
                    <span>{prompt}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        ) : (
          messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
            >
              {/* Message Bubble */}
              <div
                className={`max-w-[92%] sm:max-w-[85%] rounded-2xl p-4 shadow-sm ${
                  msg.role === 'user'
                    ? 'bg-gradient-to-r from-green-700 to-emerald-600 text-white rounded-br-none'
                    : 'bg-white border border-green-100 text-gray-800 rounded-bl-none'
                }`}
              >
                {/* Assistant Bubble Header */}
                {msg.role === 'assistant' && (
                  <div className="flex items-center justify-between pb-2 mb-2 border-b border-gray-100 text-xs">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-green-800 flex items-center gap-1">
                        🌾 {t('assistant.kannadaTag')}
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                          msg.isLiveAI
                            ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                            : 'bg-amber-100 text-amber-800 border border-amber-300'
                        }`}
                      >
                        {msg.isLiveAI ? '⚡ Gemini AI' : '📚 Knowledge Base'}
                      </span>
                    </div>

                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => toggleSpeak(msg.id, msg.content)}
                        className="p-1 rounded hover:bg-gray-100 text-gray-600 transition-colors"
                        title={speakingMessageId === msg.id ? t('assistant.stopAudio') : t('assistant.readAloud')}
                      >
                        {speakingMessageId === msg.id ? (
                          <SpeakerXMarkIcon className="w-4 h-4 text-red-500 animate-pulse" />
                        ) : (
                          <SpeakerWaveIcon className="w-4 h-4" />
                        )}
                      </button>
                      <span className="text-[10px] text-gray-400">{msg.timestamp}</span>
                    </div>
                  </div>
                )}

                {/* Content body */}
                <div className={`prose prose-sm max-w-none ${msg.role === 'user' ? 'text-white' : 'text-gray-800'}`}>
                  {msg.content.split('\n\n').map((paragraph, pIdx) => {
                    if (paragraph.startsWith('### ')) {
                      return (
                        <h3 key={pIdx} className="text-base font-bold text-green-900 mt-2 mb-1">
                          {paragraph.replace('### ', '')}
                        </h3>
                      );
                    }
                    if (paragraph.startsWith('#### ')) {
                      return (
                        <h4 key={pIdx} className="text-sm font-semibold text-green-800 mt-2 mb-1">
                          {paragraph.replace('#### ', '')}
                        </h4>
                      );
                    }
                    return (
                      <p key={pIdx} className="my-1.5 leading-relaxed text-sm whitespace-pre-wrap">
                        {paragraph}
                      </p>
                    );
                  })}
                </div>

                {/* Verified Facts vs Suggestions (For Assistant) */}
                {msg.role === 'assistant' && (
                  <div className="mt-4 pt-3 border-t border-gray-100 space-y-3">
                    {/* Verified Agronomic Facts Card */}
                    {msg.verifiedFacts && msg.verifiedFacts.length > 0 && (
                      <div className="bg-emerald-50/70 border border-emerald-200 rounded-xl p-3">
                        <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-900 mb-1.5">
                          <ShieldCheckIcon className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                          <span>{t('assistant.verifiedFactsTitle')}</span>
                        </div>
                        <ul className="space-y-1 text-xs text-emerald-800">
                          {msg.verifiedFacts.map((fact, fIdx) => (
                            <li key={fIdx} className="flex items-start gap-1.5">
                              <span className="text-emerald-500 font-bold">•</span>
                              <span>{fact}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Actionable Suggestions Card */}
                    {msg.suggestions && msg.suggestions.length > 0 && (
                      <div className="bg-amber-50/60 border border-amber-200 rounded-xl p-3">
                        <div className="flex items-center gap-1.5 text-xs font-bold text-amber-900 mb-1.5">
                          <LightBulbIcon className="w-4 h-4 text-amber-600 flex-shrink-0" />
                          <span>{t('assistant.suggestionsTitle')}</span>
                        </div>
                        <ul className="space-y-1 text-xs text-amber-800">
                          {msg.suggestions.map((sug, sIdx) => (
                            <li key={sIdx} className="flex items-start gap-1.5">
                              <span className="text-amber-500 font-bold">•</span>
                              <span>{sug}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Suggested Follow-Ups */}
                    {msg.suggestedFollowUps && msg.suggestedFollowUps.length > 0 && (
                      <div className="pt-2">
                        <p className="text-[11px] font-semibold text-gray-500 mb-1.5">
                          {t('assistant.followUpsTitle')}
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {msg.suggestedFollowUps.map((followUp, fuIdx) => (
                            <button
                              key={fuIdx}
                              onClick={() => handleSend(followUp)}
                              className="text-xs bg-green-50 hover:bg-green-100 text-green-800 px-2.5 py-1 rounded-lg border border-green-200 transition-colors text-left"
                            >
                              💡 {followUp}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* User timestamp */}
                {msg.role === 'user' && (
                  <div className="text-right mt-1">
                    <span className="text-[10px] text-green-200">{msg.timestamp}</span>
                  </div>
                )}
              </div>
            </div>
          ))
        )}

        {/* Loading Indicator */}
        {loading && (
          <div className="flex items-start gap-2 max-w-[80%]">
            <div className="w-8 h-8 rounded-full bg-green-100 border border-green-200 flex items-center justify-center text-sm">
              🌾
            </div>
            <div className="bg-white border border-green-200 rounded-2xl p-3.5 shadow-sm">
              <div className="flex items-center gap-2 text-xs font-medium text-green-800">
                <span className="flex space-x-1">
                  <span className="w-2 h-2 bg-green-500 rounded-full animate-bounce [animation-delay:-0.3s]" />
                  <span className="w-2 h-2 bg-green-500 rounded-full animate-bounce [animation-delay:-0.15s]" />
                  <span className="w-2 h-2 bg-green-500 rounded-full animate-bounce" />
                </span>
                <span>{t('assistant.thinking')}</span>
              </div>
            </div>
          </div>
        )}

        {/* Error message */}
        {errorMessage && (
          <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-xs text-red-700 flex items-center gap-2">
            <InformationCircleIcon className="w-4 h-4 flex-shrink-0" />
            <span>{errorMessage}</span>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input Dock */}
      <div className="pt-2 flex-shrink-0">
        {/* Quick follow-up / prompt chips if messages exist */}
        {messages.length > 0 && !loading && (
          <div className="flex items-center gap-1.5 overflow-x-auto pb-2 scrollbar-none text-xs">
            <span className="text-gray-400 text-[11px] whitespace-nowrap">💡 {language === 'kn' ? 'ಸಲಹೆ:' : 'Quick:'}</span>
            {quickPrompts.slice(0, 3).map((prompt, pIdx) => (
              <button
                key={pIdx}
                onClick={() => handleSend(prompt)}
                className="whitespace-nowrap bg-white hover:bg-green-50 text-gray-700 px-2.5 py-1 rounded-full border border-gray-200 text-xs transition-colors"
              >
                {prompt}
              </button>
            ))}
          </div>
        )}

        {/* Input box */}
        <div className="bg-white border-2 border-green-300 focus-within:border-green-600 rounded-2xl p-1.5 shadow-md flex items-end gap-1.5 transition-all">
          {/* Voice Input Button */}
          <button
            type="button"
            onClick={toggleListening}
            className={`p-2.5 rounded-xl transition-all ${
              isListening
                ? 'bg-red-500 text-white animate-pulse shadow-md shadow-red-200'
                : 'text-gray-500 hover:text-green-700 hover:bg-green-50'
            }`}
            title={isListening ? t('assistant.stopVoice') : t('assistant.voicePrompt')}
          >
            {isListening ? (
              <StopIcon className="w-5 h-5" />
            ) : (
              <MicrophoneIcon className="w-5 h-5" />
            )}
          </button>

          {/* Text input */}
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={isListening ? t('assistant.listening') : t('assistant.inputPlaceholder')}
            rows={1}
            disabled={loading}
            className="flex-1 resize-none bg-transparent py-2 px-1 text-sm text-gray-800 placeholder-gray-400 focus:outline-none max-h-32 leading-relaxed"
          />

          {/* Send button */}
          <button
            type="button"
            onClick={() => handleSend()}
            disabled={!input.trim() || loading}
            className="p-2.5 bg-gradient-to-tr from-green-600 to-emerald-600 text-white rounded-xl hover:from-green-700 hover:to-emerald-700 disabled:opacity-40 disabled:cursor-not-allowed transition-all shadow-sm"
            title={t('assistant.send')}
          >
            <PaperAirplaneIcon className="w-5 h-5" />
          </button>
        </div>

        {/* Disclaimer footer */}
        <p className="text-[10px] text-gray-400 text-center mt-1.5 line-clamp-1">
          {t('assistant.disclaimer')}
        </p>
      </div>
    </div>
  );
}

