<template>
  <div class="h-screen max-h-screen max-w-screen flex flex-col">
    <LayoutNavbar />
    <div class="flex flex-grow px-6 py-2 h-full">
      <div
        class="h-full bg-main-bg dark:bg-dark-main-bg transition-all"
        :class="[collapsed ? 'w-20' : 'w-80']"
      >
        <LayoutSidebar :collapsed="collapsedFunc" />
      </div>
      <div
        class="pl-8 py-4 w-full max-h-[calc(100vh-5rem)] flex overflow-hidden transition-all"
        :class="[
          isFlexRow ? 'flex-row' : 'flex-col',
          collapsed ? 'w-[calc(100vw-5rem)]' : 'w-[calc(100vw-20rem)]',
        ]"
      >
        <slot />
        <ClientOnly>
          <DashboardMapBox />
          <template #fallback>
            <div class="flex items-center justify-center h-full">
              <p class="text-gray-500">Loading map...</p>
            </div>
          </template>
        </ClientOnly>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
const route = useRoute();

const collapsed = ref(false);
const isFlexRow = computed(() => {
  if (route.path == "/dashboard/add") return true;
  return route.query.add_log || route.query.edit || route.query.edit_log;
});

function collapsedFunc(isCollapsed: boolean) {
  collapsed.value = isCollapsed;
}
</script>
