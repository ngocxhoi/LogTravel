<template>
  <div class="size-fit p-4">
    <h2 class="text-2xl mb-4">Add Location</h2>
    <UForm
      :state="state"
      :schema="schemaLocation"
      @error="onError"
      @submit.prevent="onSubmit"
      class="space-y-4 w-80 md:w-96"
    >
      <UFormField required label="Name" name="name">
        <UInput
          v-model="state.name"
          size="lg"
          placeholder="eg: Ho Chi Minh"
          icon="i-lucide-map-pin"
          class="w-full [&>input]:bg-transparent"
        />
      </UFormField>
      <UFormField
        label="Slugs"
        name="slug"
        :error="false"
        hint="Enter for each slug tag"
        required
      >
        <UInputTags
          v-model="slugsArr"
          size="lg"
          placeholder="travel"
          icon="i-lucide-tag"
          class="w-full [&>input]:bg-transparent"
        />
      </UFormField>

      <UFormField label="Description" name="description">
        <UTextarea
          :rows="5"
          v-model="state.description"
          :autoresize="false"
          placeholder="Your description here..."
          size="lg"
          class="w-full [&>input]:bg-transparent"
        />
      </UFormField>

      <div>
        <ul class="text-sm list-inside list-disc">
          <li>
            Drag the
            <Icon name="lucide:map-pin" class="text-orange-300" /> marker to
            adjust the location
          </li>
          <li>Double click on the map to set a new location</li>
          <li>Use the search bar to find a specific location</li>
        </ul>
        <p class="text-second-text dark:text-dark-second-text text-xs">
          Current location: {{ formatNumber(coordinates) }}
        </p>
      </div>

      <div class="w-full flex gap-4 items-center justify-end">
        <UButton
          icon="lucide:arrow-left"
          color="neutral"
          variant="outline"
          size="lg"
          label="Cancel"
          @click="handleRouteBack()"
        />
        <UButton
          type="submit"
          icon="lucide:circle-plus"
          :loading="buttonLoading"
          :disabled="buttonLoading"
          color="info"
          size="lg"
          label="Submit"
        />
      </div>
    </UForm>

    <USeparator class="my-8" />

    <DashboardSearch />
  </div>
</template>

<script lang="ts" setup>
import type { FormErrorEvent, FormSubmitEvent } from "@nuxt/ui";
import type { LocationSelectType } from "~~/lib/drizzle/db/location";
import { type SchemaLocation, schemaLocation } from "~~/lib/zod";

useSeoMeta({
  title: "Add",
});

const state = reactive<Partial<SchemaLocation>>({
  name: undefined,
  description: "",
  slug: "",
  lat: 0,
  long: 0,
});

const toast = useToast();
const { $csrfFetch } = useNuxtApp();
const { coordinates } = storeToRefs(useMyMapStore());
const { locations } = storeToRefs(useMyStateStore());

const slugsArr = ref<string[]>([]);
const error = ref();
const buttonLoading = ref(false);

async function onSubmit(event: FormSubmitEvent<SchemaLocation>) {
  state.slug = slugsArr.value.join("_");
  if (!state.slug) {
    toast.add({
      title: "Error",
      description: "Please enter at least one slug.",
      color: "error",
    });
    return;
  }
  if (!coordinates.value) return;

  const data = coordinates.value as [number, number];
  state.lat = data[1];
  state.long = data[0];

  try {
    buttonLoading.value = true;
    const res = await $csrfFetch<ApiResponse<LocationSelectType>>(
      "/api/locations",
      {
        method: "POST",
        body: event.data,
      }
    );

    if (res.data) {
      locations.value?.push(res.data);
    }

    // chỉ nên dùng với dữ liệu nhỏ để tránh lãng phí băng thông
    // await refreshNuxtData("all_locations");

    toast.add({
      title: "Success",
      description: "Location has been added.",
      color: "success",
    });

    await navigateTo(`/location/${res.data?.slug}`);
  } catch (error: any) {
    console.error(error);
    toast.add({
      title: error.statusMessage || "Error",
      description: error?.statusMessage || "Something went wrong.",
      color: "error",
    });
  } finally {
    buttonLoading.value = false;
  }
}

async function onError(event: FormErrorEvent) {
  error.value = event.errors;
}

function handleRouteBack() {
  if (error.value) {
    const confirm = window.confirm(
      "You have unsaved changes, are you sure you want to leave?"
    );
    if (confirm) {
      return true;
    } else {
      return false;
    }
  }
}
</script>
