import Image from 'next/image'
import { Ornament } from './ornament'

const details = [
  { label: 'Day', value: 'Sunday' },
  { label: 'Date', value: '30 August 2026' },
  { label: 'Muhurtham', value: '10:55 AM' },
  { label: 'Nakshatram', value: 'Uttarabhadra' },
  { label: 'Lagnam', value: 'Tula Lagnam' },
]

export function EventDetails() {
  return (
    <section className="relative overflow-hidden px-6 py-20 sm:py-24">
      <div className="pointer-events-none absolute -right-24 top-1/2 hidden -translate-y-1/2 opacity-10 md:block">
        <Image src="/kalash.png" alt="" width={360} height={360} />
      </div>

      <div className="relative mx-auto max-w-3xl text-center">
        <p className="text-xs uppercase tracking-widest-2 text-gold">Save the Date</p>
        <h2 className="mt-3 font-serif text-4xl text-maroon sm:text-5xl">Shubh Muhurtham</h2>
        <Ornament className="mt-6" />

        <div className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-gold/30 bg-gold/20 sm:grid-cols-5">
          {details.map((d) => (
            <div key={d.label} className="flex flex-col items-center bg-card px-4 py-8">
              <p className="text-[0.65rem] uppercase tracking-widest text-gold">{d.label}</p>
              <p className="mt-2 font-serif text-xl text-maroon text-balance sm:text-2xl">
                {d.value}
              </p>
            </div>
          ))}
        </div>

        <p className="mx-auto mt-10 max-w-xl font-serif text-xl italic text-muted-foreground text-pretty">
          &ldquo;May this sacred union, blessed under the Uttarabhadra Nakshatram, be filled
          with love, prosperity, and everlasting togetherness.&rdquo;
        </p>
      </div>
    </section>
  )
}
