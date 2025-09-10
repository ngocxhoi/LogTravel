<template>
  <nav
    class="h-20 w-full mx-auto px-6 flex items-center justify-between shadow-md dark:shadow-gray-600 transition-all"
    :class="{ container: isLandingPage }"
  >
    <div class="flex items-center gap-2">
      <AppLogo />
    </div>
    <div class="hidden md:flex items-center gap-6">
      <UNavigationMenu
        color="info"
        :items="itemsNav"
        class="w-full justify-between"
      />

      <ThemeToggle />

      <UDropdownMenu
        v-if="user"
        :items="items"
        :content="{
          align: 'end',
          side: 'bottom',
        }"
        :ui="{ content: 'w-48' }"
      >
        <UAvatar :src="user.image || ''" :alt="user?.name" size="xl" />
        <template #avatar>
          <div class="w-full flex flex-col items-start opacity-50 select-none">
            <p>{{ user.name }}</p>
            <p class="text-wrap text-left">{{ user.email }}</p>
          </div>
        </template>
      </UDropdownMenu>
      <UButton
        v-else
        size="xl"
        variant="subtle"
        color="neutral"
        label="Bắt đầu khám phá"
        @click="navigateTo('/auth')"
      />
    </div>
  </nav>
</template>

<script lang="ts" setup>
import type { DropdownMenuItem } from "@nuxt/ui";
import type { NavigationMenuItem } from "@nuxt/ui";

const { isLandingPage = false } = defineProps<{
  isLandingPage?: boolean;
}>();

const route = useRoute();
const { signOut } = useMyAuthStore();
const authStore = useMyAuthStore();
const stateStore = useMyStateStore();
const user = computed(() => authStore.session?.user);

const itemsNav = ref<NavigationMenuItem[][]>([
  [
    {
      label: "Home",
      icon: "i-lucide-house",
      to: "/",
    },
    {
      label: "Location",
      icon: stateStore.sidebarLoading
        ? "line-md:loading-twotone-loop"
        : "i-lucide-map-pin",
      to: "/dashboard",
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
              };
            }),
          ],
    },
  ],
  [
    {
      label: "Contact",
      icon: "i-simple-icons-github",
      badge: "0.8k",
      to: "https://github.com/nuxt/ui",
      target: "_blank",
    },
    {
      label: "Help",
      icon: "i-lucide-circle-help",
      disabled: true,
    },
  ],
]);
const items = ref<DropdownMenuItem[][]>([
  [
    {
      slot: "avatar",
    },
  ],
  [
    {
      label: "Profile",
      icon: "i-lucide-user",
    },
    {
      label: "Billing",
      icon: "i-lucide-credit-card",
    },
    {
      label: "Settings",
      icon: "i-lucide-cog",
    },
  ],
  [
    {
      label: "Logout",
      color: "error",
      icon: "i-lucide-log-out",
      async onSelect() {
        await signOut();
        await navigateTo("/");
      },
    },
  ],
]);
</script>
