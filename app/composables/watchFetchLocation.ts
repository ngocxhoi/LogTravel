export const useWatchFetchLocation = () => {
  const { locations, isLoading } = storeToRefs(useMyStateStore());

  const { data, status } = useFetch("/api/locations/all", {
    key: "all_locations",
  });

  watch(data, (newData) => {
    if (!newData?.data) return (locations.value = []);
    locations.value = newData.data.map((item: any) => ({
      ...item,
      createdAt: new Date(item.createdAt),
      updatedAt: new Date(item.updatedAt),
    }));
  });

  watch(status, (newStatus) => {
    if (newStatus == "pending") return (isLoading.value = true);
    return (isLoading.value = false);
  });

  // try {
  //   isLoading.value = true;
  //   const data = await $fetch("/api/locations/all");
  //   if (!data.data) throw new Error("No data found");

  //   locations.value = data?.data.map((item: any) => ({
  //     ...item,
  //     createdAt: new Date(item.createdAt),
  //     updatedAt: new Date(item.updatedAt),
  //   }));
  // } catch (error) {
  //   console.error(error);
  // } finally {
  //   isLoading.value = false;
  // }
};
