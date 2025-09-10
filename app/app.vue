<template>
  <UApp>
    <NuxtLoadingIndicator />
    <NuxtLayout>
      <NuxtRouteAnnouncer />
      <NuxtPage />
    </NuxtLayout>

    <Loading preload v-if="loading || isLoading || forceLoading" />
  </UApp>
</template>

<script setup lang="ts">
const appConfig = useAppConfig();
useHead({
  titleTemplate: (titleChunk: string | undefined): any => {
    return titleChunk ? `${titleChunk} / ${appConfig.title}` : appConfig.title;
  },
});
const forceLoading = ref(true);
const { init } = useMyAuthStore();
const { isLoading } = storeToRefs(useMyStateStore());
const { loading } = storeToRefs(useMyAuthStore());

onMounted(async () => {
  await init();
  setTimeout(() => {
    forceLoading.value = false;
  }, 2000);
});
</script>
