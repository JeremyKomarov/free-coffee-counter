function dayKey(isoDate) {
  const date = new Date(isoDate);
  return `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`;
}

// Turns shops (with purchases) into the numbers the achievement rules check.
export function computeStats(shops) {
  let totalCups = 0;
  let freeCups = 0;
  let maxCupsAtShop = 0;
  let pinnedShops = 0;
  const coffeeTypes = new Set();
  const cupsPerDay = new Map();

  for (const shop of shops) {
    if (shop.lat != null && shop.lng != null) pinnedShops += 1;
    let paidHere = 0;
    for (const purchase of shop.purchases ?? []) {
      if (purchase.is_free) {
        freeCups += 1;
        continue;
      }
      paidHere += 1;
      coffeeTypes.add(purchase.coffee_type.trim().toLowerCase());
      const key = dayKey(purchase.purchased_at);
      cupsPerDay.set(key, (cupsPerDay.get(key) ?? 0) + 1);
    }
    totalCups += paidHere;
    maxCupsAtShop = Math.max(maxCupsAtShop, paidHere);
  }

  return {
    totalCups,
    freeCups,
    shopCount: shops.length,
    pinnedShops,
    coffeeTypes: coffeeTypes.size,
    maxCupsInDay: Math.max(0, ...cupsPerDay.values()),
    maxCupsAtShop,
  };
}
