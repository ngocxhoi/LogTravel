<template>
  <div class="w-full">
    <div class="mb-4">Search Location</div>
    <div class="w-full flex items-center gap-1">
      <UInput
        icon="lucide:search"
        placeholder="Location..."
        color="info"
        class="w-full [&_input]:border-r-0"
        v-model="searchInput"
        @input="debouncedSearch"
      />
      <UButton label="Search" color="info" variant="outline" />
    </div>
    <div
      class="relative w-full flex flex-col items-center justify-center min-h-20 max-h-60 overflow-y-auto"
    >
      <Loading v-if="isSearching" class-string="scale-50" />
    </div>
  </div>
</template>

<script lang="ts" setup>
const isSearching = ref(false);
const searchInput = ref("");

const handleSearch = async () => {
  if (!searchInput.value) return;
  isSearching.value = true;
  try {
    await sleep(1000);
    console.log("Searching for:", searchInput.value);
  } catch (error) {
    console.error("Search error:", error);
  } finally {
    isSearching.value = false;
  }
};

const debouncedSearch = debounce(handleSearch, 500);
</script>
