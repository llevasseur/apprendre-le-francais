const supported = typeof window !== 'undefined' && 'speechSynthesis' in window;

export const canSpeak = supported;

function pickVoice(): SpeechSynthesisVoice | undefined {
  const voices = window.speechSynthesis.getVoices();
  return (
    voices.find((voice) => voice.lang.replace('_', '-').toLowerCase() === 'fr-ca') ??
    voices.find((voice) => voice.lang.toLowerCase().startsWith('fr'))
  );
}

/** Speaks French with the device's Canadian French voice when it has one. */
export function speak(text: string): void {
  if (!supported) return;
  const utterance = new SpeechSynthesisUtterance(text);
  const voice = pickVoice();
  if (voice) utterance.voice = voice;
  utterance.lang = voice?.lang ?? 'fr-CA';
  utterance.rate = 0.9;
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(utterance);
}
