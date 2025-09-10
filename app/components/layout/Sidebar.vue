<template>
  <div
    class="flex flex-col h-full rounded-r-md justify-between box-border px-4 shadow-[4px_4px_10px_-1px] shadow-[rgba(0,0,0,0.1)] dark:shadow-[rgba(255,255,255,0.3)]"
  >
    <UNavigationMenu
      orientation="vertical"
      :items="items"
      color="info"
      :collapsed="isCollapsed"
      popover
      tooltip
      class="data-[orientation=vertical]:w-full data-[collapsed=true]:[&_*]:mx-auto"
      :ui="{
        linkLeadingIcon: 'size-6 my-1',
        childLinkIcon: 'size-6',
        childList: 'max-h-96 overflow-y-auto no-scroll',
      }"
    >
      <template #collapsed="{ item }">
        <div class="w-full flex flex-col">
          <div
            class="w-full flex items-center"
            :class="[isCollapsed ? 'justify-center' : 'justify-end']"
          >
            <UButton
              icon="i-lucide-list-collapse"
              variant="solid"
              color="info"
              size="lg"
              @click="((isCollapsed = !isCollapsed), collapsed(isCollapsed))"
              class="cursor-pointer"
            />
          </div>
          <USeparator color="info" class="mt-4" />
        </div>
      </template>
    </UNavigationMenu>

    <div class="space-y-10 mb-5">
      <USeparator color="info" />
      <UButton icon="lucide:log-out" variant="subtle" color="error" block>
        <span v-if="!isCollapsed">Logout</span>
      </UButton>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { NavigationMenuItem } from "@nuxt/ui";

defineProps<{
  collapsed: (isCollapsed: boolean) => void;
}>();

const stateStore = useMyStateStore();
const mapStore = useMyMapStore();
const { hoverPoint, selectPoint } = storeToRefs(mapStore);
const route = useRoute();
const router = useRouter();

const isCollapsed = ref(false);
const items = computed<NavigationMenuItem[][]>(() => [
  [
    {
      slot: "collapsed",
      tooltip: false,
      disabled: true,
    },
    ...(route.path.startsWith("/location")
      ? [
          {
            label: "Back to Locations",
            icon: "i-lucide-arrow-left",
            to: { path: "/dashboard" },
          },
          {
            label: mapStore.selectPoint?.name || "Loading...",
            icon: "i-lucide-map",
          },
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
        ]
      : [
          {
            label: "Locations",
            icon: "i-lucide-map",
            to: { path: "/dashboard" },
          },
          {
            label: "Add Location",
            icon: "i-lucide-circle-plus",
            to: { path: "/dashboard/add" },
          },
        ]),
  ],
  [
    {
      label: "Saved Location",
      icon: stateStore.sidebarLoading
        ? "line-md:loading-twotone-loop"
        : "i-lucide-map-pin",
      open: true,
      children: stateStore.sidebarLoading
        ? []
        : [
            {
              label: "Add New Location",
              icon: "i-lucide-circle-plus",
              disabled: route.path == "/dashboard/add",
              to: { path: "/dashboard/add" },
            },
            ...stateStore.locations.map((item) => {
              return {
                label: item.name,
                icon: "i-lucide-map-pin",
                to: { path: "/location/" + item.slug },
                onmouseenter: () => (hoverPoint.value = item),
                onmouseleave: () => (hoverPoint.value = selectPoint.value),
              };
            }),
          ],
    },
  ],
  [
    {
      label: "GitHub",
      icon: "i-simple-icons-github",
      badge: "Give me a star",
      to: "https://github.com/ngocxhoi",
      target: "_blank",
    },
    {
      label: "Help",
      icon: "i-lucide-circle-help",
      disabled: true,
    },
  ],
]);
</script>
