import { useEffect, useState } from 'react';

let voicesLoaded = false;
let initAttached = false;

function ensureVoicesListener() {
  if (initAttached || typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  initAttached = true;
  if (window.speechSynthesis.getVoices().length > 0) {
    voicesLoaded = true;
  }
  window.speechSynthesis.addEventListener?.('voiceschanged', () => {
    voicesLoaded = window.speechSynthesis.getVoices().length > 0;
  });
}

export function isIOSDevice(): boolean {
  if (typeof navigator === 'undefined') return false;
  return (
    /iPad|iPhone|iPod/.test(navigator.userAgent) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
  );
}

const IOS_HINT_KEY = 'acadex_ios_audio_hint_shown';

export function useSpeechSynthesis() {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [showIosHint, setShowIosHint] = useState(false);

  useEffect(() => {
    ensureVoicesListener();
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window && window.speechSynthesis.speaking) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const stop = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      if (window.speechSynthesis.speaking || window.speechSynthesis.pending) {
        window.speechSynthesis.cancel();
      }
    }
    setIsSpeaking(false);
  };

  /**
   * iOS Chrome / Safari WKWebView-safe speech synthesis:
   * - Never calls cancel() synchronously when idle (avoids silently dropping speak).
   * - If already speaking, cancels and schedules speak() after 50ms.
   * - Gracefully falls back to utterance.lang = 'en-US' when getVoices() is empty.
   */
  const speak = (text: string) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window) || !text.trim()) {
      return;
    }

    ensureVoicesListener();
    const synth = window.speechSynthesis;

    const triggerSpeak = () => {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'en-US';
      utterance.rate = 0.94;

      const voices = synth.getVoices();
      if (voicesLoaded || voices.length > 0) {
        const enUs =
          voices.find((v) => v.lang.toLowerCase() === 'en-us' && v.localService) ??
          voices.find((v) => v.lang.toLowerCase().startsWith('en-us')) ??
          voices.find((v) => v.lang.toLowerCase().startsWith('en'));
        if (enUs) utterance.voice = enUs;
      }

      utterance.onstart = () => setIsSpeaking(true);
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);

      setIsSpeaking(true);
      synth.speak(utterance);

      if (isIOSDevice() && !localStorage.getItem(IOS_HINT_KEY)) {
        localStorage.setItem(IOS_HINT_KEY, '1');
        setShowIosHint(true);
        setTimeout(() => setShowIosHint(false), 4500);
      }
    };

    if (synth.speaking || synth.pending) {
      synth.cancel();
      setTimeout(triggerSpeak, 50);
    } else {
      triggerSpeak();
    }
  };

  return { isSpeaking, showIosHint, speak, stop };
}
