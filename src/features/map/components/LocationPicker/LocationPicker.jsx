"use client";

import "leaflet/dist/leaflet.css";
import { useEffect } from "react";
import { MapContainer, Marker, TileLayer, useMap, useMapEvents } from "react-leaflet";
import { SHOP_ZOOM, TILE_ATTRIBUTION, TILE_URL, WORLD_CENTER, WORLD_ZOOM } from "../../utils/mapConfig";
import { createPinIcon } from "../../utils/markerIcon";
import { useEffectsActive } from "../../hooks/useEffectsActive";
import styles from "./LocationPicker.module.scss";

const pinIcon = createPinIcon({ label: "☕" });

function ClickToPick({ onChange }) {
  useMapEvents({
    click(event) {
      onChange({ lat: event.latlng.lat, lng: event.latlng.lng });
    },
  });
  return null;
}

function FollowValue({ value }) {
  const map = useMap();
  useEffect(() => {
    if (value) map.setView([value.lat, value.lng], Math.max(map.getZoom(), SHOP_ZOOM - 1));
  }, [map, value]);
  return null;
}

export default function LocationPicker({ value, onChange }) {
  const active = useEffectsActive();
  const center = value ? [value.lat, value.lng] : WORLD_CENTER;

  return (
    <div className={styles.wrap}>
      {active && (
        <MapContainer
          center={center}
          zoom={value ? SHOP_ZOOM - 1 : WORLD_ZOOM}
          className={styles.map}
          scrollWheelZoom={false}
        >
          <TileLayer url={TILE_URL} attribution={TILE_ATTRIBUTION} />
          <ClickToPick onChange={onChange} />
          <FollowValue value={value} />
          {value && <Marker position={[value.lat, value.lng]} icon={pinIcon} />}
        </MapContainer>
      )}
    </div>
  );
}
