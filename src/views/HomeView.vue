<template>
  <div class="flex-1 flex flex-col relative overflow-y-auto overflow-x-hidden scrollbar-hide bg-[#f5edfa] min-h-screen">
    <!-- Right side organic blue wave background -->
    <div class="absolute top-0 right-0 w-[45%] md:w-[35%] h-full bg-[#004a8b] z-0" style="border-radius: 60% 0 0 40% / 30% 0 0 60%;"></div>
    
    <HeroSection />
    <BottomTrustBar />
    
    <!-- Keep the modals for the subscription flow just in case -->
    <SubscriptionModals />
    <StickyActionFooter />
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import HeroSection from '../components/home/HeroSection.vue'
import BottomTrustBar from '../components/home/BottomTrustBar.vue'
import StickyActionFooter from '../components/layout/StickyActionFooter.vue'
import SubscriptionModals from '../components/home/SubscriptionModals.vue'
import { useSubscriptionStore } from '../stores/subscription'
import { useThemeStore } from '../stores/theme'

const subscriptionStore = useSubscriptionStore()
const themeStore = useThemeStore()

onMounted(() => {
  // Any specific mounted logic for the new hero can go here.
})
</script>

<style scoped>
/* Scoped styles if needed */
</style>
