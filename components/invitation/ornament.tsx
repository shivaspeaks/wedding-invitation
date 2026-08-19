export function Ornament({ className = '' }: { className?: string }) {
  return (
    <div
      className={`flex items-center justify-center gap-3 text-gold ${className}`}
      aria-hidden="true"
    >
      <span className="h-px w-16 bg-gradient-to-r from-transparent to-gold/60 sm:w-24" />
      <svg
        width="26"
        height="26"
        viewBox="0 0 24 24"
        fill="none"
        className="text-gold"
      >
        <path
          d="M12 2c1.5 3 1.5 5 0 7-1.5-2-1.5-4 0-7Zm0 20c-1.5-3-1.5-5 0-7 1.5 2 1.5 4 0 7ZM2 12c3-1.5 5-1.5 7 0-2 1.5-4 1.5-7 0Zm20 0c-3 1.5-5 1.5-7 0 2-1.5 4-1.5 7 0Z"
          fill="currentColor"
        />
        <circle cx="12" cy="12" r="2.2" fill="currentColor" />
      </svg>
      <span className="h-px w-16 bg-gradient-to-l from-transparent to-gold/60 sm:w-24" />
    </div>
  )
}
