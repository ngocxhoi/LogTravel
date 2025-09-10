<template>
  <div
    class="min-h-1/3"
    :class="(route.query.edit || route.query.add_log) && 'pr-4'"
  >
    <template v-if="status == 'pending'">
      <USkeleton class="h-4 w-80 my-2" v-for="el in 5" />
    </template>

    <template v-else-if="location && has_form">
      <div class="flex items-center justify-between">
        <h2 class="text-xl">{{ location.name }}</h2>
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
      <p class="text-sm mb-2">{{ location.description }}</p>

      <div class="w-full p-1 flex overflow-x-auto gap-4 mt-4">
        <template v-if="location_logs && location_logs.length > 0">
          <NuxtLink v-for="item in location_logs" :key="item.id">
            <DashboardCard :item_log="item" />
          </NuxtLink>
        </template>
        <p
          v-else
          class="text-sm text-yellow-600 bg-yellow-50 rounded px-3 py-2"
        >
          No logs available! You can add one now.
        </p>
      </div>
    </template>

    <LocationEdit
      :location="locationEdit"
      :location_logs="location_logs"
      v-else-if="route.query.edit"
    />

    <LocationAddLogs
      v-else-if="route.query.add_log"
      :location_id="location?.id"
      v-model:logs="location_logs"
    />

    <LocationEditLog
      v-else-if="route.query.edit_log"
      v-model:logs="location_logs"
    />
  </div>
</template>

<script lang="ts" setup>
import type { DropdownMenuItem } from "@nuxt/ui";
import type { LocationSelectType } from "~~/lib/drizzle/db/location";
import type { LocationLogSelectType } from "~~/lib/drizzle/db/location-log";
type LocationResponseType = {
  location: LocationSelectType;
  location_log: LocationLogSelectType[] | null;
};

const route = useRoute();
const router = useRouter();
const toast = useToast();
const mapStore = useMyMapStore();
const { location_logs } = storeToRefs(useMyStateStore());
const { flyToLocation, setSelectedPoint } = mapStore;
const { $csrfFetch } = useNuxtApp();

const locationEdit = ref<Partial<LocationSelectType>>({});
const location = ref<LocationSelectType | null>(null);
const deleteLoading = ref(false);

const has_form = computed(() => {
  return !route.query.edit && !route.query.add_log && !route.query.edit_log;
});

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
    icon: "i-lucide-circle-x",
    color: "error",
    onSelect: () => handleDeleteLocation(location.value?.id),
  },
]);

async function handleDeleteLocation(id?: number) {
  if (!id) {
    toast.add({
      title: "Location ID is missing",
      color: "error",
      icon: "lucide:alert-circle",
    });
    return;
  }
  if (
    !confirm(
      "Are you sure you want to delete this location? This action cannot be undone."
    )
  )
    return;

  try {
    deleteLoading.value = true;
    await $csrfFetch(`/api/locations/${id}/delete`, {
      method: "DELETE",
    });
    toast.add({
      title: "Location deleted",
      color: "success",
    });
    await refreshNuxtData("all_locations");
    setSelectedPoint(undefined);
    await navigateTo("/dashboard");
  } catch (error) {
    console.error(error);
    toast.add({
      title: "Error deleting location",
      color: "error",
      icon: "lucide:alert-circle",
    });
  } finally {
    deleteLoading.value = false;
  }
}

const { data, status } = await useLazyFetch<LocationResponseType>(
  `/api/locations/${route.params.slug}`,
  {
    key: `location-${route.params.slug}`,
  }
);

watch(data, async (newVal) => {
  if (newVal) {
    location.value = newVal.location;
    locationEdit.value = newVal.location || {};
    location_logs.value = newVal.location_log || [];

    setSelectedPoint(newVal.location);
    await flyToLocation(newVal.location.long, newVal.location.lat);
  }
});

onUnmounted(() => {
  mapStore.setSelectedPoint(undefined);
});
</script>
