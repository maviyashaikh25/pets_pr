export const STORAGE_COORDS = "wedeazzy_user_coords";
export const STORAGE_CITY = "wedeazzy_user_city";

export async function reverseGeocode(lat, lon) {
  try {
    const url = `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${encodeURIComponent(lat)}&lon=${encodeURIComponent(lon)}`;
    const resp = await fetch(url, { headers: { "Accept-Language": "en" } });
    if (!resp.ok) throw new Error(`Reverse geocode failed: ${resp.status}`);
    const json = await resp.json();
    // Nominatim returns address with components such as city, town, village
    const address = json?.address || {};
    const city = address.city || address.town || address.village || address.state || address.county || null;
    return { city, address, raw: json };
  } catch (err) {
    console.error("reverseGeocode error", err);
    return { city: null, address: null, raw: null };
  }
}
