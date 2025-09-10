<template>
  <div class="w-full mb-4 min-h-1/3">
    <h2 class="text-2xl">Locations</h2>
    <div class="w-full p-1 flex overflow-x-auto gap-4 mt-4">
      <template v-if="stateStore.locations && stateStore.locations.length > 0">
        <NuxtLink
          v-for="item in stateStore.locations"
          :key="item.id"
          :to="{ path: '/location/' + item.slug }"
        >
          <DashboardCard :item="item" />
        </NuxtLink>
      </template>
      <p v-else class="text-sm text-yellow-600 bg-yellow-50 rounded px-3 py-2">
        No locations available! You can add one now.
      </p>
      <template v-if="stateStore.isLoading">
        <USkeleton v-for="item in 6" class="h-32 w-56 shrink-0" />
      </template>
    </div>
  </div>
</template>

<script setup lang="ts">
useSeoMeta({
  title: "Dashboard",
});

const stateStore = useMyStateStore();
const mapStore = useMyMapStore();
</script>
