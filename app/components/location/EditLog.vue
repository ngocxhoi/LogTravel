<template>
  <div class="size-fit p-4">
    <h2 class="text-2xl mb-4">Edit Location Logs</h2>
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
          label="Update"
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

const logs = defineModel<LocationLogSelectType[]>("logs", {
  default: [],
});

const df = new DateFormatter("en-US", {
  dateStyle: "medium",
});

const route = useRoute();
const router = useRouter();
const toast = useToast();
const { $csrfFetch } = useNuxtApp();
const { coordinatesAddLog, selectPointLog } = storeToRefs(useMyMapStore());

const state = reactive<Partial<SchemaLocationLog>>({
  name: selectPointLog.value?.name,
  description: selectPointLog.value?.description,
  long: selectPointLog.value?.long,
  lat: selectPointLog.value?.lat,
  startedAt: undefined,
  endedAt: undefined,
});

const modelValueStartedAt = shallowRef(
  selectPointLog.value
    ? new CalendarDate(
        new Date(selectPointLog.value.startedAt).getFullYear(),
        new Date(selectPointLog.value.startedAt).getMonth() + 1,
        new Date(selectPointLog.value.startedAt).getDate()
      )
    : new CalendarDate(
        new Date().getFullYear(),
        new Date().getMonth() + 1,
        new Date().getDate()
      )
);
const modelValueEndAt = shallowRef(
  selectPointLog.value
    ? new CalendarDate(
        new Date(selectPointLog.value.endedAt).getFullYear(),
        new Date(selectPointLog.value.endedAt).getMonth() + 1,
        new Date(selectPointLog.value.endedAt).getDate()
      )
    : new CalendarDate(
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

  const data = formatNumber(coordinatesAddLog.value);
  state.lat = data[1];
  state.long = data[0];

  state.startedAt = modelValueStartedAt.value.toDate(getLocalTimeZone());
  state.endedAt = modelValueEndAt.value.toDate(getLocalTimeZone());

  try {
    buttonLoading.value = true;
    const data = await $csrfFetch(
      `/api/location_log/${selectPointLog.value?.id}`,
      {
        method: "PUT",
        body: JSON.stringify(state),
      }
    );
    logs.value = logs.value.map((log) => {
      if (log.id === data.log?.id) {
        return data.log;
      }
      return log;
    });
    toast.add({
      title: "Log updated",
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

onMounted(() => {
  if (selectPointLog.value) {
    coordinatesAddLog.value = [
      selectPointLog.value.long,
      selectPointLog.value.lat,
    ];
  }
});
</script>
