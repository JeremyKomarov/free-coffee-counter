"use client";

import { useMemo, useState } from "react";
import { useShops } from "@/features/shops/hooks/useShops";
import { getShopProgress } from "@/features/tracker/utils/progress";
import { hasLocation } from "../utils/mapConfig";

export function useShopsMap() {
  const { shops, loading, error, reload } = useShops();
  const [selectedId, setSelectedId] = useState(null);

  const pins = useMemo(
    () =>
      shops.map((shop) => ({
        shop,
        progress: getShopProgress(shop),
        located: hasLocation(shop),
      })),
    [shops]
  );

  const located = pins.filter((pin) => pin.located);
  const missing = pins.length - located.length;

  return { pins, located, missing, selectedId, select: setSelectedId, loading, error, reload };
}
