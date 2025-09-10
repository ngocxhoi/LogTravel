import { defineStore } from "pinia";
import type { LocationSelectType } from "~~/lib/drizzle/db/location";
import type { LocationLogSelectType } from "~~/lib/drizzle/db/location-log";

export const useMyStateStore = defineStore("state-store", () => {
  const locations = ref<LocationSelectType[]>([]);
  const location_logs = ref<LocationLogSelectType[]>([]);
  const sidebarLoading = ref(false);
  const isLoginForm = ref(true);
  const openSidebar = ref(false);
  const isLoading = ref(true);

  return {
    locations,
    location_logs,
    sidebarLoading,
    isLoginForm,
    openSidebar,
    isLoading,
  };
});
