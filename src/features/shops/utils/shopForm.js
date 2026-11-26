export const MIN_CUPS = 1;
export const MAX_CUPS = 50;
export const DEFAULT_CUPS = 10;

export function toFormValues(shop) {
  return {
    name: shop?.name ?? "",
    address: shop?.address ?? "",
    cupsRequired: shop?.cups_required ?? DEFAULT_CUPS,
    location: shop?.lat != null && shop?.lng != null ? { lat: shop.lat, lng: shop.lng } : null,
  };
}

export function validateShop(values) {
  const errors = {};
  const name = values.name.trim();
  if (!name) errors.name = "Give the shop a name.";
  else if (name.length > 80) errors.name = "Keep it under 80 characters.";
  if (values.address.length > 200) errors.address = "Keep it under 200 characters.";
  const cups = Number(values.cupsRequired);
  if (!Number.isInteger(cups) || cups < MIN_CUPS || cups > MAX_CUPS) {
    errors.cupsRequired = `Pick a whole number from ${MIN_CUPS} to ${MAX_CUPS}.`;
  }
  return errors;
}

// Form values → database row.
export function toShopRow(values) {
  return {
    name: values.name.trim(),
    address: values.address.trim() || null,
    cups_required: Number(values.cupsRequired),
    lat: values.location?.lat ?? null,
    lng: values.location?.lng ?? null,
  };
}
