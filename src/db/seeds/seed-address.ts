import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

type SeedAddress = {
  country_name: string;
  country_code: string;
  state_name: string;
  state_code: string;
  city_name: string;
  zip_code: string;
  street_address_1: string;
  street_address_2?: string | null;
  latitude: number;
  longitude: number;
};

type GeoResult = {
  housenumber?: string;
  street?: string;
  suburb?: string;
  postcode?: string;
  lat: number;
  lon: number;
};

const TOTAL = 100;

const CITIES: [string, string, string, number, number][] = [
  ["Kolkata", "West Bengal", "WB", 22.5726, 88.3639],
  ["Bengaluru", "Karnataka", "KA", 12.9716, 77.5946],
  ["Mumbai", "Maharashtra", "MH", 19.076, 72.8777],
  ["Pune", "Maharashtra", "MH", 18.5204, 73.8567],
  ["New Delhi", "Delhi", "DL", 28.6139, 77.209],
  ["Hyderabad", "Telangana", "TG", 17.385, 78.4867],
  ["Chennai", "Tamil Nadu", "TN", 13.0827, 80.2707],
  ["Ahmedabad", "Gujarat", "GJ", 23.0225, 72.5714],
];

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

const jitter = (value: number) => value + (Math.random() - 0.5) * 0.09;

async function reverseGeocode(lat: number, lon: number, apiKey: string) {
  const params = new URLSearchParams({
    lat: String(lat),
    lon: String(lon),
    format: "json",
    lang: "en",
    apiKey,
  });
  const res = await fetch(
    `https://api.geoapify.com/v1/geocode/reverse?${params}`,
    {
      signal: AbortSignal.timeout(20_000),
    },
  );
  if (!res.ok) throw new Error(`Geoapify HTTP ${res.status}`);
  const data = (await res.json()) as { results: GeoResult[] };
  return data.results[0];
}

async function generateAddresses() {
  const apiKey = process.env.GEOAPIFY_KEY;
  if (!apiKey) throw new Error("GEOAPIFY_API_KEY is missing");

  const unique = new Map<string, SeedAddress>();

  for (let i = 0; i < 500 && unique.size < TOTAL; i++) {
    const [city, state, code, lat, lon] = CITIES[i % CITIES.length];
    const found = await reverseGeocode(jitter(lat), jitter(lon), apiKey);
    await sleep(300);

    const zip = found?.postcode?.replace(/\s/g, "");
    if (!found?.street || !zip || !/^\d{6}$/.test(zip)) continue;

    unique.set(`${found.housenumber}|${found.street}|${zip}`, {
      country_name: "India",
      country_code: "IN",
      state_name: state,
      state_code: code,
      city_name: city,
      zip_code: zip,
      street_address_1: [found.housenumber, found.street]
        .filter(Boolean)
        .join(", "),
      street_address_2: found.suburb ?? null,
      latitude: found.lat,
      longitude: found.lon,
    });
    console.log(`${unique.size}/${TOTAL} ${city}`);
  }

  if (unique.size < TOTAL) {
    throw new Error(`Only ${unique.size} addresses found. Run again.`);
  }

  const dir = path.join(process.cwd(), "seed-data");
  await mkdir(dir, { recursive: true });
  await writeFile(
    path.join(dir, "addresses.json"),
    JSON.stringify([...unique.values()], null, 2),
  );
  console.log(`Saved ${unique.size} addresses to seed-data/addresses.json`);
}

generateAddresses().catch((error) => {
  console.error(error);
  process.exit(1);
});
