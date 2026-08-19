import { Ornament } from './ornament'

const MAPS_QUERY =
  'https://www.google.com/maps/search/?api=1&query=Bonthapalli+Village+Komarolu+Mandal+Prakasam+Andhra+Pradesh'

export function VenueSection() {
  return (
    <section className="px-6 py-20 sm:py-24">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-xs uppercase tracking-widest-2 text-gold">Join Us At</p>
        <h2 className="mt-3 font-serif text-4xl text-maroon sm:text-5xl">The Venue</h2>
        <Ornament className="mt-6" />

        <div className="mt-12 rounded-2xl border border-gold/30 bg-card/70 px-8 py-12 shadow-sm">
          <svg
            className="mx-auto text-gold"
            width="40"
            height="40"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M12 21s7-6.3 7-11a7 7 0 1 0-14 0c0 4.7 7 11 7 11Z"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <circle cx="12" cy="10" r="2.5" stroke="currentColor" strokeWidth="1.5" />
          </svg>
          <h3 className="mt-4 font-serif text-2xl text-maroon sm:text-3xl">
            Groom&apos;s Residence
          </h3>
          <p className="mt-3 font-sans text-base leading-relaxed text-muted-foreground">
            Bonthapalli Village, Komarolu Mandal,
            <br />
            Markapuram District.
          </p>

          <a
            href={MAPS_QUERY}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center justify-center rounded-full bg-primary px-8 py-3 font-sans text-sm font-medium uppercase tracking-widest text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Open in Google Maps
          </a>
        </div>
      </div>
    </section>
  )
}
