<template>
  <template
    v-if="
      stateStore.locations &&
      stateStore.locations.length > 0 &&
      !route.path.startsWith('/location')
    "
  >
    <MglMarker
      v-for="(location, index) in stateStore.locations"
      :key="index"
      :coordinates="[location.long, location.lat]"
    >
      <template #marker>
        <UPopover
          :content="{
            align: 'center',
            side: 'top',
            sideOffset: 8,
          }"
          mode="hover"
        >
          <Icon
            name="tabler:map-pin-filled"
            size="34"
            :class="[
              mapStore.selectPoint?.lat == location.lat &&
              mapStore.selectPoint?.long == location.long
                ? 'text-[#ff0000]'
                : 'text-[#00cc00]',
            ]"
          />

          <template #content>
            <UCard :title="location.name" class="w-64">
              <template #header>
                <div class="flex justify-between items-center">
                  <h3 class="text-lg font-medium">{{ location.name }}</h3>
                  <UButton
                    v-if="route.params.slug != location.slug"
                    label="View"
                    color="info"
                    size="sm"
                    @click="navigateTo('/location/' + location.slug)"
                    class="cursor-pointer"
                  />
                </div>
              </template>
              <NuxtImg
                src="https://4kwallpapers.com/images/walls/thumbs_3t/5658.jpg"
              />
            </UCard>
          </template>
        </UPopover>
      </template>
    </MglMarker>
  </template>

  <template v-else>
    <MglMarker
      v-for="(location_log, index) in stateStore.location_logs"
      :key="index"
      :coordinates="[location_log.long, location_log.lat]"
    >
      <template v-if="route.query.log != `${location_log.id}`" #marker>
        <UPopover
          :content="{
            align: 'center',
            side: 'top',
            sideOffset: 8,
          }"
          mode="hover"
        >
          <Icon
            name="tabler:map-pin-filled"
            size="34"
            :class="[
              mapStore.selectPointLog?.lat == location_log.lat &&
              mapStore.selectPointLog.long == location_log.long
                ? 'text-[#ff0000]'
                : 'text-[#00cc00]',
            ]"
          />

          <template #content>
            <UCard :title="location_log.name" class="w-64">
              <template #header>
                <div class="flex justify-between items-center">
                  <h3 class="text-lg font-medium">{{ location_log.name }}</h3>
                  <UButton
                    @click="navigateTo(`/location/log/${location_log.id}`)"
                    label="View"
                    color="info"
                    size="sm"
                  />
                </div>
              </template>
              <NuxtImg
                src="https://4kwallpapers.com/images/walls/thumbs_3t/5658.jpg"
              />
            </UCard>
          </template>
        </UPopover>
      </template>
    </MglMarker>
  </template>
</template>

<script lang="ts" setup>
const mapStore = useMyMapStore();
const stateStore = useMyStateStore();
const route = useRoute();
</script>
