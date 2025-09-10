import { useMap } from "@indoorequal/vue-maplibre-gl";
import { LngLatBounds } from "maplibre-gl";

export const useWatchSelectedLocation = () => {
  const mapStore = useMyMapStore();
  const { selectPoint, hoverPoint, hoverPointLog, selectPointLog } =
    storeToRefs(mapStore);
  const map = useMap();

  onMounted(() => {
    mapStore.init();
  });

  watch(hoverPoint, async (newValue) => {
    if (!newValue) {
      if (selectPoint.value) {
        map.map?.flyTo({
          center: [selectPoint.value.long, selectPoint.value.lat],
          zoom: 8,
          essential: false,
        });
        return;
      }

      let boundPoint = new LngLatBounds();
      boundPoint.extend([102.14441, 8.179066]); // góc dưới bên trái
      boundPoint.extend([109.464638, 23.392938]); // góc trên bên phải

      map.map?.fitBounds(boundPoint, {
        padding: 40,
        zoom: 5,
      });
    } else {
      map.map?.flyTo({
        center: [newValue.long, newValue.lat],
        zoom: 8,
        essential: false,
      });
    }
  });

  watch(hoverPointLog, async (newValue) => {
    if (!newValue) {
      if (selectPointLog.value) {
        map.map?.flyTo({
          center: [selectPointLog.value.long, selectPointLog.value.lat],
          zoom: 12,
          essential: false,
        });
        return;
      }

      let boundPoint = new LngLatBounds();
      boundPoint.extend([102.14441, 8.179066]); // góc dưới bên trái
      boundPoint.extend([109.464638, 23.392938]); // góc trên bên phải

      map.map?.fitBounds(boundPoint, {
        padding: 40,
        zoom: 5,
      });
    } else {
      map.map?.flyTo({
        center: [newValue.long, newValue.lat],
        zoom: 12,
        essential: false,
      });
    }
  });
};
