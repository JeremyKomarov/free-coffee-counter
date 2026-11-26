"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { MapPinOff, RotateCw } from "lucide-react";
import Button from "@/shared/components/Button/Button";
import EmptyState from "@/shared/components/EmptyState/EmptyState";
import ScreenHeader from "@/shared/components/ScreenHeader/ScreenHeader";
import { useShopsMap } from "../../hooks/useShopsMap";
import MapShopList from "../MapShopList/MapShopList";
import styles from "./MapScreen.module.scss";

const ShopsMap = dynamic(() => import("../ShopsMap/ShopsMap"), {
  ssr: false,
  loading: () => <div className={styles.placeholder}>Unfolding the map…</div>,
});

export default function MapScreen() {
  const { located, missing, selectedId, select, loading, error, reload } = useShopsMap();

  let subtitle = "Loading…";
  if (!loading) {
    subtitle = `${located.length} pinned shop${located.length === 1 ? "" : "s"}`;
    if (missing) subtitle += ` · ${missing} without a location`;
  }

  return (
    <div className={styles.screen}>
      <ScreenHeader title="Coffee map" subtitle={subtitle} />

      <div className={styles.body}>
        {error ? (
          <EmptyState
            icon={MapPinOff}
            title="Map is lost"
            text={error}
            action={
              <Button icon={RotateCw} onClick={reload}>
                Try again
              </Button>
            }
          />
        ) : (
          <>
            {located.length > 0 && (
              <aside className={styles.side}>
                <MapShopList pins={located} selectedId={selectedId} onSelect={select} />
              </aside>
            )}
            <div className={styles.mapFrame}>
              <ShopsMap pins={located} selectedId={selectedId} onSelect={select} />
              {!loading && located.length === 0 && (
                <div className={styles.overlay}>
                  <p>No shops on the map yet.</p>
                  <Link href="/" className={styles.overlayLink}>
                    Edit a shop and drop a pin
                  </Link>
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
