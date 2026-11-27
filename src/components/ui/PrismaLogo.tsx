interface PrismaLogoProps {
  size?: number;
  className?: string;
}

export default function PrismaLogo({ size = 36, className = '' }: PrismaLogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient id="prismaTopFace" x1="16" y1="8" x2="48" y2="32" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#38BDF8" />
          <stop offset="55%" stopColor="#2563EB" />
          <stop offset="100%" stopColor="#4F46E5" />
        </linearGradient>
        <linearGradient id="prismaLeftFace" x1="12" y1="20" x2="32" y2="54" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0EA5E9" />
          <stop offset="55%" stopColor="#1D4ED8" />
          <stop offset="100%" stopColor="#1E1B4B" />
        </linearGradient>
        <linearGradient id="prismaRightFace" x1="32" y1="30" x2="54" y2="48" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FACC15" />
          <stop offset="45%" stopColor="#22C55E" />
          <stop offset="100%" stopColor="#EF4444" />
        </linearGradient>
        <linearGradient id="prismaBeam" x1="0" y1="32" x2="24" y2="32" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#60A5FA" stopOpacity="0" />
          <stop offset="100%" stopColor="#93C5FD" stopOpacity="0.85" />
        </linearGradient>
      </defs>

      <path d="M2 27L20 30V34L2 37V27Z" fill="url(#prismaBeam)" />
      <path d="M44 33L61 24" stroke="#F87171" strokeWidth="2.2" strokeLinecap="round" strokeOpacity="0.85" />
      <path d="M44 35L60 40" stroke="#34D399" strokeWidth="1.8" strokeLinecap="round" strokeOpacity="0.75" />
      <path d="M32 54L32 62" stroke="#38BDF8" strokeWidth="1.8" strokeLinecap="round" strokeOpacity="0.75" />
      <path d="M32 10L32 2" stroke="#818CF8" strokeWidth="1.8" strokeLinecap="round" strokeOpacity="0.7" />

      <polygon
        points="32,10 52,21.5 32,33 12,21.5"
        fill="url(#prismaTopFace)"
        stroke="#E0F2FE"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <polygon
        points="12,21.5 32,33 32,54 12,42.5"
        fill="url(#prismaLeftFace)"
        stroke="#BAE6FD"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <polygon
        points="52,21.5 52,42.5 32,54 32,33"
        fill="#0F172A"
        stroke="url(#prismaRightFace)"
        strokeWidth="2"
        strokeLinejoin="round"
      />

      <path
        d="M32 10L32 54M12 21.5L52 42.5M52 21.5L12 42.5"
        stroke="white"
        strokeOpacity="0.32"
        strokeWidth="1.1"
      />
      <polygon
        points="32,20 42,27 32,38 22,27"
        fill="white"
        fillOpacity="0.16"
        stroke="white"
        strokeOpacity="0.55"
        strokeWidth="1"
      />
    </svg>
  );
}