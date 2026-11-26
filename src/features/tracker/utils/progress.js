// Progress = paid cups since the last free cup. Computed, never stored.
export function getShopProgress(shop) {
  let paidSinceFree = 0;
  let freeCount = 0;
  let totalPaid = 0;

  for (const purchase of shop.purchases ?? []) {
    if (purchase.is_free) {
      freeCount += 1;
      paidSinceFree = 0;
    } else {
      totalPaid += 1;
      paidSinceFree += 1;
    }
  }

  const required = shop.cups_required;
  return {
    filled: Math.min(paidSinceFree, required),
    required,
    remaining: Math.max(required - paidSinceFree, 0),
    isReady: paidSinceFree >= required,
    freeCount,
    totalPaid,
  };
}

export function getLastPurchase(shop) {
  const purchases = shop.purchases ?? [];
  return purchases[purchases.length - 1] ?? null;
}

export function getLastCoffeeType(shop) {
  const purchases = shop.purchases ?? [];
  for (let i = purchases.length - 1; i >= 0; i -= 1) {
    if (!purchases[i].is_free) return purchases[i].coffee_type;
  }
  return null;
}

export function getTotals(shops) {
  return shops.reduce(
    (totals, shop) => {
      const progress = getShopProgress(shop);
      totals.cups += progress.totalPaid;
      totals.free += progress.freeCount;
      if (progress.isReady) totals.ready += 1;
      return totals;
    },
    { cups: 0, free: 0, ready: 0 }
  );
}

export const COFFEE_TYPES = [
  "Espresso",
  "Americano",
  "Cappuccino",
  "Latte",
  "Flat White",
  "Macchiato",
  "Mocha",
  "Iced Coffee",
  "Cold Brew",
  "Filter",
];
