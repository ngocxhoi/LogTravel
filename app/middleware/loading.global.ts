export default defineNuxtRouteMiddleware(async (to, from) => {
  const stateStore = useMyStateStore();

  stateStore.isLoading = true;

  await sleep(1000);

  stateStore.isLoading = false;
});
