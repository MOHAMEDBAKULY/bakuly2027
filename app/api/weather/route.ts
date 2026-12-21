import { NextRequest, NextResponse } from "next/server";
import {
  NAIROBI,
  WEATHER_FALLBACK,
  decodeCity,
  formatSunset,
  mapWeatherCode,
  parseCoord,
  type WeatherPayload,
} from "@/lib/weather";

export const dynamic = "force-dynamic";

const RESPONSE_HEADERS = {
  "Cache-Control": "private, max-age=300",
  "X-Content-Type-Options": "nosniff",
  Vary: "x-vercel-ip-city, x-vercel-ip-latitude, x-vercel-ip-longitude",
};

type Place = { lat: number; lon: number; city: string };

function json(payload: WeatherPayload) {
  return NextResponse.json(payload, { headers: RESPONSE_HEADERS });
}

async function reverseCity(lat: number, lon: number): Promise<string | null> {
  try {
    const url = new URL("https://api.bigdatacloud.net/data/reverse-geocode-client");
    url.searchParams.set("latitude", String(lat));
    url.searchParams.set("longitude", String(lon));
    url.searchParams.set("localityLanguage", "en");
    const res = await fetch(url, { signal: AbortSignal.timeout(2500), cache: "no-store" });
    if (!res.ok) return null;
    const data = (await res.json()) as {
      city?: string;
      locality?: string;
      principalSubdivision?: string;
    };
    return decodeCity(data.city || data.locality || data.principalSubdivision || null);
  } catch {
    return null;
  }
}

async function resolvePlace(req: NextRequest): Promise<Place> {
  const qLat = parseCoord(req.nextUrl.searchParams.get("lat"), -90, 90);
  const qLon = parseCoord(req.nextUrl.searchParams.get("lon"), -180, 180);
  const qCity = decodeCity(req.nextUrl.searchParams.get("city"));
  const headerCity = decodeCity(req.headers.get("x-vercel-ip-city"));
  const headerLat = parseCoord(req.headers.get("x-vercel-ip-latitude"), -90, 90);
  const headerLon = parseCoord(req.headers.get("x-vercel-ip-longitude"), -180, 180);

  if (qLat != null && qLon != null) {
    const city = qCity || (await reverseCity(qLat, qLon)) || headerCity || "Nearby";
    return { lat: qLat, lon: qLon, city };
  }

  if (headerLat != null && headerLon != null) {
    return { lat: headerLat, lon: headerLon, city: headerCity || qCity || "Nearby" };
  }

  return { lat: NAIROBI.lat, lon: NAIROBI.lon, city: qCity || headerCity || NAIROBI.city };
}

async function fetchForecast(lat: number, lon: number): Promise<Omit<WeatherPayload, "city"> | null> {
  const url = new URL("https://api.open-meteo.com/v1/forecast");
  url.searchParams.set("latitude", String(lat));
  url.searchParams.set("longitude", String(lon));
  url.searchParams.set("current", "temperature_2m,weather_code,wind_speed_10m,wind_direction_10m");
  url.searchParams.set("daily", "sunset");
  url.searchParams.set("timezone", "auto");
  url.searchParams.set("forecast_days", "1");

  const res = await fetch(url, { signal: AbortSignal.timeout(4000), cache: "no-store" });
  if (!res.ok) return null;
  const data = (await res.json()) as {
    current?: {
      temperature_2m?: number;
      weather_code?: number;
      wind_speed_10m?: number;
      wind_direction_10m?: number;
    };
    daily?: { sunset?: string[] };
  };

  const temp = data.current?.temperature_2m;
  const code = data.current?.weather_code;
  const wind = data.current?.wind_speed_10m;
  const deg = data.current?.wind_direction_10m;
  const sunset = formatSunset(data.daily?.sunset?.[0]);
  if (
    typeof temp !== "number" ||
    typeof code !== "number" ||
    typeof wind !== "number" ||
    typeof deg !== "number" ||
    !sunset
  ) {
    return null;
  }

  const mapped = mapWeatherCode(code);
  return {
    tempC: Math.round(temp),
    condition: mapped.condition,
    icon: mapped.icon,
    windKmh: Math.round(wind),
    windDeg: ((Math.round(deg) % 360) + 360) % 360,
    sunset,
  };
}

export async function GET(req: NextRequest) {
  try {
    const place = await resolvePlace(req);
    const forecast = (await fetchForecast(place.lat, place.lon)) ?? (await fetchForecast(NAIROBI.lat, NAIROBI.lon));
    if (!forecast) return json({ ...WEATHER_FALLBACK, city: place.city });
    return json({ city: place.city, ...forecast });
  } catch {
    return json(WEATHER_FALLBACK);
  }
}
