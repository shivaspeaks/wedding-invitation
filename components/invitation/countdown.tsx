'use client'

import { useEffect, useState } from 'react'
import { Ornament } from './ornament'

// 30 August 2026, 10:55 AM IST (UTC+5:30)
const WEDDING_DATE = new Date('2026-08-30T10:55:00+05:30').getTime()

type TimeLeft = { days: number; hours: number; minutes: number; seconds: number }

function getTimeLeft(): TimeLeft {
  const diff = Math.max(0, WEDDING_DATE - Date.now())
  return {
    days: Math.floor(diff / 86_400_000),
    hours: Math.floor((diff % 86_400_000) / 3_600_000),
    minutes: Math.floor((diff % 3_600_000) / 60_000),
    seconds: Math.floor((diff % 60_000) / 1000),
  }
}

export function Countdown() {
  const [time, setTime] = useState<TimeLeft | null>(null)

  useEffect(() => {
    setTime(getTimeLeft())
    const id = setInterval(() => setTime(getTimeLeft()), 1000)
    return () => clearInterval(id)
  }, [])

  const units: { label: string; value: number }[] = [
    { label: 'Days', value: time?.days ?? 0 },
    { label: 'Hours', value: time?.hours ?? 0 },
    { label: 'Minutes', value: time?.minutes ?? 0 },
    { label: 'Seconds', value: time?.seconds ?? 0 },
  ]

  return (
    <section className="bg-primary px-6 py-20 text-primary-foreground sm:py-24">
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-xs uppercase tracking-widest-2 text-accent">Counting Down</p>
        <h2 className="mt-3 font-serif text-4xl sm:text-5xl">To Our Big Day</h2>
        <Ornament className="mt-6 [&_*]:!text-accent" />

        <div className="mt-12 grid grid-cols-4 gap-3 sm:gap-6">
          {units.map((u) => (
            <div
              key={u.label}
              className="rounded-2xl border border-primary-foreground/15 bg-primary-foreground/5 px-2 py-6 backdrop-blur-sm"
            >
              <p
                className="font-serif text-4xl font-semibold tabular-nums text-accent sm:text-6xl"
                suppressHydrationWarning
              >
                {String(u.value).padStart(2, '0')}
              </p>
              <p className="mt-2 text-[0.65rem] uppercase tracking-widest text-primary-foreground/70 sm:text-xs">
                {u.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
