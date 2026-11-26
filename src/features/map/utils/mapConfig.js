export const TILE_URL = "https://tile.openstreetmap.org/{z}/{x}/{y}.png";
export const TILE_ATTRIBUTION =
  '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors';

export const WORLD_CENTER = [20, 0];
export const WORLD_ZOOM = 2;
export const SHOP_ZOOM = 16;

export function hasLocation(shop) {
  return shop.lat != null && shop.lng != null;
}
