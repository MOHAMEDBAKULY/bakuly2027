export type WeatherIcon =
  | "clear"
  | "few-clouds"
  | "partly-cloudy"
  | "overcast"
  | "fog"
  | "drizzle"
  | "rain"
  | "snow"
  | "storm";

export type WeatherPayload = {
  city: string;
  tempC: number;
  condition: string;
  icon: WeatherIcon;
  windKmh: number;
  windDeg: number;
  sunset: string;
};

export const NAIROBI = { lat: -1.2921, lon: 36.8219, city: "Nairobi" } as const;

export const WEATHER_FALLBACK: WeatherPayload = {
  city: NAIROBI.city,
  tempC: 22,
  condition: "Clear sky",
  icon: "clear",
  windKmh: 0,
  windDeg: 0,
  sunset: "18:30",
};

const WMO: Record<number, { condition: string; icon: WeatherIcon }> = {
  0: { condition: "Clear sky", icon: "clear" },
  1: { condition: "Few clouds", icon: "few-clouds" },
  2: { condition: "Partly cloudy", icon: "partly-cloudy" },
  3: { condition: "Overcast", icon: "overcast" },
  45: { condition: "Fog", icon: "fog" },
  48: { condition: "Fog", icon: "fog" },
  51: { condition: "Light drizzle", icon: "drizzle" },
  53: { condition: "Drizzle", icon: "drizzle" },
  55: { condition: "Heavy drizzle", icon: "drizzle" },
  56: { condition: "Freezing drizzle", icon: "drizzle" },
  57: { condition: "Freezing drizzle", icon: "drizzle" },
  61: { condition: "Light rain", icon: "rain" },
  63: { condition: "Rain", icon: "rain" },
  65: { condition: "Heavy rain", icon: "rain" },
  66: { condition: "Freezing rain", icon: "rain" },
  67: { condition: "Freezing rain", icon: "rain" },
  71: { condition: "Light snow", icon: "snow" },
  73: { condition: "Snow", icon: "snow" },
  75: { condition: "Heavy snow", icon: "snow" },
  77: { condition: "Snow grains", icon: "snow" },
  80: { condition: "Light showers", icon: "rain" },
  81: { condition: "Showers", icon: "rain" },
  82: { condition: "Heavy showers", icon: "rain" },
  85: { condition: "Snow showers", icon: "snow" },
  86: { condition: "Snow showers", icon: "snow" },
  95: { condition: "Thunderstorm", icon: "storm" },
  96: { condition: "Thunderstorm", icon: "storm" },
  99: { condition: "Thunderstorm", icon: "storm" },
};

export function mapWeatherCode(code: number): { condition: string; icon: WeatherIcon } {
  return WMO[code] ?? { condition: "Overcast", icon: "overcast" };
}

export function decodeCity(value: string | null | undefined): string | null {
  if (!value) return null;
  const trimmed = value.trim();
  if (!trimmed) return null;
  let decoded = trimmed;
  try {
    decoded = decodeURIComponent(trimmed);
  } catch {
    decoded = trimmed;
  }
  const clean = decoded.replace(/[\u0000-\u001f\u007f<>]/g, "").replace(/\s+/g, " ").trim().slice(0, 80);
  return clean || null;
}

export function parseCoord(value: string | null | undefined, min: number, max: number): number | null {
  if (value == null || value === "") return null;
  const n = Number(value);
  if (!Number.isFinite(n) || n < min || n > max) return null;
  return Math.round(n * 1000) / 1000;
}

export function formatSunset(iso: string | undefined): string | null {
  if (!iso) return null;
  const match = iso.match(/T(\d{2}):(\d{2})/);
  return match ? `${match[1]}:${match[2]}` : null;
}
