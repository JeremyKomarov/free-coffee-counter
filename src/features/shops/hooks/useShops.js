"use client";

import { useCallback, useEffect, useState } from "react";
import { createShop, deleteShop, fetchShops, updateShop } from "../services/shopsService";

async function loadShops() {
  try {
    return { data: await fetchShops(), error: "" };
  } catch (err) {
    return { data: null, error: err.message || "Could not load shops." };
  }
}

export function useShops() {
  const [shops, setShops] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const apply = useCallback((result) => {
    if (result.error) {
      setError(result.error);
    } else {
      setShops(result.data);
      setError("");
    }
    setLoading(false);
    return result.data;
  }, []);

  // Returns the fresh list (or null on error) so callers can act on it right away.
  const reload = useCallback(async () => apply(await loadShops()), [apply]);

  useEffect(() => {
    let active = true;
    loadShops().then((result) => {
      if (active) apply(result);
    });
    return () => {
      active = false;
    };
  }, [apply]);

  const saveShop = useCallback(
    async (id, values) => {
      if (id) await updateShop(id, values);
      else await createShop(values);
      return reload();
    },
    [reload]
  );

  const removeShop = useCallback(
    async (id) => {
      await deleteShop(id);
      return reload();
    },
    [reload]
  );

  return { shops, loading, error, reload, saveShop, removeShop };
}
