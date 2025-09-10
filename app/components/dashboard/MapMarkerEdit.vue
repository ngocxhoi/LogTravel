<template>
  <template v-if="route.path == '/dashboard/add'">
    <MglMarker
      v-model:coordinates="coordinates"
      :draggable="true"
      color="#cc0000"
    />
  </template>

  <template v-if="route.query.add_log == 'true'">
    <MglMarker
      v-model:coordinates="coordinatesAddLog"
      :draggable="true"
      color="#e4b033"
      class="z-[999]"
    />
  </template>

  <template v-if="route.query.edit_log == 'true'">
    <MglMarker
      v-model:coordinates="coordinatesAddLog"
      :draggable="true"
      color="#e4b033"
      class="z-[999]"
    />
  </template>
</template>

<script lang="ts" setup>
const route = useRoute();
const { coordinates, coordinatesAddLog } = storeToRefs(useMyMapStore());
</script>
