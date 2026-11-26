"use client";

import { RotateCw, Trophy } from "lucide-react";
import Button from "@/shared/components/Button/Button";
import EmptyState from "@/shared/components/EmptyState/EmptyState";
import ScreenHeader from "@/shared/components/ScreenHeader/ScreenHeader";
import { useAchievements } from "../../hooks/useAchievements";
import AchievementBadge from "../AchievementBadge/AchievementBadge";
import styles from "./AchievementsScreen.module.scss";

export default function AchievementsScreen() {
  const { badges, unlockedCount, total, loading, error, reload } = useAchievements();
  const percent = total ? Math.round((unlockedCount / total) * 100) : 0;

  return (
    <div className={styles.screen}>
      <ScreenHeader
        title="Badges"
        subtitle={loading ? "Loading…" : `${unlockedCount} of ${total} unlocked`}
      >
        <div className={styles.meter} aria-hidden="true">
          <span className={styles.meterFill} style={{ width: `${percent}%` }} />
        </div>
      </ScreenHeader>

      <div className={styles.content}>
        {error ? (
          <EmptyState
            icon={Trophy}
            title="Badges are hiding"
            text={error}
            action={
              <Button icon={RotateCw} onClick={reload}>
                Try again
              </Button>
            }
          />
        ) : (
          <div className={styles.grid}>
            {badges.map((badge, index) => (
              <AchievementBadge key={badge.rule.key} {...badge} tone={index % 6} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
