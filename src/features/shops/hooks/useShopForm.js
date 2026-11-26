"use client";

import { useEffect, useState } from "react";
import { geocodeAddress } from "@/features/map/utils/geocode";
import { MAX_CUPS, MIN_CUPS, toFormValues, toShopRow, validateShop } from "../utils/shopForm";
import { useDebouncedValue } from "./useDebouncedValue";

const ADDRESS_DEBOUNCE_MS = 800;
const MIN_ADDRESS_LENGTH = 4;

export function useShopForm({ shop, onSave }) {
  const [values, setValues] = useState(() => toFormValues(shop));
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [locating, setLocating] = useState(false);
  // Only geocode addresses the user typed, not the one loaded for editing.
  const [addressTyped, setAddressTyped] = useState(false);
  // Outcome of the last finished search: { query, status: found | notFound | error }.
  const [searchResult, setSearchResult] = useState(null);

  const setField = (field, value) => setValues((prev) => ({ ...prev, [field]: value }));

  const setAddress = (value) => {
    setAddressTyped(true);
    setField("address", value);
  };

  const debouncedAddress = useDebouncedValue(values.address.trim(), ADDRESS_DEBOUNCE_MS);
  const shouldSearch = addressTyped && debouncedAddress.length >= MIN_ADDRESS_LENGTH;

  useEffect(() => {
    if (!shouldSearch) return;
    const controller = new AbortController();
    const query = debouncedAddress;
    geocodeAddress(query, { signal: controller.signal })
      .then((location) => {
        if (location) setValues((prev) => ({ ...prev, location }));
        setSearchResult({ query, status: location ? "found" : "notFound" });
      })
      .catch((err) => {
        if (err.name !== "AbortError") setSearchResult({ query, status: "error" });
      });
    return () => controller.abort();
  }, [debouncedAddress, shouldSearch]);

  // idle | searching | found | notFound | error
  let addressSearch = "idle";
  if (shouldSearch) {
    addressSearch = searchResult?.query === debouncedAddress ? searchResult.status : "searching";
  }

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
    addressSearch,
    setField,
    setAddress,
    stepCups,
    locateMe,
    submit,
  };
}
