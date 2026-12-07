import {useCallback, useEffect, useRef, useState} from 'react';
import type {Language} from '../data/dindigulData';

interface SpeechRecognitionAlternativeLike {
  transcript: string;
}

interface SpeechRecognitionResultLike {
  0: SpeechRecognitionAlternativeLike;
  isFinal: boolean;
}

interface SpeechRecognitionEventLike extends Event {
  results: ArrayLike<SpeechRecognitionResultLike>;
}

interface SpeechRecognitionErrorEventLike extends Event {
  error: string;
}

interface SpeechRecognitionLike extends EventTarget {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  maxAlternatives: number;
  start: () => void;
  stop: () => void;
  abort: () => void;
  onstart: (() => void) | null;
  onend: (() => void) | null;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: ((event: SpeechRecognitionErrorEventLike) => void) | null;
}

type SpeechRecognitionConstructor = new () => SpeechRecognitionLike;

interface WindowWithSpeech extends Window {
  SpeechRecognition?: SpeechRecognitionConstructor;
  webkitSpeechRecognition?: SpeechRecognitionConstructor;
}

function getSpeechRecognitionCtor(): SpeechRecognitionConstructor | null {
  if (typeof window === 'undefined') return null;
  const win = window as WindowWithSpeech;
  return win.SpeechRecognition || win.webkitSpeechRecognition || null;
}

export function useVoiceSearch(
  language: Language,
  onTranscript: (text: string) => void,
) {
  const [isSupported] = useState<boolean>(() => !!getSpeechRecognitionCtor());
  const [isListening, setIsListening] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);
  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const onTranscriptRef = useRef(onTranscript);
  const feedbackTimerRef = useRef<number | null>(null);

  useEffect(() => {
    onTranscriptRef.current = onTranscript;
  }, [onTranscript]);

  const showTransientFeedback = useCallback((message: string) => {
    setFeedback(message);
    if (feedbackTimerRef.current) {
      window.clearTimeout(feedbackTimerRef.current);
    }
    feedbackTimerRef.current = window.setTimeout(() => {
      setFeedback(null);
    }, 3200);
  }, []);

  useEffect(() => {
    return () => {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.abort();
        } catch {
          // Ignore cleanup errors
        }
      }
      if (feedbackTimerRef.current) {
        window.clearTimeout(feedbackTimerRef.current);
      }
    };
  }, []);

  const stopListening = useCallback(() => {
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {
        // Ignore stop errors
      }
    }
    setIsListening(false);
  }, []);

  const toggleListening = useCallback(() => {
    if (isListening) {
      stopListening();
      return;
    }

    const Ctor = getSpeechRecognitionCtor();
    if (!Ctor) {
      showTransientFeedback(
        language === 'ta'
          ? 'இந்த உலாவியில் குரல் தேடல் ஆதரிக்கப்படவில்லை.'
          : 'Voice search is not supported in this browser.',
      );
      return;
    }

    try {
      const recognition = new Ctor();
      recognition.lang = language === 'ta' ? 'ta-IN' : 'en-IN';
      recognition.continuous = false;
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;

      recognition.onstart = () => {
        setIsListening(true);
        setFeedback(null);
      };

      recognition.onresult = (event) => {
        const result = event.results?.[0]?.[0]?.transcript?.trim();
        if (result) {
          onTranscriptRef.current(result);
        }
      };

      recognition.onerror = (event) => {
        setIsListening(false);
        if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
          showTransientFeedback(
            language === 'ta'
              ? 'மைக்ரோஃபோன் அனுமதி மறுக்கப்பட்டது.'
              : 'Microphone permission was denied.',
          );
        } else if (event.error === 'no-speech') {
          showTransientFeedback(
            language === 'ta'
              ? 'குரல் கேட்கவில்லை — மீண்டும் முயற்சிக்கவும்.'
              : 'No speech detected — please try again.',
          );
        } else if (event.error !== 'aborted') {
          showTransientFeedback(
            language === 'ta'
              ? 'குரல் தேடலில் பிழை — தட்டச்சு செய்து தேடவும்.'
              : 'Voice input unavailable — please type to search.',
          );
        }
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognitionRef.current = recognition;
      recognition.start();
    } catch {
      setIsListening(false);
      showTransientFeedback(
        language === 'ta'
          ? 'குரல் தேடலைத் தொடங்க முடியவில்லை.'
          : 'Unable to start voice search.',
      );
    }
  }, [isListening, language, showTransientFeedback, stopListening]);

  return {
    isSupported,
    isListening,
    feedback,
    toggleListening,
    stopListening,
  };
}
