import { Gift, MapPin, Pencil, Plus, Undo2 } from "lucide-react";
import Button from "@/shared/components/Button/Button";
import WhatsAppButton from "@/features/notifications/components/WhatsAppButton/WhatsAppButton";
import { freeCoffeeMessage } from "@/features/notifications/utils/whatsapp";
import { getShopProgress } from "../../utils/progress";
import CupProgress from "../CupProgress/CupProgress";
import styles from "./ShopCard.module.scss";

export default function ShopCard({ shop, busy, onAddCup, onRedeem, onUndo, onEdit }) {
  const progress = getShopProgress(shop);
  const hasPurchases = (shop.purchases ?? []).length > 0;

  return (
    <article className={`${styles.card} ${progress.isReady ? styles.ready : ""}`}>
      <header className={styles.header}>
        <div className={styles.titles}>
          <h2 className={styles.name}>{shop.name}</h2>
          {shop.address && (
            <p className={styles.address}>
              <MapPin aria-hidden="true" />
              <span>{shop.address}</span>
            </p>
          )}
        </div>
        <div className={styles.tools}>
          {hasPurchases && (
            <Button
              variant="ghost"
              size="sm"
              icon={Undo2}
              iconOnly
              onClick={() => onUndo(shop)}
              disabled={busy}
              title="Undo last entry"
            >
              Undo last entry
            </Button>
          )}
          <Button
            variant="ghost"
            size="sm"
            icon={Pencil}
            iconOnly
            onClick={() => onEdit(shop)}
            title="Edit shop"
          >
            Edit {shop.name}
          </Button>
        </div>
      </header>

      <CupProgress filled={progress.filled} required={progress.required} />

      <p className={styles.status}>
        {progress.isReady ? (
          <strong>Your next coffee is free!</strong>
        ) : (
          <>
            <strong>
              {progress.filled}/{progress.required}
            </strong>{" "}
            cups · {progress.remaining} to go
          </>
        )}
        {progress.freeCount > 0 && (
          <span className={styles.freebies}>
            <Gift aria-hidden="true" /> {progress.freeCount}
          </span>
        )}
      </p>

      <div className={styles.actions}>
        {progress.isReady ? (
          <>
            <Button variant="success" icon={Gift} onClick={() => onRedeem(shop)} disabled={busy}>
              Redeem
            </Button>
            <WhatsAppButton message={freeCoffeeMessage(shop.name, progress.required)} />
          </>
        ) : (
          <Button icon={Plus} onClick={() => onAddCup(shop)} disabled={busy}>
            Add cup
          </Button>
        )}
      </div>
    </article>
  );
}
