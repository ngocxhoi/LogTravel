<template>
  <div class="size-fit p-4">
    <h2 class="text-2xl mb-4">Add Location Logs</h2>
    <UForm
      :state="state"
      :schema="schemaLocationLog"
      @error="onError"
      @submit.prevent="onSubmit"
      class="space-y-4 w-80 md:w-96"
    >
      <UFormField required label="Name" name="name">
        <UInput
          v-model="state.name"
          size="lg"
          placeholder="eg: Festival, Trip to Paris..."
          icon="i-lucide-map-pin"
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

      <UFormField
        label="Started At"
        name="startedAt"
        :error="false"
        hint="Enter the start date"
        required
      >
        <UPopover>
          <UButton
            color="neutral"
            variant="outline"
            icon="i-lucide-calendar"
            class="w-full"
          >
            {{
              modelValueStartedAt
                ? df.format(modelValueStartedAt.toDate(getLocalTimeZone()))
                : "Select a date"
            }}
          </UButton>

          <template #content>
            <UCalendar v-model="modelValueStartedAt" class="p-2" />
          </template>
        </UPopover>
      </UFormField>

      <UFormField
        label="End At"
        name="endedAt"
        :error="false"
        hint="Enter the end date"
        required
      >
        <UPopover>
          <UButton
            color="neutral"
            variant="outline"
            icon="i-lucide-calendar"
            class="w-full"
          >
            {{
              modelValueEndAt
                ? df.format(modelValueEndAt.toDate(getLocalTimeZone()))
                : "Select a date"
            }}
          </UButton>

          <template #content>
            <UCalendar v-model="modelValueEndAt" class="p-2" />
          </template>
        </UPopover>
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
          Current location: {{ formatNumber(coordinatesAddLog) }}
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
          label="Add Log"
        />
      </div>
    </UForm>

    <USeparator class="my-8" />

    <DashboardSearch />
  </div>
</template>

<script lang="ts" setup>
import type { FormErrorEvent, FormSubmitEvent } from "@nuxt/ui";
import { type SchemaLocationLog, schemaLocationLog } from "~~/lib/zod";
import {
  CalendarDate,
  DateFormatter,
  getLocalTimeZone,
} from "@internationalized/date";
import type { LocationLogSelectType } from "~~/lib/drizzle/db/location-log";

useSeoMeta({
  title: "Add",
});
const props = defineProps<{
  location_id?: number;
}>();
const logs = defineModel<LocationLogSelectType[]>("logs", {
  default: [],
});

const df = new DateFormatter("en-US", {
  dateStyle: "medium",
});

const state = reactive<Partial<SchemaLocationLog>>({
  name: "",
  description: "",
  long: 0,
  lat: 0,
  startedAt: undefined,
  endedAt: undefined,
});

const route = useRoute();
const router = useRouter();
const toast = useToast();
const { $csrfFetch } = useNuxtApp();
const { coordinatesAddLog } = storeToRefs(useMyMapStore());

const modelValueStartedAt = shallowRef(
  new CalendarDate(
    new Date().getFullYear(),
    new Date().getMonth() + 1,
    new Date().getDate()
  )
);
const modelValueEndAt = shallowRef(
  new CalendarDate(
    new Date().getFullYear(),
    new Date().getMonth() + 1,
    new Date().getDate()
  )
);
const error = ref();
const buttonLoading = ref(false);

async function onSubmit(event: FormSubmitEvent<SchemaLocationLog>) {
  if (!coordinatesAddLog.value) {
    toast.add({
      title: "Coordinates are missing",
      color: "error",
      icon: "lucide:alert-circle",
    });
    return;
  }
  if (!props.location_id) {
    toast.add({
      title: "Location ID is missing",
      color: "error",
      icon: "lucide:alert-circle",
    });
    return;
  }

  const data = formatNumber(coordinatesAddLog.value);
  state.lat = data[1];
  state.long = data[0];

  state.startedAt = modelValueStartedAt.value.toDate(getLocalTimeZone());
  state.endedAt = modelValueEndAt.value.toDate(getLocalTimeZone());

  try {
    buttonLoading.value = true;
    const data = await $csrfFetch(
      `/api/location_log/${props.location_id}/add`,
      {
        method: "POST",
        body: JSON.stringify(state),
      }
    );
    logs.value?.push(data.log);
    toast.add({
      title: "Log added",
      color: "success",
      icon: "i-lucide-circle-check",
    });

    router.replace({
      path: route.path,
      query: {},
    });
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
