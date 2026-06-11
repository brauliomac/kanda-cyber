export function Logo({ size = 34 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      role="img"
      aria-label="KANDA Cyber"
    >
      <defs>
        <linearGradient id="kc-shield" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#e11d36" />
          <stop offset="1" stopColor="#ff4d63" />
        </linearGradient>
      </defs>
      <path
        d="M24 3 6 10v12c0 11 7.6 18.6 18 23 10.4-4.4 18-12 18-23V10L24 3Z"
        fill="url(#kc-shield)"
      />
      <path
        d="M24 3 6 10v12c0 11 7.6 18.6 18 23 10.4-4.4 18-12 18-23V10L24 3Z"
        stroke="rgba(255,255,255,0.25)"
        strokeWidth="1"
      />
      {/* Estrela dourada (referência à bandeira) */}
      <path
        d="M24 14.5l2.3 4.9 5.3.7-3.9 3.7 1 5.3-4.7-2.6-4.7 2.6 1-5.3-3.9-3.7 5.3-.7L24 14.5Z"
        fill="#ffce3a"
      />
    </svg>
  )
}
