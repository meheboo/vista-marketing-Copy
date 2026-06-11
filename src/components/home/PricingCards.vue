<script setup>
import { ref } from 'vue'
import { pricingPlans } from '../../data/pricingPlans'
import PricingCard from './PricingCard.vue'
import { useSubscriptionStore } from '../../stores/subscription'
import { useThemeStore } from '../../stores/theme'

const subscriptionStore = useSubscriptionStore()
const themeStore = useThemeStore()

// Default mobile carousel active index to the 14-month plan (index 2)
const activeIndex = ref(2)

const prevSlide = () => {
  if (activeIndex.value > 0) {
    activeIndex.value--
  } else {
    activeIndex.value = pricingPlans.length - 1
  }
}

const nextSlide = () => {
  if (activeIndex.value < pricingPlans.length - 1) {
    activeIndex.value++
  } else {
    activeIndex.value = 0
  }
}
</script>

<template>
  <div class="w-full">
    <!-- Desktop Layout: Simple Grid (visible on md+) -->
    <div class="hidden md:grid pricing-cards-grid grid-cols-3 gap-4 h-full overflow-visible">
      <PricingCard 
        v-for="(plan, index) in pricingPlans" 
        :key="plan.id"
        :plan="plan"
        class="pricing-card-item"
        :style="{ animationDelay: `${index * 120}ms` }"
      />
    </div>

    <!-- Mobile Layout: Carousel Slider (visible on mobile only) -->
    <div class="md:hidden flex flex-col items-center w-full py-2">
      <div class="relative w-full flex items-center justify-center min-h-[260px] px-8">
        
        <!-- Left Arrow -->
        <button 
          @click="prevSlide" 
          class="nav-arrow-mobile absolute left-1 z-30 w-8 h-8 rounded-full flex items-center justify-center shadow-lg transition-transform active:scale-90"
          aria-label="Previous plan"
        >
          <span class="material-symbols-outlined text-[18px]">chevron_left</span>
        </button>

        <!-- Current Card View with Transition -->
        <div class="w-full max-w-[320px] transition-all duration-300">
          <PricingCard 
            :plan="pricingPlans[activeIndex]" 
            class="pricing-card-item-mobile"
          />
        </div>

        <!-- Right Arrow -->
        <button 
          @click="nextSlide" 
          class="nav-arrow-mobile absolute right-1 z-30 w-8 h-8 rounded-full flex items-center justify-center shadow-lg transition-transform active:scale-90"
          aria-label="Next plan"
        >
          <span class="material-symbols-outlined text-[18px]">chevron_right</span>
        </button>

      </div>

      <!-- Pagination Dots -->
      <div class="flex items-center gap-2 mt-4 select-none">
        <button 
          v-for="(plan, idx) in pricingPlans" 
          :key="plan.id"
          @click="activeIndex = idx"
          class="w-2 h-2 rounded-full transition-all duration-300"
          :class="idx === activeIndex ? 'bg-[#8B5CF6] w-4' : 'bg-gray-400/50'"
          :aria-label="`Go to plan ${idx + 1}`"
        ></button>
      </div>
    </div>
  </div>
</template>

<style scoped>
@keyframes fadeSlideUp {
  from {
    opacity: 0;
    transform: translateY(40px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.pricing-card-item {
  animation: fadeSlideUp 0.55s cubic-bezier(0.16, 1, 0.3, 1) both;
}

.pricing-card-item-mobile {
  animation: fadeSlideUp 0.4s cubic-bezier(0.16, 1, 0.3, 1) both;
}

.nav-arrow-mobile {
  background: rgba(139, 92, 246, 0.85);
  color: white;
  border: 1px solid rgba(255, 255, 255, 0.1);
  box-shadow: 0 4px 12px rgba(139, 92, 246, 0.3);
}

.nav-arrow-mobile:active {
  transform: scale(0.9);
}

@keyframes shake {
  0%   { transform: translateX(0); }
  15%  { transform: translateX(-8px); }
  30%  { transform: translateX(8px); }
  45%  { transform: translateX(-8px); }
  60%  { transform: translateX(8px); }
  75%  { transform: translateX(-6px); }
  90%  { transform: translateX(6px); }
  100% { transform: translateX(0); }
}

.shake-row {
  animation: shake 0.6s ease-in-out;
}
</style>
