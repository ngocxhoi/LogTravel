<template>
  <ClientOnly>
    <div
      class="absolute size-full inset-0 flex items-center justify-center z-50 bg-transparent backdrop-blur-lg"
      :class="classString"
    >
      <div className="loader">
        <span></span>
        <span></span>
        <span></span>
        <span></span>
        <span></span>
        <span></span>
      </div>
    </div>
  </ClientOnly>
</template>

<script lang="ts" setup>
const { forceLoading = false } = defineProps<{
  classString?: string;
  forceLoading?: boolean;
}>();
</script>
