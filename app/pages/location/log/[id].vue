<template>
  <div class="min-h-1/3">
    <template v-if="!isLoading">
      <p
        class="text-xs text-second-text dark:text-dark-second-text truncate italic"
      >
        {{ mapStore.selectPointLog?.startedAt }} -
        {{ mapStore.selectPointLog?.endedAt }}
      </p>
      <div class="flex items-center justify-between">
        <h2 class="text-xl">{{ mapStore.selectPointLog?.name }}</h2>
        <UDropdownMenu
          :items="items"
          :content="{
            align: 'start',
            side: 'bottom',
            sideOffset: 8,
          }"
          :ui="{
            content: 'w-48',
          }"
        >
          <UButton
            icon="i-lucide-ellipsis-vertical"
            color="info"
            variant="outline"
            class="cursor-pointer"
          />
        </UDropdownMenu>
      </div>
      <p class="text-sm mb-2">{{ mapStore.selectPointLog?.description }}</p>
    </template>

    <template v-else>
      <USkeleton v-for="el in 5" class="h-4 w-80 my-2" />
    </template>
  </div>
</template>

<script lang="ts" setup>
import type { DropdownMenuItem } from "@nuxt/ui";
import type { LocationLogSelectType } from "~~/lib/drizzle/db/location-log";

const route = useRoute();
const router = useRouter();
const toast = useToast();
const mapStore = useMyMapStore();
const { location_logs } = storeToRefs(useMyStateStore());

const isLoading = ref(false);
const items = ref<DropdownMenuItem[]>([
  {
    label: "Edit Location",
    icon: "i-lucide-map-pin-pen",
    onSelect: () => {
      router.replace({
        path: route.path,
        query: { edit: "true" },
      });
    },
  },
  {
    label: "Add Location Log",
    icon: "i-lucide-circle-plus",
    onSelect: () => {
      router.replace({
        path: route.path,
        query: { add_log: "true" },
      });
    },
  },
  {
    label: "Delete Location",
    icon: "i-lucide-x-circle",
    color: "error",
  },
]);

onMounted(async () => {
  if (location_logs.value) {
    const selectedLog = location_logs.value.find(
      (el) => el.id == Number(route.params.id)
    );
    mapStore.setSelectedPointLog(selectedLog);

    mapStore.flyToLocation(selectedLog!.long, selectedLog!.lat, 12);
    return;
  }

  try {
    isLoading.value = true;
    const data = await $fetch<LocationLogSelectType[]>(
      "/api/location_log/" + route.params.id
    );

    location_logs.value = data;
    const selectedLog = data.find((el) => el.id == Number(route.params.id));
    mapStore.setSelectedPointLog(selectedLog);
    toast.add({
      title: "Success fetch location log",
      color: "success",
      icon: "i-lucide-circle-check",
    });
    if (!selectedLog) return;
    mapStore.flyToLocation(selectedLog.long, selectedLog.lat, 12);
  } catch (error) {
    console.error(error);
    toast.add({
      title: "Error",
      description: "Something went wrong",
      color: "error",
      icon: "i-lucide-circle-alert",
    });
  } finally {
    isLoading.value = false;
  }
});
</script>
