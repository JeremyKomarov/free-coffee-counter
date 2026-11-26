// Free-text address → { lat, lng } via OpenStreetMap Nominatim.
// Usage policy: max 1 request/second, so callers must debounce.
const NOMINATIM_URL = "https://nominatim.openstreetmap.org/search";

export async function geocodeAddress(query, { signal } = {}) {
  const params = new URLSearchParams({
    q: query,
    format: "jsonv2",
    limit: "1",
  });
  const res = await fetch(`${NOMINATIM_URL}?${params}`, {
    signal,
    headers: { Accept: "application/json" },
  });
  if (!res.ok) throw new Error("Address search failed.");
  const [hit] = await res.json();
  if (!hit) return null;
  return { lat: Number(hit.lat), lng: Number(hit.lon) };
}
