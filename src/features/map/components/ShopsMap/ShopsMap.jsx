"use client";

import "leaflet/dist/leaflet.css";
import { useEffect } from "react";
import L from "leaflet";
import { MapContainer, Marker, Popup, TileLayer, useMap } from "react-leaflet";
import { SHOP_ZOOM, TILE_ATTRIBUTION, TILE_URL, WORLD_CENTER, WORLD_ZOOM } from "../../utils/mapConfig";
import { createPinIcon } from "../../utils/markerIcon";
import { useEffectsActive } from "../../hooks/useEffectsActive";
import styles from "./ShopsMap.module.scss";

function FitToPins({ pins }) {
  const map = useMap();
  const key = pins.map((pin) => pin.shop.id).join(",");

  useEffect(() => {
    if (!pins.length) return;
    if (pins.length === 1) {
      map.setView([pins[0].shop.lat, pins[0].shop.lng], SHOP_ZOOM);
      return;
    }
    const bounds = L.latLngBounds(pins.map((pin) => [pin.shop.lat, pin.shop.lng]));
    map.fitBounds(bounds, { padding: [48, 48], maxZoom: SHOP_ZOOM });
    // Refit only when the set of shops changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [map, key]);

  return null;
}

function FlyToSelected({ pins, selectedId }) {
  const map = useMap();
  useEffect(() => {
    const pin = pins.find((item) => item.shop.id === selectedId);
    if (pin) map.flyTo([pin.shop.lat, pin.shop.lng], SHOP_ZOOM, { duration: 0.8 });
  }, [map, pins, selectedId]);
  return null;
}

// Leaflet needs a size recalculation when its container resizes (rotation, sidebars).
function ResizeWatcher() {
  const map = useMap();
  useEffect(() => {
    const observer = new ResizeObserver(() => map.invalidateSize());
    observer.observe(map.getContainer());
    return () => observer.disconnect();
  }, [map]);
  return null;
}

export default function ShopsMap({ pins, selectedId, onSelect }) {
  const active = useEffectsActive();
  if (!active) return <div className={styles.map} />;

  return (
    <MapContainer center={WORLD_CENTER} zoom={WORLD_ZOOM} className={styles.map} zoomControl={false}>
      <TileLayer url={TILE_URL} attribution={TILE_ATTRIBUTION} />
      <FitToPins pins={pins} />
      <FlyToSelected pins={pins} selectedId={selectedId} />
      <ResizeWatcher />
      {pins.map(({ shop, progress }) => (
        <Marker
          key={shop.id}
          position={[shop.lat, shop.lng]}
          icon={createPinIcon({
            label: progress.isReady ? "FREE" : `${progress.filled}/${progress.required}`,
            ready: progress.isReady,
            selected: shop.id === selectedId,
          })}
          eventHandlers={{ click: () => onSelect(shop.id) }}
        >
          <Popup>
            <strong>{shop.name}</strong>
            <br />
            {progress.isReady
              ? "Free coffee waiting!"
              : `${progress.filled}/${progress.required} cups · ${progress.remaining} to go`}
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}
