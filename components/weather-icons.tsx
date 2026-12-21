import type { WeatherIcon } from "@/lib/weather";

const ink = "#09090B";

export function WeatherGlyph({ icon, className = "h-5 w-5" }: { icon: WeatherIcon; className?: string }) {
  switch (icon) {
    case "clear":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="4.2" fill={ink} />
          <g stroke={ink} strokeWidth="1.7" strokeLinecap="round">
            <path d="M12 2.6v2.2M12 19.2v2.2M2.6 12h2.2M19.2 12h2.2M5.1 5.1l1.6 1.6M17.3 17.3l1.6 1.6M18.9 5.1l-1.6 1.6M6.7 17.3l-1.6 1.6" />
          </g>
        </svg>
      );
    case "few-clouds":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <circle cx="8.2" cy="8.4" r="2.6" fill={ink} />
          <g stroke={ink} strokeWidth="1.5" strokeLinecap="round">
            <path d="M8.2 3.4v1.4M3.6 8.4h1.4M4.8 5l1 1M11.6 5l-1 1" />
          </g>
          <path
            d="M8.2 18.4h9.1a3.3 3.3 0 0 0 .3-6.6 4.4 4.4 0 0 0-8.4-1.2A3.5 3.5 0 0 0 8.2 18.4Z"
            fill={ink}
          />
        </svg>
      );
    case "partly-cloudy":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <circle cx="8" cy="8.2" r="2.8" fill={ink} />
          <path
            d="M7.6 18.6h9.4a3.4 3.4 0 0 0 .3-6.8 4.6 4.6 0 0 0-8.8-1.1A3.6 3.6 0 0 0 7.6 18.6Z"
            fill={ink}
          />
        </svg>
      );
    case "overcast":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            d="M6.4 17.8h11.2a3.6 3.6 0 0 0 .3-7.2 5 5 0 0 0-9.6-1.3A3.8 3.8 0 0 0 6.4 17.8Z"
            fill={ink}
          />
        </svg>
      );
    case "fog":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            d="M6.2 12.4h11.4a3.2 3.2 0 0 0 .2-6.4 4.6 4.6 0 0 0-8.8-1.1A3.4 3.4 0 0 0 6.2 12.4Z"
            fill={ink}
          />
          <g stroke={ink} strokeWidth="1.7" strokeLinecap="round">
            <path d="M5 16h14M7 19.2h10" />
          </g>
        </svg>
      );
    case "drizzle":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            d="M6.4 13.2h11.2a3.4 3.4 0 0 0 .3-6.8 4.8 4.8 0 0 0-9.2-1.2A3.6 3.6 0 0 0 6.4 13.2Z"
            fill={ink}
          />
          <g stroke={ink} strokeWidth="1.6" strokeLinecap="round">
            <path d="M8.4 16.2v2.2M12 16.6v2.2M15.6 16.2v2.2" />
          </g>
        </svg>
      );
    case "rain":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            d="M6.4 12.8h11.2a3.4 3.4 0 0 0 .3-6.8 4.8 4.8 0 0 0-9.2-1.2A3.6 3.6 0 0 0 6.4 12.8Z"
            fill={ink}
          />
          <g stroke={ink} strokeWidth="1.7" strokeLinecap="round">
            <path d="M8.2 15.6 7.2 19M12 15.8 11 19.2M15.8 15.6 14.8 19" />
          </g>
        </svg>
      );
    case "snow":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            d="M6.4 12.6h11.2a3.4 3.4 0 0 0 .3-6.8 4.8 4.8 0 0 0-9.2-1.2A3.6 3.6 0 0 0 6.4 12.6Z"
            fill={ink}
          />
          <g fill={ink}>
            <circle cx="8.4" cy="17.4" r="1.05" />
            <circle cx="12" cy="18.6" r="1.05" />
            <circle cx="15.6" cy="17.4" r="1.05" />
          </g>
        </svg>
      );
    case "storm":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            d="M6.4 12.4h11.2a3.4 3.4 0 0 0 .3-6.8 4.8 4.8 0 0 0-9.2-1.2A3.6 3.6 0 0 0 6.4 12.4Z"
            fill={ink}
          />
          <path d="M12.6 13.2 9.8 17.4h2.5L11 21.2l4.2-5.2h-2.6l1.4-2.8Z" fill={ink} />
        </svg>
      );
  }
}

export function CompassGlyph({ deg, className = "h-9 w-9" }: { deg: number; className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      <circle cx="20" cy="20" r="16.5" fill="none" stroke="#3B82F6" strokeWidth="2.4" />
      <g transform={`rotate(${deg} 20 20)`}>
        <path d="M20 7.2 25.4 24.6 20 21.4 14.6 24.6Z" fill="#60A5FA" />
        <path d="M20 21.4 25.4 24.6 20 32.6 14.6 24.6Z" fill="#1D4ED8" />
      </g>
    </svg>
  );
}

export function SunsetGlyph({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <g stroke="#F59E0B" strokeWidth="1.7" strokeLinecap="round">
        <path d="M16 4.2v2.4M8.2 8.2l1.6 1.6M23.8 8.2l-1.6 1.6M5.4 14.4h2.3M24.3 14.4h2.3" />
      </g>
      <path d="M9.2 18.2a6.8 6.8 0 0 1 13.6 0" fill="#F59E0B" />
      <path d="M6.4 18.4h19.2" stroke="#FBBF24" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M16 21.2v5.2M13.4 24.2 16 26.8 18.6 24.2" stroke="#F59E0B" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </svg>
  );
}
