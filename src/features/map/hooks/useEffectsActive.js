"use client";

import { useEffect, useState } from "react";

/**
 * True only while this component's effects are connected.
 *
 * Cache Components keeps visited routes alive inside React <Activity>. Hiding a
 * route runs effect cleanups, so react-leaflet's MapContainer calls map.remove(),
 * but on reveal React re-shows the same instance with the dead map and Leaflet
 * crashes ("appendChild" of undefined / "Map container is being reused").
 * Gate the MapContainer on this flag so every reveal mounts a fresh map.
 */
export function useEffectsActive() {
  const [active, setActive] = useState(false);

  useEffect(() => {
    // Intentional: the flag must flip exactly when effects (re)connect.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setActive(true);
    return () => setActive(false);
  }, []);

  return active;
}
