<template>
  <UCard
    v-if="item"
    class="h-32 shrink-0 w-56 border-2 transition-colors"
    :class="[
      mapStore.selectPoint == item || mapStore.hoverPoint == item
        ? 'border-blue-400'
        : 'border-transparent',
    ]"
    @mouseenter="mapStore.hoverPoint = item"
    @mouseleave="mapStore.hoverPoint = undefined"
    @click="
      if (mapStore.selectPoint == item) {
        mapStore.setSelectedPoint(undefined);
      } else {
        mapStore.setSelectedPoint(item);
      }
    "
  >
    <h2 class="text-lg">{{ item.name }}</h2>
    <p class="text-second-text dark:text-dark-second-text truncate">
      {{ item.description }}
    </p>
  </UCard>

  <UCard
    v-if="item_log"
    class="h-32 shrink-0 w-56 border-2 transition-colors"
    :class="[
      mapStore.selectPointLog == item_log || mapStore.hoverPointLog == item_log
        ? 'border-blue-400'
        : 'border-transparent',
    ]"
    @mouseenter="mapStore.hoverPointLog = item_log"
    @mouseleave="mapStore.hoverPointLog = mapStore.selectPointLog || undefined"
    @click="
      if (mapStore.selectPointLog == item_log) {
        mapStore.setSelectedPointLog(undefined);
      } else {
        mapStore.setSelectedPointLog(item_log);
      }
    "
  >
    <div class="flex items-center justify-between">
      <p
        class="text-xs text-second-text dark:text-dark-second-text truncate italic"
      >
        {{ item_log.startedAt }} - {{ item_log.endedAt }}
      </p>
      <UDropdownMenu
        :items="items"
        :content="{
          align: 'end',
          side: 'bottom',
          sideOffset: 8,
        }"
        :ui="{
          content: 'w-48',
        }"
        v-if="mapStore.selectPointLog == item_log"
      >
        <UButton
          icon="i-lucide-ellipsis-vertical"
          variant="ghost"
          size="xs"
          class="cursor-pointer"
          @click.stop=""
        />
      </UDropdownMenu>
    </div>
    <h2 class="text-lg">{{ item_log.name }}</h2>
    <p class="text-second-text dark:text-dark-second-text truncate">
      {{ item_log.description }}
    </p>
  </UCard>
</template>

<script lang="ts" setup>
import type { DropdownMenuItem } from "@nuxt/ui";
import type { LocationSelectType } from "~~/lib/drizzle/db/location";
import type { LocationLogSelectType } from "~~/lib/drizzle/db/location-log";

const props = defineProps<{
  item?: LocationSelectType;
  item_log?: LocationLogSelectType;
}>();

const mapStore = useMyMapStore();
const { location_logs } = storeToRefs(useMyStateStore());
const route = useRoute();
const router = useRouter();
const toast = useToast();
const { $csrfFetch } = useNuxtApp();
const loadingDelete = ref(false);

const items = ref<DropdownMenuItem[]>([
  {
    label: "Details",
    icon: "i-lucide-map-pin",
    onSelect: () => navigateTo(`/location/log/${props.item_log?.id}`),
  },
  {
    label: "Edit Log",
    icon: "i-lucide-map-pin-pen",
    onSelect: () => {
      router.replace({
        path: route.path,
        query: {
          edit_log: "true",
          log: props.item_log?.id,
        },
      });
    },
  },
  {
    label: "Delete Log",
    icon: "i-lucide-trash-2",
    color: "error",
    onSelect: () => {
      handleDeleteLog(props.item_log?.id);
    },
  },
]);

async function handleDeleteLog(id?: number) {
  if (!id) {
    toast.add({
      title: "Log ID is missing",
      color: "error",
      icon: "lucide:alert-circle",
    });
    return;
  }
  if (
    !confirm(
      "Are you sure you want to delete this log? This action cannot be undone."
    )
  )
    return;

  try {
    loadingDelete.value = true;
    await $csrfFetch(`/api/location_log/${id}`, {
      method: "DELETE",
    });
    toast.add({
      title: "Log deleted",
      color: "success",
    });
    location_logs.value = location_logs.value.filter((loc) => loc.id !== id);
  } catch (error) {
    console.error(error);
  } finally {
    loadingDelete.value = false;
  }
  mapStore.setSelectedPointLog(undefined);
  mapStore.setSelectedPoint(undefined);
}
</script>
