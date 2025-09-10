<script setup lang="ts">
definePageMeta({
  layout: false,
});

const { session } = storeToRefs(useMyAuthStore());

const places = [
  { name: "Tháp Eiffel", location: "Paris, Pháp", visitors: "7M", rating: 4.8 },
  {
    name: "Tượng Nữ thần Tự do",
    location: "New York, Mỹ",
    visitors: "4.2M",
    rating: 4.7,
  },
  { name: "Machu Picchu", location: "Peru", visitors: "1.5M", rating: 4.9 },
  {
    name: "Nhà hát Opera Sydney",
    location: "Sydney, Úc",
    visitors: "8M",
    rating: 4.6,
  },
];
</script>

<template>
  <div class="min-h-screen bg-main-border dark:bg-dark-main-bg">
    <LayoutNavbar :is-landing-page="true" />

    <section class="container mx-auto px-6 py-20 text-center">
      <div class="max-w-4xl mx-auto">
        <UBadge
          color="neutral"
          variant="subtle"
          size="lg"
          label="🌟 Khám phá thế giới một cách thông minh"
        />

        <h1 class="text-5xl md:text-7xl font-bold mb-6 leading-tight">
          Khám phá{{ " " }}
          <div
            class="my-2 border border-black dark:border-white rounded transform -rotate-3 bg-blue-400 bg-clip-text text-transparent animate-pulse-glow"
          >
            địa điểm nổi tiếng
          </div>
          {{ " " }} trên toàn thế giới
        </h1>

        <p
          class="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed"
        >
          Tìm hiểu và khám phá những điểm đến tuyệt vời nhất hành tinh với bản
          đồ tương tác, thông tin chi tiết và trải nghiệm thực tế ảo.
        </p>

        <div class="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <UButton
            color="info"
            size="xl"
            label="Khám phá ngay"
            icon="lucide:map-pin"
            class="cursor-pointer"
            @click="session ? navigateTo('/dashboard') : navigateTo('/auth')"
          />
          <UButton
            color="neutral"
            variant="subtle"
            size="xl"
            label="Xem demo"
            icon="lucide:camera"
          />
        </div>

        <div class="relative">
          <NuxtImg
            src="https://media.istockphoto.com/id/1441109287/vector/world-map-map.jpg?s=1024x1024&w=is&k=20&c=C4Y9cXwO4n8rANr-BTg5Fi74b5kIIoN_Mhv_ww_Kla4="
            alt="Interactive World Map"
            class="w-full max-w-4xl mx-auto rounded-2xl shadow-hero border border-primary/10"
          />
          <div
            class="absolute inset-0 bg-gradient-to-t from-background/20 to-transparent rounded-2xl"
          ></div>
        </div>
      </div>
    </section>

    <section id="features" class="py-20 bg-muted/30">
      <div class="container mx-auto px-6">
        <div class="text-center mb-16">
          <h2 class="text-4xl font-bold mb-4">Tại sao chọn WorldExplorer?</h2>
          <p class="text-xl text-muted-foreground max-w-2xl mx-auto">
            Trải nghiệm khám phá thế giới hoàn toàn mới với công nghệ tiên tiến
            và giao diện thân thiện
          </p>
        </div>

        <div class="grid md:grid-cols-3 gap-8">
          <UCard
            class="bg-gradient-card backdrop-blur-sm border-primary/10 shadow-card hover:shadow-glow transition-smooth group"
          >
            <template #header>
              <div
                class="mx-auto mb-4 p-3 bg-primary/10 rounded-full w-fit group-hover:bg-primary/20 transition-colors"
              >
                <Icon name="lucide:map" size="32" />
              </div>
              <h2 class="text-xl text-center">Bản đồ tương tác</h2>
            </template>
            <p class="text-center text-base">
              Khám phá thế giới với bản đồ 3D tương tác, zoom vào từng địa điểm
              và xem thông tin chi tiết
            </p>
          </UCard>
          <UCard
            class="bg-gradient-card backdrop-blur-sm border-primary/10 shadow-card hover:shadow-glow transition-smooth group"
          >
            <template #header>
              <div
                class="mx-auto mb-4 p-3 bg-primary/10 rounded-full w-fit group-hover:bg-primary/20 transition-colors"
              >
                <Icon name="lucide:map" size="32" />
              </div>
              <h2 class="text-xl text-center">Bản đồ tương tác</h2>
            </template>
            <p class="text-center text-base">
              Khám phá thế giới với bản đồ 3D tương tác, zoom vào từng địa điểm
              và xem thông tin chi tiết
            </p>
          </UCard>
          <UCard
            class="bg-gradient-card backdrop-blur-sm border-primary/10 shadow-card hover:shadow-glow transition-smooth group"
          >
            <template #header>
              <div
                class="mx-auto mb-4 p-3 bg-primary/10 rounded-full w-fit group-hover:bg-primary/20 transition-colors"
              >
                <Icon name="lucide:map" size="32" />
              </div>
              <h2 class="text-xl text-center">Bản đồ tương tác</h2>
            </template>
            <p class="text-center text-base">
              Khám phá thế giới với bản đồ 3D tương tác, zoom vào từng địa điểm
              và xem thông tin chi tiết
            </p>
          </UCard>
        </div>
      </div>
    </section>

    <section id="destinations" class="py-20">
      <div class="container mx-auto px-6">
        <div class="text-center mb-16">
          <h2 class="text-4xl font-bold mb-4">Địa điểm phổ biến</h2>
          <p class="text-xl text-muted-foreground max-w-2xl mx-auto">
            Khám phá những điểm đến được yêu thích nhất bởi cộng đồng du lịch
            toàn cầu
          </p>
        </div>

        <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <UCard
            v-for="(destination, index) in places"
            :key="index"
            class="group cursor-pointer bg-card hover:bg-card/80 shadow-card hover:shadow-glow transition-smooth"
          >
            <template #header>
              <div
                class="aspect-video bg-gradient-ocean rounded-lg mb-3 relative overflow-hidden"
              >
                <div
                  class="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors"
                ></div>
                <div class="absolute top-2 right-2">
                  <UBadge class="bg-background/80 text-foreground">
                    <Icon
                      name="lucide:star"
                      class="size-3 mr-1 fill-accent text-accent"
                    />
                    {{ destination.rating }}
                  </UBadge>
                </div>
              </div>
              <h2 class="text-lg group-hover:text-primary transition-colors">
                {{ destination.name }}
              </h2>
              <p>{{ destination.location }}</p>
            </template>
            <div class="pt-0">
              <div
                class="flex items-center justify-between text-sm text-muted-foreground"
              >
                <span class="flex items-center gap-1">
                  <Icon name="lucide:eye" class="size-4" />
                  {{ destination.visitors }} lượt thăm
                </span>
              </div>
            </div>
          </UCard>
        </div>

        <div class="text-center">
          <UButton variant="subtle" color="neutral" size="lg">
            <Icon name="lucide:globe" class="mr-2 h-5 w-5" />
            Xem tất cả địa điểm
          </UButton>
        </div>
      </div>
    </section>

    <section class="py-20 bg-gradient-hero text-primary-foreground">
      <div class="container mx-auto px-6">
        <div class="grid md:grid-cols-4 gap-8 text-center">
          <div class="animate-float">
            <div class="text-4xl font-bold mb-2">500+</div>
            <div class="text-primary-foreground/80">Địa điểm nổi tiếng</div>
          </div>
          <div class="animate-float">
            <div class="text-4xl font-bold mb-2">50K+</div>
            <div class="text-primary-foreground/80">Người dùng hoạt động</div>
          </div>
          <div class="animate-float">
            <div class="text-4xl font-bold mb-2">200+</div>
            <div class="text-primary-foreground/80">
              Quốc gia & vùng lãnh thổ
            </div>
          </div>
          <div class="animate-float">
            <div class="text-4xl font-bold mb-2">4.9★</div>
            <div class="text-primary-foreground/80">Đánh giá trung bình</div>
          </div>
        </div>
      </div>
    </section>

    <section class="py-20">
      <div class="container mx-auto px-6 text-center">
        <div class="max-w-3xl mx-auto">
          <h2 class="text-4xl font-bold mb-6">
            Sẵn sàng bắt đầu cuộc phiêu lưu?
          </h2>
          <p class="text-xl text-muted-foreground mb-8">
            Tham gia cùng hàng nghìn người khám phá và trải nghiệm thế giới một
            cách hoàn toàn mới
          </p>
          <div class="flex flex-col sm:flex-row gap-4 justify-center">
            <UButton color="info" size="xl" class="animate-pulse-glow">
              <Icon name="lucide:arrow-right" class="mr-2 h-5 w-5" />
              Khám phá ngay - Miễn phí
            </UButton>
            <UButton variant="outline" size="xl"> Tìm hiểu thêm </UButton>
          </div>
        </div>
      </div>
    </section>

    <footer class="bg-muted py-4">
      <div class="container mx-auto px-6">
        <div class="flex flex-col md:flex-row items-center justify-between">
          <AppLogo />
          <div class="text-sm text-muted-foreground">
            © 2024 WorldExplorer. Khám phá thế giới một cách thông minh.
          </div>
        </div>
      </div>
    </footer>
  </div>
</template>
