<template>
  <MglMap
    :map-style="style"
    v-model:center="center"
    :zoom="8"
    class="transition-all h-1/2"
    @map:dblclick="handleDbClick($event)"
  >
    <MglNavigationControl />

    <DashboardMapMarker />

    <DashboardMapMarkerEdit />
  </MglMap>
</template>

<script setup lang="ts">
const colorMode = useColorMode();
const mapStore = useMyMapStore();
const { center, coordinates, coordinatesAddLog } = storeToRefs(mapStore);

const style = computed(() => {
  return colorMode.value == "dark" ? "/styles/dark.json" : "/styles/light.json";
});

useWatchSelectedLocation();
useWatchFetchLocation();

function handleDbClick(event: any) {
  coordinates.value = formatNumber(event.event.lngLat);
  coordinatesAddLog.value = formatNumber(event.event.lngLat);
}
</script>
