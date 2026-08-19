import { Ornament } from './ornament'

type Person = {
  name: string
  role: string
  father: string
  mother: string
}

const groom: Person = {
  name: 'Ram Kumar',
  role: 'The Groom',
  father: 'Sri Malapati Sreenivasulu',
  mother: 'Smt. Laxmi Devi',
}

const bride: Person = {
  name: 'Sravanthi',
  role: 'The Bride',
  father: 'Sri Majjari Bala Venkataiah',
  mother: 'Smt. Sivarama Koti Guru',
}

function PersonCard({ person }: { person: Person }) {
  return (
    <div className="flex flex-1 flex-col items-center rounded-2xl border border-gold/30 bg-card/70 px-8 py-10 text-center shadow-sm">
      <p className="text-xs uppercase tracking-widest-2 text-gold">{person.role}</p>
      <h3 className="mt-3 font-serif text-4xl font-semibold text-maroon sm:text-5xl">
        {person.name}
      </h3>
      <span className="my-5 h-px w-12 bg-gold/50" />
      <p className="font-sans text-sm leading-relaxed text-muted-foreground">
        Beloved child of
      </p>
      <p className="mt-1 font-serif text-lg text-foreground">{person.father}</p>
      <p className="font-serif text-base text-muted-foreground">&amp;</p>
      <p className="font-serif text-lg text-foreground">{person.mother}</p>
    </div>
  )
}

export function CoupleSection() {
  return (
    <section className="px-6 py-20 sm:py-24">
      <div className="mx-auto max-w-4xl">
        <div className="text-center">
          <p className="text-xs uppercase tracking-widest-2 text-gold">With Blessings</p>
          <h2 className="mt-3 font-serif text-4xl text-maroon sm:text-5xl">Our Two Families</h2>
          <Ornament className="mt-6" />
        </div>

        <div className="mt-12 flex flex-col items-stretch gap-6 md:flex-row md:items-center">
          <PersonCard person={groom} />
          <div className="flex items-center justify-center">
            <span className="font-serif text-3xl italic text-gold">&amp;</span>
          </div>
          <PersonCard person={bride} />
        </div>
      </div>
    </section>
  )
}
