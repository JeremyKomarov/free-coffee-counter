"use client";

import { useCallback, useMemo, useState } from "react";
import { Gift, PartyPopper, Trophy } from "lucide-react";
import { useShops } from "@/features/shops/hooks/useShops";
import { syncAchievements } from "@/features/achievements/services/achievementsService";
import { addPurchase, deletePurchase } from "../services/purchasesService";
import { getLastPurchase, getShopProgress, getTotals } from "../utils/progress";

export function useTracker() {
  const { shops, loading, error, reload, saveShop, removeShop } = useShops();
  const [cupShop, setCupShop] = useState(null);
  // undefined = form closed, null = new shop, object = editing that shop.
  const [formShop, setFormShop] = useState(undefined);
  const [busyId, setBusyId] = useState(null);
  const [toast, setToast] = useState(null);
  const [actionError, setActionError] = useState("");

  const totals = useMemo(() => getTotals(shops), [shops]);
  const clearToast = useCallback(() => setToast(null), []);

  async function checkAchievements(freshShops) {
    if (!freshShops) return;
    try {
      const unlocked = await syncAchievements(freshShops);
      if (unlocked.length) {
        setToast({
          message: `Badge unlocked: ${unlocked.map((rule) => rule.title).join(", ")}`,
          icon: Trophy,
        });
      }
    } catch {
      // Badges retry on the next sync; never block cup tracking.
    }
  }

  async function run(id, action) {
    setBusyId(id);
    setActionError("");
    try {
      await action();
    } catch (err) {
      setActionError(err.message || "Something went wrong.");
    } finally {
      setBusyId(null);
    }
  }

  const addCup = (shop, coffeeType) =>
    run(shop.id, async () => {
      await addPurchase(shop.id, { coffeeType });
      setCupShop(null);
      const fresh = await reload();
      const updated = fresh?.find((item) => item.id === shop.id);
      if (updated && getShopProgress(updated).isReady) {
        setToast({ message: `Free coffee unlocked at ${shop.name}!`, icon: PartyPopper });
      }
      await checkAchievements(fresh);
    });

  const redeem = (shop) =>
    run(shop.id, async () => {
      await addPurchase(shop.id, { coffeeType: "Free coffee", isFree: true });
      setToast({ message: `Enjoy your free coffee at ${shop.name}!`, icon: Gift });
      await checkAchievements(await reload());
    });

  const undoLast = (shop) =>
    run(shop.id, async () => {
      const last = getLastPurchase(shop);
      if (!last) return;
      await deletePurchase(last.id);
      await reload();
    });

  async function submitShop(row) {
    const fresh = await saveShop(formShop?.id, row);
    setFormShop(undefined);
    await checkAchievements(fresh);
  }

  async function deleteShop(shop) {
    if (!window.confirm(`Delete ${shop.name} and all its cups? This cannot be undone.`)) return;
    await run(shop.id, async () => {
      await removeShop(shop.id);
      setFormShop(undefined);
    });
  }

  return {
    shops,
    totals,
    loading,
    error,
    reload,
    actionError,
    busyId,
    toast,
    clearToast,
    cupShop,
    openAddCup: setCupShop,
    closeAddCup: () => setCupShop(null),
    addCup,
    redeem,
    undoLast,
    formShop,
    openNewShop: () => setFormShop(null),
    openEditShop: setFormShop,
    closeShopForm: () => setFormShop(undefined),
    submitShop,
    deleteShop,
  };
}
