import { getSupabase } from "@/shared/lib/supabase/client";
import { ACHIEVEMENT_RULES, getEarnedRules } from "../utils/rules";
import { computeStats } from "../utils/stats";

export async function fetchUnlocked() {
  const { data, error } = await getSupabase().from("achievements").select("key, unlocked_at");
  if (error) throw error;
  return data ?? [];
}

// Saves any newly earned achievements. Returns the rules unlocked by this call.
// Unlocks are never revoked, even if a purchase is later undone.
export async function syncAchievements(shops) {
  const unlocked = new Set((await fetchUnlocked()).map((row) => row.key));
  const newlyEarned = getEarnedRules(computeStats(shops)).filter((rule) => !unlocked.has(rule.key));
  if (!newlyEarned.length) return [];

  const { error } = await getSupabase()
    .from("achievements")
    .upsert(
      newlyEarned.map((rule) => ({ key: rule.key })),
      { onConflict: "owner_id,key", ignoreDuplicates: true }
    );
  if (error) throw error;
  return newlyEarned;
}

export { ACHIEVEMENT_RULES };
