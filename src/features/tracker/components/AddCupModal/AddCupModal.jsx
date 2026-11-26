"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import Button from "@/shared/components/Button/Button";
import Modal from "@/shared/components/Modal/Modal";
import { COFFEE_TYPES, getLastCoffeeType } from "../../utils/progress";
import styles from "./AddCupModal.module.scss";

export default function AddCupModal({ shop, busy, onClose, onAdd }) {
  const lastType = getLastCoffeeType(shop);
  const options = lastType && !COFFEE_TYPES.includes(lastType) ? [lastType, ...COFFEE_TYPES] : COFFEE_TYPES;
  const [selected, setSelected] = useState(lastType ?? COFFEE_TYPES[0]);
  const [custom, setCustom] = useState("");

  const coffeeType = custom.trim() || selected;

  const footer = (
    <>
      <Button variant="ghost" onClick={onClose} disabled={busy}>
        Cancel
      </Button>
      <Button icon={Plus} onClick={() => onAdd(shop, coffeeType)} disabled={busy || !coffeeType}>
        {busy ? "Adding…" : `Add ${coffeeType}`}
      </Button>
    </>
  );

  return (
    <Modal open title={`A cup at ${shop.name}`} onClose={onClose} footer={footer}>
      <p className={styles.lead}>What did you order?</p>
      <div className={styles.chips} role="radiogroup" aria-label="Coffee type">
        {options.map((type) => {
          const active = !custom.trim() && selected === type;
          return (
            <button
              key={type}
              type="button"
              role="radio"
              aria-checked={active}
              className={`${styles.chip} ${active ? styles.active : ""}`}
              onClick={() => {
                setSelected(type);
                setCustom("");
              }}
            >
              {type}
            </button>
          );
        })}
      </div>
      <label className={styles.custom}>
        <span>Something else?</span>
        <input
          type="text"
          maxLength={40}
          placeholder="e.g. Oat cortado"
          value={custom}
          onChange={(event) => setCustom(event.target.value)}
        />
      </label>
    </Modal>
  );
}
