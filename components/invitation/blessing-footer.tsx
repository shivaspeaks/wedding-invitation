import Image from 'next/image'

export function BlessingFooter() {
  return (
    <footer className="relative overflow-hidden bg-primary px-6 py-20 text-center text-primary-foreground">
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-[0.06]">
        <Image src="/mandala.png" alt="" width={700} height={700} className="max-w-none" />
      </div>
      <div className="relative z-10 mx-auto max-w-xl">
        <Image
          src="/marigold-garland.png"
          alt="Marigold garland decoration"
          width={420}
          height={120}
          className="mx-auto mb-8 w-64 opacity-90"
        />
        <p className="font-serif text-2xl italic sm:text-3xl">
          Ram Kumar &amp; Sravanthi
        </p>
        <p className="mt-4 font-sans text-sm leading-relaxed text-primary-foreground/75">
          Your presence and blessings will make our celebration complete. We look forward
          to sharing this joyous occasion with you.
        </p>
        <p className="mt-8 text-xs uppercase tracking-widest-2 text-accent">
          With love &amp; gratitude
        </p>
      </div>
    </footer>
  )
}
