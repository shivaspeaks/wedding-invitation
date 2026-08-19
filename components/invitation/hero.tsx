import Image from 'next/image'
import { Ornament } from './ornament'

export function Hero() {
  return (
    <header className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-6 py-20 text-center">
      {/* Mandala watermark */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-[0.07]">
        <Image
          src="/mandala.png"
          alt=""
          width={900}
          height={900}
          priority
          className="w-[130%] max-w-none sm:w-[90%]"
        />
      </div>

      <div className="relative z-10 flex flex-col items-center">
        <p className="font-telugu text-3xl text-gold text-shadow-gold sm:text-4xl">
          ఓం
        </p>
        <p className="mt-2 font-telugu text-lg tracking-wide text-maroon sm:text-xl">
          శ్రీ గణేశాయ నమః
        </p>
        <p className="mt-2 text-xs uppercase tracking-widest-2 text-muted-foreground">
          Shubha Vivaham
        </p>

        <Ornament className="my-8" />

        <p className="font-serif text-lg italic text-muted-foreground sm:text-xl">
          Together with their families, we joyfully invite you to the wedding of
        </p>

        <h1 className="mt-6 font-serif text-6xl font-semibold leading-none text-maroon text-balance sm:text-8xl">
          Ram Kumar
        </h1>
        <p className="my-4 font-serif text-3xl italic text-gold sm:text-4xl">
          weds
        </p>
        <h1 className="font-serif text-6xl font-semibold leading-none text-maroon text-balance sm:text-8xl">
          Sravanthi
        </h1>

        <p className="mt-6 font-sans text-xl font-medium tracking-wide text-gold text-shadow-gold sm:text-2xl">
          #SraRam
        </p>

        <Ornament className="my-8" />

        <p className="rounded-full border border-gold/40 bg-card/60 px-6 py-2 font-sans text-sm uppercase tracking-widest text-primary backdrop-blur-sm sm:text-base">
          Sunday · 30 August 2026 · 10:55 AM
        </p>
      </div>

      <div className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 animate-bounce text-gold/70">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M6 9l6 6 6-6"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </header>
  )
}
