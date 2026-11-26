"use client";

import { Coffee, Plus, RotateCw, Store } from "lucide-react";
import Button from "@/shared/components/Button/Button";
import EmptyState from "@/shared/components/EmptyState/EmptyState";
import ScreenHeader from "@/shared/components/ScreenHeader/ScreenHeader";
import Toast from "@/shared/components/Toast/Toast";
import ShopFormModal from "@/features/shops/components/ShopFormModal/ShopFormModal";
import { useTracker } from "../../hooks/useTracker";
import AddCupModal from "../AddCupModal/AddCupModal";
import ShopCard from "../ShopCard/ShopCard";
import StatsStrip from "../StatsStrip/StatsStrip";
import styles from "./TrackerScreen.module.scss";

export default function TrackerScreen() {
  const tracker = useTracker();
  const { shops, totals, loading, error } = tracker;

  function renderContent() {
    if (loading) {
      return <p className={styles.loading}>Brewing your cards…</p>;
    }
    if (error) {
      return (
        <EmptyState
          icon={Coffee}
          title="Spilled the beans"
          text={error}
          action={
            <Button icon={RotateCw} onClick={tracker.reload}>
              Try again
            </Button>
          }
        />
      );
    }
    if (!shops.length) {
      return (
        <EmptyState
          icon={Store}
          title="No coffee shops yet"
          text="Add your favorite spot and set how many cups earn a free one."
          action={
            <Button icon={Plus} onClick={tracker.openNewShop}>
              Add your first shop
            </Button>
          }
        />
      );
    }
    return (
      <div className={styles.grid}>
        {shops.map((shop) => (
          <ShopCard
            key={shop.id}
            shop={shop}
            busy={tracker.busyId === shop.id}
            onAddCup={tracker.openAddCup}
            onRedeem={tracker.redeem}
            onUndo={tracker.undoLast}
            onEdit={tracker.openEditShop}
          />
        ))}
      </div>
    );
  }

  return (
    <div className={styles.screen}>
      <ScreenHeader
        title="My coffee cards"
        actions={
          <Button icon={Plus} onClick={tracker.openNewShop}>
            Add shop
          </Button>
        }
      >
        {shops.length > 0 && <StatsStrip {...totals} />}
        {tracker.actionError && (
          <p className={styles.error} role="alert">
            {tracker.actionError}
          </p>
        )}
      </ScreenHeader>

      <div className={styles.content}>{renderContent()}</div>

      {tracker.cupShop && (
        <AddCupModal
          key={tracker.cupShop.id}
          shop={tracker.cupShop}
          busy={tracker.busyId === tracker.cupShop.id}
          onClose={tracker.closeAddCup}
          onAdd={tracker.addCup}
        />
      )}

      {tracker.formShop !== undefined && (
        <ShopFormModal
          key={tracker.formShop?.id ?? "new"}
          shop={tracker.formShop}
          onClose={tracker.closeShopForm}
          onSave={tracker.submitShop}
          onDelete={tracker.deleteShop}
        />
      )}

      <Toast
        message={tracker.toast?.message}
        icon={tracker.toast?.icon}
        onDone={tracker.clearToast}
      />
    </div>
  );
}
