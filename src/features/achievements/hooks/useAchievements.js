"use client";

import { useCallback, useEffect, useState } from "react";
import { fetchShops } from "@/features/shops/services/shopsService";
import { ACHIEVEMENT_RULES, fetchUnlocked, syncAchievements } from "../services/achievementsService";
import { computeStats } from "../utils/stats";

async function loadBadges() {
  try {
    const shops = await fetchShops();
    await syncAchievements(shops);
    const unlockedAt = new Map((await fetchUnlocked()).map((row) => [row.key, row.unlocked_at]));
    const stats = computeStats(shops);
    const badges = ACHIEVEMENT_RULES.map((rule) => ({
      rule,
      unlockedAt: unlockedAt.get(rule.key) ?? null,
      current: Math.min(stats[rule.metric] ?? 0, rule.target),
    }));
    return { badges, error: "" };
  } catch (err) {
    return { badges: null, error: err.message || "Could not load badges." };
  }
}

export function useAchievements() {
  const [badges, setBadges] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const apply = useCallback((result) => {
    if (result.badges) setBadges(result.badges);
    setError(result.error);
    setLoading(false);
  }, []);

  const reload = useCallback(async () => apply(await loadBadges()), [apply]);

  useEffect(() => {
    let active = true;
    loadBadges().then((result) => {
      if (active) apply(result);
    });
    return () => {
      active = false;
    };
  }, [apply]);

  const unlockedCount = badges.filter((badge) => badge.unlockedAt).length;

  return { badges, unlockedCount, total: ACHIEVEMENT_RULES.length, loading, error, reload };
}
