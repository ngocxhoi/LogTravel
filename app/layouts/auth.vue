<template>
  <div class="min-h-screen w-full flex flex-1">
    <div
      class="relative h-full w-full lg:w-1/2 flex items-center justify-center md:p-4 bg-zinc-100 dark:bg-zinc-800"
    >
      <slot />
    </div>
    <div class="w-1/2 items-center justify-center md:p-4 hidden lg:flex">
      <div class="max-w-80">
        Lorem, ipsum dolor sit amet consectetur adipisicing elit. Ea quas
        perspiciatis, voluptates minima libero aliquid ipsum minus facilis ad
        dolore nobis culpa similique nostrum saepe sunt obcaecati placeat?
        Voluptas, ab.
      </div>
    </div>
  </div>
</template>

<script setup lang="ts"></script>

<style></style>
