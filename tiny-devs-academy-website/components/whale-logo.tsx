export function WhaleLogoIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Body */}
      <ellipse cx="32" cy="34" rx="22" ry="16" fill="#4CBA59" />
      {/* Belly */}
      <ellipse cx="32" cy="38" rx="16" ry="10" fill="#3DA84A" opacity="0.5" />
      {/* Tail */}
      <path
        d="M10 34C6 28 2 22 4 20C6 18 10 24 12 28"
        stroke="#4CBA59"
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M10 34C6 40 2 46 4 48C6 50 10 44 12 40"
        stroke="#4CBA59"
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
      />
      {/* Water spout */}
      <path
        d="M40 18C40 14 38 10 36 8"
        stroke="#4CBA59"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.6"
      />
      <path
        d="M40 18C42 14 44 10 46 8"
        stroke="#4CBA59"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.6"
      />
      <circle cx="36" cy="7" r="1.5" fill="#4CBA59" opacity="0.4" />
      <circle cx="46" cy="7" r="1.5" fill="#4CBA59" opacity="0.4" />
      <circle cx="41" cy="5" r="1" fill="#4CBA59" opacity="0.3" />
      {/* Eye */}
      <circle cx="42" cy="31" r="2.5" fill="#000000" />
      <circle cx="42.8" cy="30.2" r="0.8" fill="#ffffff" />
      {/* Mouth */}
      <path
        d="M46 36C48 37 49 36 50 35"
        stroke="#000000"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.6"
      />
      {/* Fin */}
      <path
        d="M28 40C26 46 28 50 32 48C34 47 32 44 30 42"
        fill="#3DA84A"
        opacity="0.7"
      />
    </svg>
  )
}

export function WhaleLogoFull({ className }: { className?: string }) {
  return (
    <div className={`flex items-center gap-2 ${className ?? ""}`}>
      <WhaleLogoIcon className="h-10 w-10 transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110" />
      <span className="text-xl font-bold tracking-tight text-foreground">
        Tiny<span className="text-primary">Devs</span>
      </span>
    </div>
  )
}
