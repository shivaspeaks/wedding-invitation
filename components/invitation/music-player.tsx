'use client'

import { useEffect, useRef, useState } from 'react'

export function MusicPlayer() {
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const [showPrompt, setShowPrompt] = useState(true)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return
    const onPlay = () => setPlaying(true)
    const onPause = () => setPlaying(false)
    audio.addEventListener('play', onPlay)
    audio.addEventListener('pause', onPause)
    return () => {
      audio.removeEventListener('play', onPlay)
      audio.removeEventListener('pause', onPause)
    }
  }, [])

  async function startMusic() {
    const audio = audioRef.current
    if (!audio) return
    try {
      audio.volume = 0.55
      await audio.play()
    } catch {
      // Autoplay blocked; the floating button remains for manual control.
    }
    setShowPrompt(false)
  }

  function dismiss() {
    setShowPrompt(false)
  }

  function toggle() {
    const audio = audioRef.current
    if (!audio) return
    if (audio.paused) {
      audio.volume = 0.55
      void audio.play()
    } else {
      audio.pause()
    }
  }

  return (
    <>
      <audio ref={audioRef} src="/wedding-song.mp3" loop preload="auto" />

      {showPrompt && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-maroon/70 px-6 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Play wedding music"
        >
          <div className="flex max-w-sm flex-col items-center rounded-3xl border border-gold/40 bg-card px-8 py-10 text-center shadow-2xl">
            <span className="font-telugu text-2xl text-gold text-shadow-gold">ఓం</span>
            <p className="mt-4 font-serif text-2xl text-maroon">Welcome</p>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Set the mood with a gentle veena melody as you explore our
              invitation.
            </p>
            <button
              onClick={startMusic}
              className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-primary px-8 py-3 font-sans text-sm font-medium uppercase tracking-widest text-primary-foreground transition-colors hover:bg-primary/90"
            >
              <PlayIcon className="h-4 w-4" />
              Tap to play music
            </button>
            <button
              onClick={dismiss}
              className="mt-3 font-sans text-xs uppercase tracking-widest text-muted-foreground transition-colors hover:text-maroon"
            >
              Continue without music
            </button>
          </div>
        </div>
      )}

      <button
        onClick={toggle}
        aria-label={playing ? 'Pause music' : 'Play music'}
        className="fixed bottom-6 right-6 z-40 flex h-12 w-12 items-center justify-center rounded-full border border-gold/50 bg-card/90 text-maroon shadow-lg backdrop-blur transition-colors hover:bg-card"
      >
        {playing ? (
          <span className="flex items-end gap-[3px]" aria-hidden="true">
            <span className="h-3 w-[3px] animate-[eq_0.9s_ease-in-out_infinite] rounded-full bg-gold" />
            <span className="h-4 w-[3px] animate-[eq_0.9s_ease-in-out_infinite_0.15s] rounded-full bg-gold" />
            <span className="h-2.5 w-[3px] animate-[eq_0.9s_ease-in-out_infinite_0.3s] rounded-full bg-gold" />
          </span>
        ) : (
          <PlayIcon className="h-5 w-5" />
        )}
      </button>
    </>
  )
}

function PlayIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M8 5v14l11-7z" />
    </svg>
  )
}
