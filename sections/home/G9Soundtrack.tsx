"use client";

import { useEffect, useRef, useState } from "react";
import { Music2, Pause, Play } from "lucide-react";

export default function G9Soundtrack() {
  const audio = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const element = audio.current;
    if (!element) return;
    const onPause = () => setPlaying(false);
    const onPlay = () => setPlaying(true);
    const onEnded = () => setPlaying(false);
    element.addEventListener("pause", onPause);
    element.addEventListener("play", onPlay);
    element.addEventListener("ended", onEnded);
    return () => {
      element.removeEventListener("pause", onPause);
      element.removeEventListener("play", onPlay);
      element.removeEventListener("ended", onEnded);
    };
  }, []);

  async function toggleAudio() {
    if (!audio.current) return;
    if (!audio.current.paused) {
      audio.current.pause();
      return;
    }
    try {
      await audio.current.play();
    } catch {
      setPlaying(false);
    }
  }

  return (
    <div className="fixed bottom-5 right-4 z-40 sm:bottom-7 sm:right-7">
      <audio ref={audio} preload="none" src="/audio/sonho-de-g9.mp3" aria-label="Música Sonho de G9" />
      <button
        type="button"
        onClick={toggleAudio}
        aria-label={playing ? "Pausar música do G9" : "Ouvir música do G9"}
        aria-pressed={playing}
        title="Sonho de G9 — trilha opcional"
        className="group flex min-h-11 items-center gap-2.5 rounded-full border border-[#C8A95A]/55 bg-[#080a0e]/95 px-4 py-3 text-xs font-bold text-[#E8D5A4] shadow-[0_10px_35px_rgba(0,0,0,.45)] backdrop-blur-md transition hover:border-[#C8A95A] hover:bg-[#15191f] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8A95A]"
      >
        <Music2 size={16} aria-hidden="true" />
        <span>{playing ? "Pausar trilha" : "Ouvir G9"}</span>
        {playing ? <Pause size={14} aria-hidden="true" /> : <Play size={14} aria-hidden="true" />}
      </button>
    </div>
  );
}
