import Link from "next/link";

interface BrandLogoProps {
  compact?: boolean;
  href?: string;
}

export function BrandLogo({ compact = false, href = "/" }: BrandLogoProps) {
  return (
    <Link
      href={href}
      className="group inline-flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF62]/70 rounded-sm"
      aria-label="Beauty Trendz Home"
    >
      {/* Stylised dual male/female beauty silhouette emblem in champagne gold */}
      <svg
        viewBox="0 0 48 48"
        className="h-10 w-10 shrink-0 transition-transform duration-500 group-hover:scale-105"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="bt-gold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F1D99B" />
            <stop offset="55%" stopColor="#D4AF62" />
            <stop offset="100%" stopColor="#A87E34" />
          </linearGradient>
        </defs>
        <circle
          cx="24"
          cy="24"
          r="22"
          fill="#141414"
          stroke="url(#bt-gold)"
          strokeWidth="1.25"
        />
        {/* Stylised flowing female hair silhouette left */}
        <path
          d="M22.5 11.5C17 12 13.5 16.5 14 22.5C14.3 26.2 16.4 28.8 17.2 31.8C17.8 34 16.8 36 15.6 37.2"
          fill="none"
          stroke="url(#bt-gold)"
          strokeWidth="1.75"
          strokeLinecap="round"
        />
        <path
          d="M20.5 16.5C18.2 17.8 17.5 21 19 23.8C20.2 26 22 27.6 22.5 31"
          fill="none"
          stroke="#F1D99B"
          strokeWidth="1.35"
          strokeLinecap="round"
        />
        {/* Stylised tailored male grooming silhouette right */}
        <path
          d="M25.5 12C30.5 12.2 34 16 33.8 21.5C33.6 25.5 31.5 28.2 29.8 30.2C28.8 31.4 29 34.4 31.5 36.8"
          fill="none"
          stroke="url(#bt-gold)"
          strokeWidth="1.75"
          strokeLinecap="round"
        />
        <path
          d="M27.5 16.2C29.8 17.2 30.6 19.6 29.6 22.4"
          fill="none"
          stroke="#A82337"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        {/* Central crest diamond */}
        <path d="M24 22L26.2 24.5L24 27L21.8 24.5Z" fill="url(#bt-gold)" />
      </svg>

      {!compact && (
        <div className="flex flex-col leading-none">
          <span className="font-editorial text-lg sm:text-xl tracking-[0.2em] text-[#F7F1E8] font-semibold">
            BEAUTY <span className="text-[#D4AF62]">TRENDZ</span>
          </span>
          <span className="mt-1 text-[10px] tracking-[0.28em] uppercase text-[#B8B2A8]">
            Unisex Salon · Bengaluru
          </span>
        </div>
      )}
    </Link>
  );
}
