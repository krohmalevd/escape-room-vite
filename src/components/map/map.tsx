import { useEffect, useRef } from 'react';
import {
  Map as LeafletMap,
  Marker,
  TileLayer,
  layerGroup,
} from 'leaflet';
import { MapPoint } from '../../types/map';
import {
  MAP_ZOOM,
  TILE_LAYER_URL,
  TILE_LAYER_ATTRIBUTION,
  DEFAULT_ICON,
  ACTIVE_ICON,
} from './const';
import 'leaflet/dist/leaflet.css';

type MapProps = {
  points: MapPoint[];
  selectedId?: string;
  onPointClick?: (id: string) => void;
};

function Map({
  points,
  selectedId,
  onPointClick,
}: MapProps): JSX.Element {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstance = useRef<LeafletMap | null>(null);

  useEffect(() => {
    if (!mapRef.current || points.length === 0) {
      return;
    }

    const map = new LeafletMap(mapRef.current, {
      center: points[0].coordinates,
      zoom: MAP_ZOOM,
    });

    const layer = new TileLayer(TILE_LAYER_URL, {
      attribution: TILE_LAYER_ATTRIBUTION,
    });

    map.addLayer(layer);

    if (points.length > 1) {
      map.fitBounds(
        points.map((point) => point.coordinates),
        { maxZoom: MAP_ZOOM },
      );
    }

    mapInstance.current = map;

    return () => {
      map.remove();
      mapInstance.current = null;
    };
  }, [points]);

  useEffect(() => {
    const map = mapInstance.current;

    if (!map) {
      return;
    }

    const markerLayer = layerGroup().addTo(map);

    points.forEach((point) => {
      const marker = new Marker(point.coordinates);

      marker
        .setIcon(
          point.id === selectedId
            ? ACTIVE_ICON
            : DEFAULT_ICON
        )
        .addTo(markerLayer);

      if (onPointClick) {
        marker.on('click', () => onPointClick(point.id));
      }
    });

    return () => {
      markerLayer.remove();
    };
  }, [points, selectedId, onPointClick]);

  return (
    <div className="map">
      <div className="map__container" ref={mapRef} />
    </div>
  );
}

export default Map;
