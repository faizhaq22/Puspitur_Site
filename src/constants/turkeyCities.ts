export interface TurkeyCityEntry {
  name: string;
  lat: number;
  lon: number;
  aliases?: string[];
}

export function normalizeTurkeyCityKey(city: string): string {
  return city
    .trim()
    .replace(/İ/g, 'i')
    .replace(/I/g, 'i')
    .toLowerCase()
    .replace(/ı/g, 'i')
    .replace(/ğ/g, 'g')
    .replace(/ü/g, 'u')
    .replace(/ş/g, 's')
    .replace(/ö/g, 'o')
    .replace(/ç/g, 'c')
    .replace(/â/g, 'a')
    .replace(/î/g, 'i')
    .replace(/û/g, 'u')
    .replace(/[^a-z]/g, '');
}

// Complete list of all 81 official provinces (İller) of Türkiye, alphabetical A-Z
export const TURKEY_PROVINCES_81: TurkeyCityEntry[] = [
  { name: 'Adana', lat: 37.00, lon: 35.32 },
  { name: 'Adıyaman', lat: 37.76, lon: 38.28 },
  { name: 'Afyonkarahisar', lat: 38.75, lon: 30.54, aliases: ['afyon'] },
  { name: 'Ağrı', lat: 39.72, lon: 43.05 },
  { name: 'Aksaray', lat: 38.37, lon: 34.03 },
  { name: 'Amasya', lat: 40.65, lon: 35.83 },
  { name: 'Ankara', lat: 39.93, lon: 32.86 },
  { name: 'Antalya', lat: 36.89, lon: 30.71 },
  { name: 'Ardahan', lat: 41.11, lon: 42.70 },
  { name: 'Artvin', lat: 41.18, lon: 41.82 },
  { name: 'Aydın', lat: 37.84, lon: 27.84 },
  { name: 'Balıkesir', lat: 39.65, lon: 27.88 },
  { name: 'Bartın', lat: 41.64, lon: 32.34 },
  { name: 'Batman', lat: 37.88, lon: 41.13 },
  { name: 'Bayburt', lat: 40.26, lon: 40.22 },
  { name: 'Bilecik', lat: 40.14, lon: 29.98 },
  { name: 'Bingöl', lat: 38.88, lon: 40.50 },
  { name: 'Bitlis', lat: 38.40, lon: 42.11 },
  { name: 'Bolu', lat: 40.73, lon: 31.61 },
  { name: 'Burdur', lat: 37.72, lon: 30.29 },
  { name: 'Bursa', lat: 40.19, lon: 29.06 },
  { name: 'Çanakkale', lat: 40.15, lon: 26.41 },
  { name: 'Çankırı', lat: 40.60, lon: 33.62 },
  { name: 'Çorum', lat: 40.55, lon: 34.95 },
  { name: 'Denizli', lat: 37.77, lon: 29.09 },
  { name: 'Diyarbakır', lat: 37.91, lon: 40.24 },
  { name: 'Düzce', lat: 40.84, lon: 31.16 },
  { name: 'Edirne', lat: 41.68, lon: 26.56 },
  { name: 'Elazığ', lat: 38.67, lon: 39.22 },
  { name: 'Erzincan', lat: 39.75, lon: 39.49 },
  { name: 'Erzurum', lat: 39.90, lon: 41.27 },
  { name: 'Eskişehir', lat: 39.77, lon: 30.52 },
  { name: 'Gaziantep', lat: 37.07, lon: 37.38 },
  { name: 'Giresun', lat: 40.91, lon: 38.39 },
  { name: 'Gümüşhane', lat: 40.46, lon: 39.48 },
  { name: 'Hakkari', lat: 37.57, lon: 43.74 },
  { name: 'Hatay', lat: 36.20, lon: 36.16, aliases: ['antakya', 'iskenderun'] },
  { name: 'Iğdır', lat: 39.92, lon: 44.04 },
  { name: 'Isparta', lat: 37.76, lon: 30.55 },
  { name: 'Istanbul', lat: 41.01, lon: 28.98, aliases: ['istanbul'] },
  { name: 'Izmir', lat: 38.42, lon: 27.14, aliases: ['izmir'] },
  { name: 'Kahramanmaraş', lat: 37.58, lon: 36.93, aliases: ['maras'] },
  { name: 'Karabük', lat: 41.20, lon: 32.62 },
  { name: 'Karaman', lat: 37.18, lon: 33.22 },
  { name: 'Kars', lat: 40.60, lon: 43.09 },
  { name: 'Kastamonu', lat: 41.39, lon: 33.78 },
  { name: 'Kayseri', lat: 38.73, lon: 35.48 },
  { name: 'Kilis', lat: 36.72, lon: 37.12 },
  { name: 'Kırıkkale', lat: 39.85, lon: 33.51 },
  { name: 'Kırklareli', lat: 41.73, lon: 27.22 },
  { name: 'Kırşehir', lat: 39.15, lon: 34.16 },
  { name: 'Kocaeli', lat: 40.77, lon: 29.92, aliases: ['izmit', 'gebze'] },
  { name: 'Konya', lat: 37.87, lon: 32.48 },
  { name: 'Kütahya', lat: 39.42, lon: 29.98 },
  { name: 'Malatya', lat: 38.35, lon: 38.31 },
  { name: 'Manisa', lat: 38.61, lon: 27.43 },
  { name: 'Mardin', lat: 37.31, lon: 40.74 },
  { name: 'Mersin', lat: 36.80, lon: 34.63, aliases: ['icel'] },
  { name: 'Muğla', lat: 37.21, lon: 28.36 },
  { name: 'Muş', lat: 38.73, lon: 41.49 },
  { name: 'Nevşehir', lat: 38.62, lon: 34.71 },
  { name: 'Niğde', lat: 37.97, lon: 34.68 },
  { name: 'Ordu', lat: 40.98, lon: 37.88 },
  { name: 'Osmaniye', lat: 37.07, lon: 36.25 },
  { name: 'Rize', lat: 41.02, lon: 40.52 },
  { name: 'Sakarya', lat: 40.76, lon: 30.40, aliases: ['adapazari'] },
  { name: 'Samsun', lat: 41.29, lon: 36.33 },
  { name: 'Şanlıurfa', lat: 37.16, lon: 38.79, aliases: ['urfa'] },
  { name: 'Siirt', lat: 37.93, lon: 41.94 },
  { name: 'Sinop', lat: 42.03, lon: 35.15 },
  { name: 'Şırnak', lat: 37.52, lon: 42.46 },
  { name: 'Sivas', lat: 39.75, lon: 37.02 },
  { name: 'Tekirdağ', lat: 40.98, lon: 27.51 },
  { name: 'Tokat', lat: 40.31, lon: 36.55 },
  { name: 'Trabzon', lat: 41.00, lon: 39.72 },
  { name: 'Tunceli', lat: 39.11, lon: 39.55 },
  { name: 'Uşak', lat: 38.68, lon: 29.41 },
  { name: 'Van', lat: 38.50, lon: 43.38 },
  { name: 'Yalova', lat: 40.66, lon: 29.27 },
  { name: 'Yozgat', lat: 39.82, lon: 34.80 },
  { name: 'Zonguldak', lat: 41.45, lon: 31.79 },
];

