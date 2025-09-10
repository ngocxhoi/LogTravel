import type { LngLatLike } from "maplibre-gl";
import { defineStore } from "pinia";
import type { LocationSelectType } from "~~/lib/drizzle/db/location";
import type { LocationLogSelectType } from "~~/lib/drizzle/db/location-log";

export const useMyMapStore = defineStore("map-store", () => {
  const selectPoint = ref<LocationSelectType | undefined>(undefined);
  const hoverPoint = ref<LocationSelectType | undefined>(undefined);
  const selectPointLog = ref<LocationLogSelectType | undefined>(undefined);
  const hoverPointLog = ref<LocationLogSelectType | undefined>(undefined);
  const center = ref<LngLatLike>([106.1946, 21.2731]);
  const coordinates = ref<LngLatLike>([106.1946, 21.2731]);
  const coordinatesAddLog = ref<LngLatLike>([106.1946, 21.2731]);

  async function init() {
    const { useMap } = await import("@indoorequal/vue-maplibre-gl");
    const { LngLatBounds } = await import("maplibre-gl");

    const map = useMap();
    map.map?.doubleClickZoom.disable();

    let boundPoint = new LngLatBounds();
    boundPoint.extend([102.14441, 8.179066]); // góc dưới bên trái
    boundPoint.extend([109.464638, 23.392938]); // góc trên bên phải

    map.map?.fitBounds(boundPoint, {
      padding: 40,
      zoom: 5,
    });
  }

  function setSelectedPoint(point: LocationSelectType | undefined) {
    selectPoint.value = point;
    if (point) {
      coordinatesAddLog.value = [point.long, point.lat];
    }
  }
  function setSelectedPointLog(point: LocationLogSelectType | undefined) {
    selectPointLog.value = point;
    if (point) {
      coordinatesAddLog.value = [point.long, point.lat];
    }
  }

  async function flyToLocation(long: number, lat: number, zoom = 10) {
    const { useMap } = await import("@indoorequal/vue-maplibre-gl");
    const map = useMap();
    map.map?.flyTo({
      // @ts-ignore
      center: [long, lat],
      zoom,
      duration: 2000,
    });
  }

  return {
    center,
    selectPoint,
    hoverPoint,
    selectPointLog,
    hoverPointLog,
    coordinates,
    coordinatesAddLog,
    init,
    setSelectedPoint,
    setSelectedPointLog,
    flyToLocation,
  };
});
