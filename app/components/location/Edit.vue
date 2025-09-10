<template>
  <h2 class="text-xl mb-4">Edit Location</h2>
  <div class="w-80 md:w-96 p-1 flex overflow-x-auto gap-4 mt-4 no-scroll">
    <template v-if="location_logs && location_logs.length > 0">
      <NuxtLink v-for="item in location_logs" :key="item.id">
        <DashboardCard :item_log="item" />
      </NuxtLink>
    </template>
  </div>
  <UForm
    :state="location"
    :schema="schemaLocation"
    class="space-y-4 w-80 md:w-96"
    @submit="onSubmit"
  >
    <UFormField required label="Name" name="name">
      <UInput
        v-model="locationEdit.name"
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
        v-model="locationEdit.description"
        :autoresize="false"
        placeholder="Your description here..."
        size="lg"
        class="w-full [&>input]:bg-transparent"
      />
    </UFormField>

    <div class="w-full flex gap-4 items-center justify-end">
      <UButton
        icon="lucide:arrow-left"
        color="neutral"
        variant="outline"
        size="lg"
        label="Cancel"
      />
      <UButton
        type="submit"
        icon="lucide:circle-plus"
        :loading="buttonLoading"
        :disabled="buttonLoading"
        color="info"
        size="lg"
        label="Update"
      />
    </div>
  </UForm>
</template>

<script lang="ts" setup>
import type { FormSubmitEvent } from "@nuxt/ui";
import type { LocationSelectType } from "~~/lib/drizzle/db/location";
import type { LocationLogSelectType } from "~~/lib/drizzle/db/location-log";
import { schemaLocation, type SchemaLocation } from "~~/lib/zod";

const { location = {} } = defineProps<{
  location: Partial<LocationSelectType>;
  location_logs?: LocationLogSelectType[];
}>();

const { $csrfFetch } = useNuxtApp();
const toast = useToast();
const { locations } = storeToRefs(useMyStateStore());

const locationEdit = ref<Partial<LocationSelectType>>(location);
const slugsArr = ref<string[]>(location.slug?.split("_") || []);
const buttonLoading = ref(false);

const onSubmit = async (event: FormSubmitEvent<SchemaLocation>) => {
  buttonLoading.value = true;

  try {
    locationEdit.value.slug = slugsArr.value.join("_");
    // Submit the form
    const data = await $csrfFetch<{ location: LocationSelectType }>(
      `/api/locations/${location.id}/edit`,
      {
        method: "PUT",
        body: JSON.stringify(locationEdit.value),
      }
    );

    toast.add({
      title: "Success",
      description: "Location updated successfully.",
      color: "success",
    });

    // Update the location in the store
    const index = locations.value.findIndex((loc) => loc.id === location.id);
    if (index != -1) locations.value[index] = data.location;

    await navigateTo(`/location/${data.location.slug}`);
  } catch (error: any) {
    toast.add({
      title: error.code || "Error",
      description: error.message || "Something went wrong.",
      color: "error",
    });
  } finally {
    buttonLoading.value = false;
  }
};
</script>
