"use client";

import dynamic from "next/dynamic";
import { Crosshair, Minus, Plus, Trash2 } from "lucide-react";
import Button from "@/shared/components/Button/Button";
import Field from "@/shared/components/Field/Field";
import Modal from "@/shared/components/Modal/Modal";
import { useShopForm } from "../../hooks/useShopForm";
import styles from "./ShopFormModal.module.scss";

const LocationPicker = dynamic(
  () => import("@/features/map/components/LocationPicker/LocationPicker"),
  { ssr: false, loading: () => <div className={styles.mapPlaceholder}>Loading map…</div> }
);

const FORM_ID = "shop-form";

const ADDRESS_HINTS = {
  searching: "Searching the map for that address…",
  notFound: "Address not found. Tap the map to drop a pin.",
  error: "Address search failed. Tap the map to drop a pin.",
};

export default function ShopFormModal({ shop, onClose, onSave, onDelete }) {
  const isEdit = Boolean(shop);
  const {
    values,
    errors,
    saving,
    submitError,
    locating,
    addressSearch,
    setField,
    setAddress,
    stepCups,
    locateMe,
    submit,
  } = useShopForm({ shop, onSave });

  const footer = (
    <>
      {isEdit && (
        <Button
          variant="danger"
          icon={Trash2}
          className={styles.delete}
          onClick={() => onDelete(shop)}
          disabled={saving}
        >
          Delete
        </Button>
      )}
      <Button variant="ghost" onClick={onClose} disabled={saving}>
        Cancel
      </Button>
      <Button type="submit" form={FORM_ID} disabled={saving}>
        {saving ? "Saving…" : isEdit ? "Save changes" : "Add shop"}
      </Button>
    </>
  );

  return (
    <Modal open title={isEdit ? "Edit shop" : "New coffee shop"} onClose={onClose} footer={footer}>
      <form id={FORM_ID} className={styles.form} onSubmit={submit} noValidate>
        <Field
          id="shop-name"
          label="Shop name"
          value={values.name}
          error={errors.name}
          maxLength={80}
          autoFocus
          onChange={(event) => setField("name", event.target.value)}
        />
        <Field
          id="shop-address"
          label="Address (optional)"
          value={values.address}
          error={errors.address}
          maxLength={200}
          onChange={(event) => setAddress(event.target.value)}
        />

        <div className={styles.cups}>
          <span className={styles.label}>Cups to buy until a free one</span>
          <div className={styles.stepper}>
            <Button variant="secondary" icon={Minus} iconOnly onClick={() => stepCups(-1)}>
              Fewer cups
            </Button>
            <input
              className={styles.cupsInput}
              type="number"
              inputMode="numeric"
              min={1}
              max={50}
              aria-label="Cups required"
              value={values.cupsRequired}
              onChange={(event) => setField("cupsRequired", event.target.value)}
            />
            <Button variant="secondary" icon={Plus} iconOnly onClick={() => stepCups(1)}>
              More cups
            </Button>
          </div>
          {errors.cupsRequired && <span className={styles.error}>{errors.cupsRequired}</span>}
        </div>

        <div className={styles.location}>
          <div className={styles.locationHead}>
            <span className={styles.label}>Location on the map (optional)</span>
            <Button
              variant="ghost"
              size="sm"
              icon={Crosshair}
              onClick={locateMe}
              disabled={locating}
            >
              {locating ? "Locating…" : "Use my location"}
            </Button>
          </div>
          <LocationPicker value={values.location} onChange={(loc) => setField("location", loc)} />
          <span className={styles.hint} aria-live="polite">
            {ADDRESS_HINTS[addressSearch] ??
              (values.location
                ? `Pinned at ${values.location.lat.toFixed(4)}, ${values.location.lng.toFixed(4)}`
                : "Type an address or tap the map to drop a pin.")}
          </span>
        </div>

        {submitError && (
          <p className={styles.error} role="alert">
            {submitError}
          </p>
        )}
      </form>
    </Modal>
  );
}
