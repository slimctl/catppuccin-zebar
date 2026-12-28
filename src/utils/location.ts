/** A place picked for the weather. */
export type City = { name: string; latitude: number; longitude: number };

export function parseCity(value: string | null): City | null {
  try {
    const city = JSON.parse(value ?? 'null');
    const valid =
      typeof city?.name === 'string' &&
      Number.isFinite(city.latitude) &&
      Number.isFinite(city.longitude);
    return valid ? city : null;
  } catch {
    return null;
  }
}

export function searchUrl(query: string): string {
  const params = new URLSearchParams({ name: query, count: '5' });
  return `https://geocoding-api.open-meteo.com/v1/search?${params}`;
}

type SearchResponse = {
  results?: (City & { admin1?: string; country?: string })[];
};

/** Search results, with a label that tells places with the same name apart. */
export function toResults(response: SearchResponse) {
  return (response.results ?? []).map(({ name, latitude, longitude, admin1, country }) => ({
    city: { name, latitude, longitude },
    label: [name, admin1, country].filter(Boolean).join(', '),
  }));
}
