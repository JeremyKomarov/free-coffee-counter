"use client";

import { useState } from "react";
import { MAX_CUPS, MIN_CUPS, toFormValues, toShopRow, validateShop } from "../utils/shopForm";

export function useShopForm({ shop, onSave }) {
  const [values, setValues] = useState(() => toFormValues(shop));
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [locating, setLocating] = useState(false);

  const setField = (field, value) => setValues((prev) => ({ ...prev, [field]: value }));

  const stepCups = (delta) =>
    setValues((prev) => {
      const next = Math.min(MAX_CUPS, Math.max(MIN_CUPS, Number(prev.cupsRequired || 0) + delta));
      return { ...prev, cupsRequired: next };
    });

  function locateMe() {
    if (!navigator.geolocation) {
      setSubmitError("Location is not available in this browser.");
      return;
    }
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        setField("location", { lat: coords.latitude, lng: coords.longitude });
        setLocating(false);
      },
      () => {
        setSubmitError("Could not get your location. Tap the map instead.");
        setLocating(false);
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  }

  async function submit(event) {
    event?.preventDefault();
    const nextErrors = validateShop(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;
    setSaving(true);
    setSubmitError("");
    try {
      await onSave(toShopRow(values));
    } catch (err) {
      setSubmitError(err.message || "Could not save the shop.");
      setSaving(false);
    }
  }

  return {
    values,
    errors,
    saving,
    submitError,
    locating,
    setField,
    stepCups,
    locateMe,
    submit,
  };
}
