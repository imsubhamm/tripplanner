"use client";

import { useLayoutEffect, useState } from "react";
import { MapContainer, type MapContainerProps } from "react-leaflet";

export function LeafletMapContainer({ children, className, ...options }: MapContainerProps) {
  const [visible, setVisible] = useState(true);

  // Cache Components hide routes with React Activity instead of unmounting them.
  // Leaflet tears the map down in effect cleanup, so the next show needs a fresh container.
  useLayoutEffect(() => {
    setVisible(true);
    return () => setVisible(false);
  }, []);

  if (!visible) {
    return <div className={className} aria-hidden />;
  }

  return (
    <MapContainer className={className} {...options}>
      {children}
    </MapContainer>
  );
}