export const ALL_TURKEY_CITIES: string[] = TURKEY_PROVINCES_81.map((c) => c.name);

export const TURKEY_CITY_COORDS: Record<string, [number, number]> = (() => {
  const map: Record<string, [number, number]> = {
    bandirma: [40.35, 27.97],
  };
  for (const city of TURKEY_PROVINCES_81) {
    const key = normalizeTurkeyCityKey(city.name);
    map[key] = [city.lat, city.lon];
    if (city.aliases) {
      for (const alias of city.aliases) {
        map[normalizeTurkeyCityKey(alias)] = [city.lat, city.lon];
      }
    }
  }
  return map;
})();

const NORMALIZED_CITY_LOOKUP: Record<string, string> = (() => {
  const map: Record<string, string> = {
    bandirma: 'Bandırma',
  };
  for (const city of TURKEY_PROVINCES_81) {
    map[normalizeTurkeyCityKey(city.name)] = city.name;
    if (city.aliases) {
      for (const alias of city.aliases) {
        map[normalizeTurkeyCityKey(alias)] = city.name;
      }
    }
  }
  return map;
})();

export function resolveCanonicalTurkeyCity(rawCity: string): string {
  const trimmed = rawCity.trim();
  if (!trimmed) return 'Lainnya';
  const key = normalizeTurkeyCityKey(trimmed);
  if (NORMALIZED_CITY_LOOKUP[key]) {
    return NORMALIZED_CITY_LOOKUP[key];
  }
  // Substring match for values like "Istanbul, Turkey" or "Ankara Üniversitesi"
  for (const [aliasKey, canonical] of Object.entries(NORMALIZED_CITY_LOOKUP)) {
    if (aliasKey.length >= 3 && key.includes(aliasKey)) {
      return canonical;
    }
  }
  return trimmed;
}
